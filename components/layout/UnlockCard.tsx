import { APP_PRICE, PRICE_TERMS, FINE_ANCHOR } from "@/data/constants";

interface UnlockCardProps {
  /** Feature name for the button's accessible label, e.g. "Test". */
  feature: string;
  title: string;
  comingSoonTitle: string;
  /** Premium not launched yet: coming-soon copy and an inert button. */
  comingSoon: boolean;
  onUnlock: () => void;
}

/**
 * Inline unlock block placed under a premium feature's description, so the
 * selling points above it stay readable (nothing blurred or covered).
 */
export default function UnlockCard({
  feature,
  title,
  comingSoonTitle,
  comingSoon,
  onUnlock,
}: UnlockCardProps) {
  return (
    <div className="border-t border-stone-200 pt-5">
      <p className="font-display font-semibold text-base text-stone-900 mb-3">
        {comingSoon ? comingSoonTitle : title}
      </p>
      <button
        onClick={comingSoon ? undefined : () => onUnlock()}
        disabled={comingSoon}
        aria-label={
          comingSoon
            ? `${feature} coming soon`
            : `Unlock ${feature} for ${APP_PRICE}`
        }
        className={[
          "w-full font-display font-semibold text-base rounded-lg py-3 px-5",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2",
          comingSoon
            ? "bg-stone-200 text-stone-600 cursor-not-allowed"
            : "bg-orange text-white hover:bg-orange/90 transition-colors cursor-pointer",
        ].join(" ")}
      >
        {comingSoon ? "Coming soon" : `Unlock for ${APP_PRICE}`}
      </button>
      {!comingSoon && (
        <>
          <p className="text-sm text-stone-600 mt-3">{PRICE_TERMS}</p>
          <p className="text-xs text-stone-400 mt-1">{FINE_ANCHOR}</p>
        </>
      )}
    </div>
  );
}
