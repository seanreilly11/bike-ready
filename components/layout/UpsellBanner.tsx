"use client";

import { Bike } from "lucide-react";
import Button from "@/components/ui/Button";
import { APP_PRICE, RED_LIGHT_FINE } from "@/data/constants";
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
  return (
    <div className="bg-white border border-orange rounded-2xl px-6 py-8 text-center">
      <Bike size={32} strokeWidth={1.5} className="text-orange mx-auto mb-3" aria-hidden="true" />
      <h2 className="font-display font-semibold text-2xl text-stone-900 tracking-tight mb-2">
        Unlock the full course
      </h2>
      <p className="text-stone-600 text-sm mb-1">
        {moduleQuestionCount} questions in {moduleName} alone.
      </p>
      <p className="text-stone-600 text-sm mb-6">
        All 7 modules, Review queue, and the CycleDutch Test.
      </p>
      <Button variant="primary" size="lg" full onClick={() => { track('upgrade_cta_clicked', { source: 'upsell_banner' }); onUnlock(); }}>
        Unlock for {APP_PRICE}
      </Button>
      <p className="text-stone-400 text-xs mt-2">
        Less than a red-light fine ({RED_LIGHT_FINE}). One-time, no
        subscription.
      </p>
    </div>
  );
}
