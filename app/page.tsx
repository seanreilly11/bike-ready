import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import Nav from "@/components/layout/Nav";
import LandingButton from "@/components/layout/LandingButton";
import HeroSection from "@/components/layout/HeroSection";
import FaqSection from "@/components/ui/FaqSection";
import SharkTeethJunction from "@/components/guide/SharkTeethJunction";
import JsonLd from "@/components/seo/JsonLd";
import {
  OG_DEFAULTS,
  breadcrumbJsonLd,
  faqPageJsonLd,
  productJsonLd,
} from "@/lib/seo";
import modules from "@/data/modules";
import { LANDING_FAQS, PURCHASE_FAQS } from "@/data/faqs";
import {
  APP_CURRENCY,
  APP_PRICE_AMOUNT,
  FREE_OFFER,
} from "@/data/constants";
import { PREMIUM_ENABLED } from "@/lib/config";
import {
  HERO_COPY_TEST,
  abCookieName,
  isHeroCopyVariant,
} from "@/lib/abTest";

const SHARE_DESCRIPTION =
  "Dutch cycling rules for expats: priority junctions, shark teeth, trams, signs and fines. Start free, no account needed.";

export const metadata: Metadata = {
  title: { absolute: "CycleDutch - Cycle safely in the Netherlands" },
  description:
    "Learn Dutch road rules, signs, and bike priority before your first ride. A short scenario-based course for expats. Know what to do before you ride.",
  alternates: { canonical: "/" },
  openGraph: {
    ...OG_DEFAULTS,
    title: "CycleDutch - Cycle safely in the Netherlands",
    description: SHARE_DESCRIPTION,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CycleDutch - Cycle safely in the Netherlands",
    description: SHARE_DESCRIPTION,
  },
};

const howItWorks = [
  {
    title: "Face a real situation",
    body: "A junction with shark teeth, a tram crossing your path, a car leaving a roundabout. You decide what to do.",
  },
  {
    title: "Get the rule behind it",
    body: "Right or wrong, you see why, with the RVV 1990 article where there is one and a short lesson on the skill.",
  },
  {
    title: "Fix what you missed",
    body: "Anything you get wrong goes to Review. Answer it right and it leaves the list.",
  },
];

export default async function LandingPage() {
  const cookieStore = await cookies();
  const cookieVariant = cookieStore.get(abCookieName(HERO_COPY_TEST))?.value;
  const initialVariant = isHeroCopyVariant(cookieVariant)
    ? cookieVariant
    : "control";

  // Purchase questions only while the course is actually buyable.
  const faqs = PREMIUM_ENABLED ? [...LANDING_FAQS, ...PURCHASE_FAQS] : LANDING_FAQS;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
          faqPageJsonLd(faqs),
          // Only advertise a price when the course is actually buyable.
          ...(PREMIUM_ENABLED
            ? [
                productJsonLd({
                  name: "CycleDutch - Dutch cycling course",
                  description:
                    "A one-time preparation course covering Dutch road rules, signs, and bike priority for expats.",
                  price: APP_PRICE_AMOUNT,
                  currency: APP_CURRENCY,
                  path: "/",
                }),
              ]
            : []),
        ]}
      />
      <Nav currentRoute="/" wrongCount={0} logoOnly showStartLearning />
      <main className="min-h-dvh bg-stone-50 overflow-x-hidden">
        <HeroSection initialVariant={initialVariant} />

        {/* How it works */}
        <section className="px-5 py-12 max-w-5xl mx-auto">
          <h2 className="font-display font-semibold text-xl text-stone-900 mb-4 lg:text-2xl">
            How it works
          </h2>
          <ol className="border-t border-stone-200 md:grid md:grid-cols-3 md:gap-8 md:border-t-0">
            {howItWorks.map((item, i) => (
              <li
                key={item.title}
                className="flex gap-4 py-4 border-b border-stone-200 md:block md:border-b-0 md:border-t md:pt-4"
              >
                <span className="font-mono text-sm text-orange tabular-nums shrink-0 md:block md:mb-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display font-semibold text-base text-stone-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Modules */}
        <section className="px-5 pb-12 max-w-5xl mx-auto">
          <h2 className="font-display font-semibold text-xl text-stone-900 mb-1 lg:text-2xl">
            {modules.length} modules
          </h2>
          {PREMIUM_ENABLED && (
            <p className="text-sm text-stone-600 mb-4">{FREE_OFFER}.</p>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 mt-4">
            {modules.map((mod, i) => (
              <Link
                key={mod.id}
                href={`/learn/${mod.id}`}
                className={[
                  "flex gap-4 bg-white border border-stone-200 rounded-lg p-4",
                  "hover:border-stone-400 transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2",
                ].join(" ")}
              >
                <span className="font-mono text-sm text-orange tabular-nums shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-display font-semibold text-sm text-stone-900 mb-1">
                    {mod.title}
                  </p>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Built for foreigners */}
        <section className="px-5 pb-12 max-w-5xl mx-auto">
          <div className="border-t border-stone-200 pt-8 grid gap-6 md:grid-cols-2 md:items-center md:gap-10">
            <div>
              <h2 className="font-display font-semibold text-2xl text-stone-900 tracking-tight mb-3">
                Built for foreigners, not Dutch people
              </h2>
              <p className="text-stone-600 text-base leading-relaxed">
                Dutch cyclists learn this stuff as kids. You didn&apos;t.
                CycleDutch targets exactly the rules that differ from what you
                already know, so you recalibrate fast and stay safe.
              </p>
            </div>
            <figure>
              <SharkTeethJunction />
              <figcaption className="text-sm text-stone-600 leading-relaxed mt-3">
                <span className="font-semibold text-stone-900">
                  Who goes first?
                </span>{" "}
                With no markings, the car from your left gives way to you (right
                before left). The white triangles on your path, haaientanden,
                flip that: you give way.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Common questions - also the source of the FAQPage JSON-LD above */}
        <div className="px-5 max-w-5xl mx-auto">
          <FaqSection items={faqs} />
        </div>

        {/* Bottom CTA */}
        <section className="px-5 pt-16 pb-16 max-w-2xl mx-auto text-center">
          <LandingButton variant="bottom" />
        </section>
      </main>
    </>
  );
}
