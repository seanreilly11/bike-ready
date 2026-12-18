import { NextRequest, NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import type { Transaction } from "@paddle/paddle-node-sdk";
import { createClient } from "@/lib/supabase/server";
import { isRateLimited } from "@/lib/cooldown";
import { getPaddle } from "@/lib/paddle/paddle";
import {
  isUserPremium,
  getProviderCustomerId,
  grantPremiumByProviderCustomerId,
} from "@/lib/paddle/data";
import { transactionHasPrice } from "@/lib/paddle/webhook";
import { captureServerEvent } from "@/lib/posthogServer";

// Reconciles premium against Paddle — covers a missed webhook. Lists the
// customer's completed transactions and grants if any exist. The webhook guards
// on the is_premium transition, so a late delivery won't double-count.
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Each pass can hit the Paddle API; throttle per user to protect the quota.
  if (isRateLimited(`verify:${user.id}`, 10_000)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  if (await isUserPremium(user.id)) {
    return NextResponse.json({ is_premium: true });
  }

  const customerId = await getProviderCustomerId(user.id);
  if (!customerId) {
    return NextResponse.json({ is_premium: false });
  }

  // Scope to THIS app's price: the Paddle account is shared with other apps and
  // a customer's transactions are account-wide, so an unscoped match would grant
  // premium for a sibling app's purchase. Fail closed if the price id is unset.
  const priceId = process.env.PADDLE_PRICE_ID;
  if (!priceId) {
    return NextResponse.json({ is_premium: false });
  }

  // Find a completed one-time transaction for THIS app's price on this customer.
  // A Paddle failure (e.g. an API key without transaction read permission) is
  // reported and answered with 502, not left to escape as a bare 500.
  let txn: Transaction | undefined;
  try {
    for await (const t of getPaddle().transactions.list({
      customerId: [customerId],
      status: ["completed"],
    })) {
      if (transactionHasPrice(t, priceId)) {
        txn = t;
        break;
      }
    }
  } catch (err) {
    Sentry.captureException(err);
    console.error("premium/verify: Paddle transactions.list failed", err);
    return NextResponse.json({ error: "Payment provider unavailable" }, { status: 502 });
  }

  if (txn) {
    const result = await grantPremiumByProviderCustomerId(customerId, {
      transactionId: txn.id,
    });
    if (result.granted && result.userId) {
      await captureServerEvent(result.userId, "purchase_completed", {
        amount_total: txn.details?.totals?.total ?? null,
        currency: txn.currencyCode ?? null,
        transaction_id: txn.id,
      });
    }
    return NextResponse.json({ is_premium: true });
  }

  return NextResponse.json({ is_premium: false });
}
