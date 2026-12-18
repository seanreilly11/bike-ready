"use client";
import { useEffect, useState } from "react";
import { initializePaddle, type Paddle } from "@paddle/paddle-js";
import { useUIStore } from "@/stores/uiStore";

const CHECKOUT_SETTLED = new Set([
  "checkout.loaded",
  "checkout.closed",
  "checkout.error",
  "checkout.failed",
]);

// Module-level singleton so every usePaddle() consumer shares ONE
// initializePaddle call. Both the overlay hook (useUnlock) and the post-auth
// auto-open effect use it; without this they would each load Paddle.js.
// The environment and token are read from NEXT_PUBLIC_* vars — never the
// server key.
let paddlePromise: Promise<Paddle | undefined> | null = null;

function loadPaddle(): Promise<Paddle | undefined> {
  if (!paddlePromise) {
    const rawEnv = process.env.NEXT_PUBLIC_PADDLE_ENV;
    const environment =
      rawEnv === "sandbox" || rawEnv === "production" ? rawEnv : undefined;
    const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;

    if (!environment || !token) {
      console.error("Paddle client env vars missing");
      return Promise.resolve(undefined);
    }

    paddlePromise = initializePaddle({
      environment,
      token,
      // Ends the "Opening secure checkout" state once the overlay is up, or
      // if it closes or errors before getting there.
      eventCallback: (event) => {
        if (CHECKOUT_SETTLED.has(String(event.name))) {
          useUIStore.getState().setCheckoutPending(false);
        }
      },
    });
  }
  return paddlePromise;
}

export function usePaddle(): Paddle | undefined {
  const [paddle, setPaddle] = useState<Paddle>();

  useEffect(() => {
    loadPaddle().then(setPaddle);
  }, []);

  return paddle;
}
