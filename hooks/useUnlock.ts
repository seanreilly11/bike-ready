"use client";

import { useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useUIStore } from "@/stores/uiStore";
import { useAnalytics } from "@/hooks/useAnalytics";
import { usePaddle } from "@/hooks/usePaddle";
import { startCheckoutAction } from "@/lib/actions/billing";
import { createClient } from "@/lib/supabase";
import { logError } from "@/lib/logger";

// The overlay normally reports checkout.loaded well before this; the timeout
// only stops the notice sticking if Paddle never sends an event.
const PENDING_FALLBACK_MS = 10_000;

export function useUnlock(onClose?: () => void) {
  const { user: knownUser, refreshPremiumStatus } = useAuth();
  const openAuth = useUIStore((s) => s.openAuth);
  const setCheckoutError = useUIStore((s) => s.setCheckoutError);
  const setCheckoutPending = useUIStore((s) => s.setCheckoutPending);
  const { track } = useAnalytics();
  const paddle = usePaddle();

  return useCallback(async () => {
    setCheckoutError(null);
    // The signed-in user is usually already in the store; only ask Supabase
    // when it isn't (e.g. auth still loading). Saves a round trip per click -
    // the server action re-verifies the session either way.
    let user = knownUser;
    if (!user) {
      const { data } = await createClient().auth.getUser();
      user = data.user;
    }

    // Auth-first: a purchase must bind to an account.
    if (!user) {
      onClose?.();
      openAuth("upgrade");
      return;
    }

    setCheckoutPending(true);
    try {
      const intent = await startCheckoutAction();
      if ("alreadyPremium" in intent) {
        setCheckoutPending(false);
        await refreshPremiumStatus();
        track("gate_converted", {});
        onClose?.();
        return;
      }
      if (!paddle) throw new Error("Paddle.js not ready");
      track("checkout_started", {});
      // Email prefills automatically from the server-created customer record;
      // opening by customer id only (never {id} AND {email}) is the trust boundary.
      paddle.Checkout.open({
        items: [{ priceId: intent.priceId, quantity: 1 }],
        customer: { id: intent.customerId },
        settings: {
          displayMode: "overlay",
          variant: "one-page",
          successUrl: `${window.location.origin}/learn?upgraded=true`,
        },
      });
      onClose?.();
      setTimeout(() => setCheckoutPending(false), PENDING_FALLBACK_MS);
    } catch (err) {
      setCheckoutPending(false);
      logError("useUnlock", err);
      setCheckoutError("Couldn't start checkout. Please try again.");
    }
  }, [knownUser, refreshPremiumStatus, openAuth, onClose, track, setCheckoutError, setCheckoutPending, paddle]);
}
