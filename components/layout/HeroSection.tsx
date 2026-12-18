"use client";

import Image from "next/image";
import { useABTest } from "@/hooks/useABTest";
import junction from "@/public/assets/hero/dutch-junction.png";
import LandingButton from "@/components/layout/LandingButton";
import { PREMIUM_ENABLED } from "@/lib/config";
import {
  HERO_COPY_TEST,
  HERO_COPY_VARIANTS,
  type HeroCopyVariant,
} from "@/lib/abTest";
import { APP_PRICE, FREE_OFFER, TRUST_LINE } from "@/data/constants";

const heroContent: Record<
  HeroCopyVariant,
  { eyebrow: string; heading: string; body: string }
> = {
  control: {
    eyebrow: "For expats cycling in the Netherlands",
    heading: "Go from uncertain to confident cycling on Dutch roads",
    body: "Priority junctions, shark teeth, trams, roundabouts, signs and the fines that go with them - practised in real scenarios before you meet them on the road.",
  },
  variant_a: {
    eyebrow: "Don't learn Dutch cycling rules the hard way",
    heading: "Know the rules before you ride. Not after",
    body: "Right-of-way. Shark teeth. Cycle path etiquette. Dutch roads have unwritten rules - and breaking them is expensive or dangerous. CycleDutch teaches you to read the road like a local.",
  },
  variant_b: {
    eyebrow: "What Dutch cyclists learned as kids",
    heading: "The Dutch cycling crash course for expats",
    body: "Seven modules. Real scenarios. Instant feedback. Master the rules that actually matter in the Netherlands - from priority intersections to cycle path law.",
  },
};

// Above the fold carries only the offer: what's free, the price, the source.
// No testimonials, counts or demos here (decision 17 Dec 2026).
export default function HeroSection({
  initialVariant,
}: {
  initialVariant: HeroCopyVariant;
}) {
  const variant = useABTest(HERO_COPY_TEST, HERO_COPY_VARIANTS, initialVariant);
  const content = heroContent[variant ?? "control"];

  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-10 md:pt-16 lg:py-20">
        <div className="max-w-2xl lg:max-w-[28rem]">
          <p className="font-mono text-xs text-stone-600 mb-3">
            {content.eyebrow}
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-stone-900 tracking-tight leading-tight mb-4">
            {content.heading}
          </h1>
          <p className="text-stone-600 text-base md:text-lg leading-relaxed mb-8">
            {content.body}
          </p>

          <LandingButton variant="hero" buttonVariant="primary" />

          <ul className="mt-6 space-y-1 text-sm text-stone-900">
            <li>{FREE_OFFER}, no account needed</li>
            {PREMIUM_ENABLED && (
              <li>Full course {APP_PRICE} one-off, no subscription</li>
            )}
            <li>{TRUST_LINE}</li>
          </ul>
        </div>
      </div>

      {/* Below the offer on phones and tablets; from lg it fills the right
          half and runs off the edge. Its left side is transparent and fades
          into bg-paper. */}
      <Image
        src={junction}
        alt="Illustration of a Dutch junction: red cycle paths with shark teeth, a tram, a cyclist traffic light and canal houses"
        preload
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="w-full h-auto mt-8 lg:mt-0 lg:absolute lg:inset-y-0 lg:left-[45%] lg:w-[55%] lg:h-full lg:object-cover lg:object-left"
      />
    </section>
  );
}
