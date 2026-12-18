"use client";

import { useEffect, useRef, Suspense } from "react";
import { Bike, X } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { ModuleId } from "@/types";
import { FREE_PER_MODULE, RETURN_BANNER_MIN } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { useProgress } from "@/hooks/useProgress";
import { useBadges } from "@/hooks/useBadges";
import { useQuestions } from "@/hooks/useQuestions";
import { useUnlock } from "@/hooks/useUnlock";
import { usePaddle } from "@/hooks/usePaddle";
import { useAnalytics } from "@/hooks/useAnalytics";
import AppShell from "@/components/layout/AppShell";
import ReturnBanner from "@/components/layout/ReturnBanner";
import ModuleCard from "@/components/modules/ModuleCard";
import BadgeGrid from "@/components/badges/BadgeGrid";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import PageBanner from "@/components/layout/PageBanner";
import modules from "@/data/modules";
import badges from "@/data/badges";
import { APP_PRICE, PRICE_TERMS, FINE_ANCHOR } from "@/data/constants";
import { isMastered } from "@/lib/utils/progress";
import { isReturnBannerDismissed } from "@/lib/localFlags";
import { useUIStore } from "@/stores/uiStore";

function PreviewCompleteScreen({ onUnlock }: { onUnlock: () => void }) {
  const { allQuestions, questionsByModule } = useQuestions();
  const { track } = useAnalytics();
  const gatedModules = modules.filter((m) => !m.alwaysFree);
  const totalFree = gatedModules.length * FREE_PER_MODULE;
  const totalAll = allQuestions.length;
  const pct = Math.round((totalFree / totalAll) * 100);

  useEffect(() => {
    modules
      .filter((m) => !m.alwaysFree)
      .forEach((mod) => {
        track("gate_seen", { module: mod.id, source: "preview_complete" });
      });
  }, [track]);

  return (
    <AppShell wrongCount={0}>
      <div className="min-h-dvh bg-stone-900">
        {/* Dark hero */}
        <div className="px-5 pt-12 pb-10 max-w-2xl mx-auto text-center">
          <h1 className="font-display font-semibold text-3xl text-white tracking-tight mb-3">
            Don&apos;t leave it unfinished
          </h1>
          <p className="text-stone-400 text-sm mb-6">
            You&apos;re {pct}% of the way there. You&apos;ve seen all{" "}
            {gatedModules.length} previews; the full course has {totalAll}{" "}
            questions.
          </p>
          <div className="mb-6">
            <ProgressBar value={pct} color="orange" height={6} />
          </div>
          <Button
            variant="primary"
            size="lg"
            full
            onClick={() => {
              track("upgrade_cta_clicked", { source: "preview_complete" });
              onUnlock();
            }}
          >
            Unlock full course - {APP_PRICE}
          </Button>
          <p className="text-stone-400 text-xs mt-2">
            {PRICE_TERMS}. {FINE_ANCHOR}.
          </p>
        </div>

        {/* Incomplete module cards */}
        <div className="px-5 pb-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {gatedModules.map((mod) => {
              const qs = questionsByModule(mod.id as ModuleId);
              return (
                <div
                  key={mod.id}
                  className="bg-white/5 border border-white/10 rounded-lg p-4 opacity-80"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs text-orange tabular-nums">
                      {String(modules.indexOf(mod) + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display font-semibold text-white text-sm">
                      {mod.title}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {qs.map((q, i) => (
                      <div
                        key={q.id}
                        className={[
                          "w-3 h-3 rounded-full",
                          i < FREE_PER_MODULE ? "bg-orange" : "bg-stone-600",
                          i >= FREE_PER_MODULE ? "opacity-35" : "",
                        ].join(" ")}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Free escape hatches - this screen must never be a dead end */}
        <div className="px-5 pb-10 max-w-md mx-auto text-center">
          <p className="font-mono text-xs text-stone-400 mb-3">
            Keep practicing free
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/learn/fundamentals"
              className="text-sm font-display font-semibold text-white underline underline-offset-4 hover:text-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded"
            >
              Fundamentals - always free
            </Link>
            <Link
              href="/guide"
              className="text-sm font-display font-semibold text-white underline underline-offset-4 hover:text-orange transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded"
            >
              Read the Guide
            </Link>
          </div>
        </div>

        {/* Second CTA */}
        <div className="px-5 pb-16 max-w-sm mx-auto text-center">
          <Button
            variant="primary"
            size="lg"
            full
            onClick={() => {
              track("upgrade_cta_clicked", { source: "preview_complete" });
              onUnlock();
            }}
          >
            Unlock full course - {APP_PRICE}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

const NOTICES: Record<string, string> = {
  auth_error:
    "We couldn't sign you in. The link may have expired - request a new one.",
  checkout_failed: "Something went wrong starting checkout. Please try again.",
};

function UpgradeHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setUpgradeToast = useUIStore((s) => s.setUpgradeToast);
  const { confirmPurchase } = useAuth();
  const { track } = useAnalytics();
  // Once per page load. A second confirm (Strict Mode re-runs effects in dev)
  // would hit the verify cooldown, return early and clear the loading hold
  // while the first call is still waiting on Paddle.
  const confirmed = useRef(false);

  useEffect(() => {
    if (searchParams.get("upgraded") === "true") {
      setUpgradeToast(true);
      router.replace("/learn");
      if (!confirmed.current) {
        confirmed.current = true;
        // Reconcile against Paddle directly - the webhook may not have landed
        // yet when the overlay redirects back.
        void confirmPurchase();
        track("gate_converted", {});
      }
      const timer = setTimeout(() => setUpgradeToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams, router, setUpgradeToast, confirmPurchase, track]);

  // Derived from the URL - no state to keep in sync. Dismiss clears the param.
  const errorKey =
    searchParams.get("auth_error") === "1"
      ? "auth_error"
      : searchParams.get("error");
  const notice = errorKey ? NOTICES[errorKey] : undefined;

  if (!notice) return null;
  return (
    <div className="bg-red-light border border-red text-red-dark px-5 py-3 flex items-center justify-between gap-3 animate-fade-up">
      <span className="text-sm font-display font-medium">{notice}</span>
      <button
        onClick={() => router.replace("/learn")}
        className="text-red-dark/70 hover:text-red-dark text-sm font-display shrink-0 focus-visible:outline-none"
        aria-label="Dismiss"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

// After a magic-link sign-in with upgrade intent, auth/callback lands the user
// on /learn?checkout=1. Open the Paddle overlay once - but only after Paddle.js
// has finished initializing, or useUnlock would fail with "not ready". Gating on
// the shared (memoized) usePaddle instance avoids that race; useRef guards
// against a double open.
function PostAuthCheckout() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paddle = usePaddle();
  const unlock = useUnlock();
  const fired = useRef(false);

  useEffect(() => {
    if (searchParams.get("checkout") === "1" && paddle && !fired.current) {
      fired.current = true;
      router.replace("/learn");
      unlock();
    }
  }, [searchParams, router, unlock, paddle]);

  return null;
}

export default function LearnIndexPage() {
  const router = useRouter();
  const { user, isPremium, isLoading: isAuthLoading } = useAuth();
  const progress = useProgress();
  const { earnedIds } = useBadges();
  const { allQuestions } = useQuestions();
  const handleUnlock = useUnlock();
  const showUpgradeToast = useUIStore((s) => s.showUpgradeToast);
  const showReturnBanner = useUIStore((s) => s.showReturnBanner);
  const dismissReturnBanner = useUIStore((s) => s.dismissReturnBanner);

  const answeredCount = allQuestions.filter(
    (q) => progress.progress[q.id]?.seen,
  ).length;
  const completionPct = allQuestions.length
    ? Math.round((answeredCount / allQuestions.length) * 100)
    : 0;

  // Both URL handlers must mount on EVERY branch below. The user returning from
  // the Paddle overlay (?upgraded=true) or from an upgrade magic link
  // (?checkout=1) is precisely the user sitting at the preview-complete wall —
  // that screen is where the CTA lives — and the webhook has usually not landed
  // yet, so isPremium is still false and this branch is still taken. Mounting
  // them only on the default tree left that user on the upsell screen with no
  // reconcile and no overlay.
  const urlHandlers = (
    <Suspense>
      <UpgradeHandler />
      <PostAuthCheckout />
    </Suspense>
  );

  // Don't show preview-complete screen while auth is still resolving
  if (!isAuthLoading && progress.isPreviewComplete(isPremium)) {
    return (
      <>
        {urlHandlers}
        <PreviewCompleteScreen onUnlock={handleUnlock} />
      </>
    );
  }

  return (
    <AppShell wrongCount={progress.getReviewQueue().length}>
      {urlHandlers}
      {/* Upgrade success toast */}
      {showUpgradeToast && (
        <div className="bg-green-light border-b border-green text-green-dark animate-fade-up">
          <div className="max-w-5xl mx-auto px-5 py-3 flex items-center gap-2">
            <Bike size={16} aria-hidden="true" />
            <span className="text-sm font-display font-medium">
              Welcome to CycleDutch Premium
            </span>
          </div>
        </div>
      )}

      {!isAuthLoading &&
        !user &&
        showReturnBanner &&
        !isReturnBannerDismissed() &&
        progress.getTotalSeen() >= RETURN_BANNER_MIN && (
          <ReturnBanner
            onDismiss={dismissReturnBanner}
            seenCount={progress.getTotalSeen()}
          />
        )}

      <main className="min-h-dvh bg-stone-50 px-5 py-6 lg:py-10 max-w-5xl mx-auto">
        <PageBanner
          title="Practice"
          subtitle="Work through real Dutch cycling scenarios, one question at a time."
          right={
            <span className="font-mono text-xs text-stone-400 tabular-nums">
              {modules.length} modules · {completionPct}% done
            </span>
          }
        />

        {/* Module cards - progress is synchronous from store, no skeleton needed */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
          {modules.map((mod, i) => (
            <div
              key={mod.id}
              className="animate-fade-up h-full"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <ModuleCard
                module={mod}
                number={i + 1}
                onClick={() => router.push(`/learn/${mod.id}`)}
              />
            </div>
          ))}
        </div>

        {/* Badge grid - shown only when user is premium or has earned at least one */}
        {(isPremium || earnedIds.size > 0) && (
          <BadgeGrid
            badges={badges}
            earnedIds={earnedIds}
            masteredIds={
              new Set(
                modules
                  .filter((mod) =>
                    isMastered(mod.id, progress.progress, allQuestions),
                  )
                  .map((mod) => mod.badgeId),
              )
            }
          />
        )}
      </main>
    </AppShell>
  );
}
