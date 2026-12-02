"use client";

import { useABTest } from "@/hooks/useABTest";
import LandingButton from "@/components/layout/LandingButton";
import QuestionPreview from "@/components/questions/QuestionPreview";
import { FREE_PER_MODULE } from "@/types";
import { PREMIUM_ENABLED } from "@/lib/config";
import {
  HERO_COPY_TEST,
  HERO_COPY_VARIANTS,
  type HeroCopyVariant,
} from "@/lib/abTest";
import { TRUST_LINE } from "@/data/constants";

const heroContent: Record<
  HeroCopyVariant,
  { eyebrow: string; heading: string; body: string }
> = {
  control: {
    eyebrow: "For expats cycling in the Netherlands",
    heading: "Go from uncertain to confident cycling on Dutch roads",
    body: "Dutch cycling is one of life's great joys - once you know how it works. CycleDutch teaches you the rules before the road does, so every ride feels safe, natural, and yours.",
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

export default function HeroSection({
  initialVariant,
}: {
  initialVariant: HeroCopyVariant;
}) {
  const variant = useABTest(HERO_COPY_TEST, HERO_COPY_VARIANTS, initialVariant);
  const content = heroContent[variant ?? "control"];

  return (
    <section className="bg-orange pt-12 pb-12 md:pt-20 md:pb-20">
      <div className="max-w-2xl lg:max-w-5xl mx-auto px-5 grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-center">
        {/* Text */}
        <div>
          <p className="font-mono text-xs text-white/80 mb-3">
            {content.eyebrow}
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight mb-4">
            {content.heading}
          </h1>
          <p className="text-white/90 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
            {content.body}
          </p>

          <LandingButton
            variant="hero"
            className="bg-white! text-orange! hover:bg-white/90!"
          />

          <p className="text-white/80 text-sm mt-4">
            {PREMIUM_ENABLED &&
              `${FREE_PER_MODULE} free questions per module, no account needed · `}
            {TRUST_LINE}
          </p>
        </div>

        {/* Visual - a real, answered question from the course */}
        <div className="animate-fade-up">
          <QuestionPreview />
        </div>
      </div>
    </section>
  );
}
