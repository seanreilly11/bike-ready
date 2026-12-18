"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";
import GoogleMark from "@/components/ui/GoogleMark";
import EmailCodeForm from "@/components/layout/EmailCodeForm";
import { useAuth } from "@/hooks/useAuth";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useModalFocus } from "@/hooks/useModalFocus";
import type { AuthModalReason } from "@/stores/uiStore";
import { hasSignedInBefore } from "@/lib/localFlags";
import { PRICE_TERMS } from "@/data/constants";
import { PREMIUM_ENABLED } from "@/lib/config";

interface AuthModalProps {
  reason: AuthModalReason;
  onClose: () => void;
}

type Copy = { title: string; body: string; note?: string };

const copy: Record<AuthModalReason, { newUser: Copy; returning: Copy }> = {
  save_progress: {
    newUser: {
      title: "Save your progress",
      body: "Sign in so your answers follow you to any device. No password needed.",
    },
    returning: {
      title: "Save your progress",
      body: "Sign in so your answers follow you to any device. No password needed.",
    },
  },
  upgrade: {
    newUser: {
      title: "Create your account",
      body: "Your purchase is tied to an account so it works on any device. The answers you've given on this device come with you. Checkout opens next.",
    },
    returning: {
      title: "Sign in to unlock",
      body: "Checkout opens after you sign in.",
      note: "Use the email you signed in with before, so the purchase lands on the same account.",
    },
  },
};

// Basic shape check before we ask Supabase to send a code; the server is
// still the real validator.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthModal({ reason, onClose }: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [returning] = useState(hasSignedInBefore);
  const { sendMagicLink, signInWithGoogle } = useAuth();
  const { track } = useAnalytics();
  const { title, body, note } = copy[reason][returning ? "returning" : "newUser"];
  const { dialogRef, trapFocus } = useModalFocus(onClose);

  useEffect(() => {
    track("auth_modal_opened", { reason, source: reason });
  }, [reason, track]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!EMAIL_PATTERN.test(email.trim())) {
      setEmailError("Enter a valid email address, like name@example.com");
      return;
    }
    setEmailError(null);
    setLoading(true);
    try {
      await sendMagicLink(email, reason);
      track("magic_link_sent", { reason });
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // No success state to render: signInWithOAuth navigates away. The loading
  // flag only has to survive until the redirect commits, and is reset on
  // failure so the modal stays usable.
  async function handleGoogle() {
    setGoogleLoading(true);
    setError(null);
    try {
      track("oauth_started", { provider: "google", reason });
      await signInWithGoogle(reason);
    } catch {
      setError("Couldn't sign in with Google. Please try again.");
      setGoogleLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Modal */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        onKeyDown={trapFocus}
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative bg-white rounded-lg shadow-xl w-full max-w-sm p-6 animate-fade-up focus-visible:outline-none"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-stone-400 hover:text-stone-900 transition-colors p-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded-lg"
          aria-label="Close"
        >
          <X size={16} aria-hidden="true" />
        </button>

        {sent ? (
          <EmailCodeForm email={email} reason={reason} onDone={onClose} />
        ) : (
          <>
            {/* pr-10 keeps the title clear of the close button */}
            <h2 id="auth-modal-title" className="font-display font-semibold text-xl text-stone-900 mb-1 pr-10">
              {title}
            </h2>
            <p className="text-stone-600 text-sm mb-5">{body}</p>
            {reason === "upgrade" && PREMIUM_ENABLED && (
              <p className="text-sm text-stone-900 bg-stone-100 rounded-lg px-3 py-2 mb-5">
                {PRICE_TERMS}
              </p>
            )}

            <Button
              type="button"
              variant="secondary"
              full
              onClick={handleGoogle}
              loading={googleLoading}
              disabled={googleLoading || loading}
            >
              <GoogleMark />
              {googleLoading ? "Redirecting…" : "Continue with Google"}
            </Button>

            <div className="flex items-center gap-3 my-4">
              <span className="h-px flex-1 bg-stone-200" />
              <span className="font-mono text-xs text-stone-400">
                or
              </span>
              <span className="h-px flex-1 bg-stone-200" />
            </div>

            {/* noValidate: the browser's bubble is silent on some mobile
                browsers, so invalid input gets an inline message instead */}
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <label htmlFor="auth-email" className="sr-only">
                Email address
              </label>
              <input
                id="auth-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="your@email.com"
                aria-invalid={emailError ? true : undefined}
                aria-describedby={emailError ? "auth-email-error" : undefined}
                className={[
                  "w-full rounded-lg border px-4 py-3 text-base font-display text-stone-900",
                  "placeholder:text-stone-400",
                  emailError
                    ? "border-red focus:border-red focus:ring-red/30"
                    : "border-stone-200 focus:border-orange focus:ring-orange/30",
                  "focus:outline-none focus:ring-2 transition-colors duration-150",
                ].join(" ")}
              />
              {emailError && (
                <p id="auth-email-error" role="alert" className="text-red-dark text-sm">
                  {emailError}
                </p>
              )}
              {note && <p className="text-xs text-stone-600">{note}</p>}
              {error && <p className="text-red-dark text-xs">{error}</p>}
              <Button
                type="submit"
                full
                loading={loading}
                disabled={loading || !email}
              >
                {loading ? "Sending…" : "Email me a code"}
              </Button>
            </form>

            <p className="text-center text-xs text-stone-400 mt-4">
              No password. We email you a one-time code.
            </p>
            <p className="text-center text-xs text-stone-400 mt-2">
              By continuing you agree to our{" "}
              <a
                href="/terms"
                className="underline hover:text-stone-600 transition-colors"
              >
                Terms
              </a>{" "}
              and{" "}
              <a
                href="/privacy"
                className="underline hover:text-stone-600 transition-colors"
              >
                Privacy Policy
              </a>
              .
            </p>
          </>
        )}
      </div>
    </div>
  );
}
