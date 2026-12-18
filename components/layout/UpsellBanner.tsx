"use client";

import Button from "@/components/ui/Button";
import { APP_PRICE, PRICE_TERMS, FINE_ANCHOR } from "@/data/constants";
import { FREE_PER_MODULE } from "@/types";
import { useAnalytics } from "@/hooks/useAnalytics";

interface UpsellBannerProps {
  moduleName: string;
  moduleQuestionCount: number;
  onUnlock: () => void;
}

export default function UpsellBanner({
  moduleName,
  moduleQuestionCount,
  onUnlock,
}: UpsellBannerProps) {
  const { track } = useAnalytics();
  const remaining = Math.max(moduleQuestionCount - FREE_PER_MODULE, 0);

  return (
    <div className="bg-white border border-stone-200 rounded-lg px-5 py-6 text-left">
      <h2 className="font-display font-semibold text-xl text-stone-900 mb-2">
        Want to finish {moduleName}?
      </h2>
      <p className="text-stone-600 text-sm mb-5">
        {remaining} more question{remaining === 1 ? "" : "s"} here, every other
        module in full, Review for all your mistakes and the final Test.
      </p>
      <Button
        variant="primary"
        size="lg"
        full
        onClick={() => {
          track("upgrade_cta_clicked", { source: "upsell_banner" });
          onUnlock();
        }}
      >
        Unlock for {APP_PRICE}
      </Button>
      <p className="text-stone-600 text-sm mt-3">{PRICE_TERMS}</p>
      <p className="text-stone-400 text-xs mt-1">{FINE_ANCHOR}</p>
    </div>
  );
}
