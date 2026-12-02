import { LockOpen } from "lucide-react";
import { APP_PRICE, RED_LIGHT_FINE } from "@/data/constants";

interface UnlockCardProps {
  /** Feature name for the button's accessible label, e.g. "Review". */
  feature: string;
  title: string;
  comingSoonTitle: string;
  /** Premium not launched yet: coming-soon copy and an inert button. */
  comingSoon: boolean;
  onUnlock: () => void;
}

/**
 * Unlock prompt pinned just above the middle of the viewport, over a blurred
 * preview of a premium screen. The full-screen layer ignores clicks so the
 * page and nav behind it stay usable; only the card itself is interactive.
 */
export default function UnlockCard({
  feature,
  title,
  comingSoonTitle,
  comingSoon,
  onUnlock,
}: UnlockCardProps) {
  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center px-5 pb-[12vh] pointer-events-none">
      <div className="pointer-events-auto inline-flex flex-col items-center gap-3 bg-white border border-stone-200 rounded-2xl px-5 py-5 shadow-lg min-w-[260px]">
        <LockOpen size={24} className="text-stone-600" aria-hidden="true" />
        <p className="font-display font-semibold text-base text-stone-900 leading-snug text-center">
          {comingSoon ? comingSoonTitle : title}
        </p>
        <p className="font-mono text-xs text-stone-400 text-center">
          {comingSoon
            ? "We're putting the finishing touches on this."
            : `Less than a red-light fine (${RED_LIGHT_FINE})`}
        </p>
        <button
          onClick={comingSoon ? undefined : () => onUnlock()}
          disabled={comingSoon}
          aria-label={
            comingSoon
              ? `${feature} coming soon`
              : `Unlock ${feature} for ${APP_PRICE}`
          }
          className={
            comingSoon
              ? "w-full bg-stone-200 text-stone-600 font-semibold text-sm rounded-[10px] py-3 px-7 cursor-not-allowed"
              : "w-full bg-orange text-white font-semibold text-sm rounded-[10px] py-3 px-7 cursor-pointer"
          }
        >
          {comingSoon ? "Coming soon" : `Unlock for ${APP_PRICE}`}
        </button>
      </div>
    </div>
  );
}
