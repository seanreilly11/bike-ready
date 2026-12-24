import Link from "next/link";
import { ChevronRight } from "lucide-react";
import guides from "@/data/guides.json";
import Card from "@/components/ui/Card";
import PageBanner from "@/components/layout/PageBanner";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, OG_DEFAULTS, SITE_URL } from "@/lib/seo";

export const metadata = {
  title: "Dutch Cycling Rules & Guides for Expats",
  description:
    "Free Dutch cycling guides for expats: priority rules, shark teeth, road signs, fines, trams, roundabouts and Dutch cycling vocabulary, explained in English.",
  alternates: { canonical: "/guide" },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Dutch Cycling Rules & Guides for Expats",
    description:
      "Free Dutch cycling guides for expats: priority rules, shark teeth, road signs, fines, trams, roundabouts and Dutch cycling vocabulary, explained in English.",
    url: "/guide",
    type: "website",
  },
};

export default function GuideLandingPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Course",
            name: "Dutch Cycling Guide for Expats",
            description:
              "Everything you need to know about cycling in the Netherlands.",
            provider: {
              "@type": "Organization",
              name: "CycleDutch",
              url: SITE_URL,
            },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
            },
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Guide", path: "/guide" },
          ]),
        ]}
      />

      <main className="min-h-dvh bg-stone-50 px-5 py-6 lg:py-10 max-w-5xl mx-auto">
        <PageBanner
          title="Dutch cycling guides for expats"
          subtitle="Free reference guides, glossary, and signs reference for cycling in the Netherlands."
        />

        <p className="text-stone-600 text-sm leading-relaxed mb-6 max-w-2xl">
          New to cycling in the Netherlands? Start with{" "}
          <Link
            href="/guide/fundamentals"
            className="underline underline-offset-2 hover:text-stone-900 transition-colors"
          >
            the fundamentals
          </Link>
          , then{" "}
          <Link
            href="/guide/priority"
            className="underline underline-offset-2 hover:text-stone-900 transition-colors"
          >
            priority rules and shark teeth
          </Link>
          ,{" "}
          <Link
            href="/guide/signs"
            className="underline underline-offset-2 hover:text-stone-900 transition-colors"
          >
            Dutch road signs
          </Link>{" "}
          and{" "}
          <Link
            href="/guide/legal"
            className="underline underline-offset-2 hover:text-stone-900 transition-colors"
          >
            cycling fines and legal rules
          </Link>
          .
        </p>

        <div className="flex flex-col gap-3">
          {guides.map((guide, i) => (
            <Link
              key={guide.moduleId}
              href={`/guide/${guide.moduleId}`}
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded-lg animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <Card hover>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display font-semibold text-stone-900 text-sm group-hover:text-orange transition-colors duration-150">
                      {guide.title}
                    </h2>
                    <p
                      className="text-stone-600 text-xs mt-0.5 line-clamp-1"
                      title={guide.subtitle}
                    >
                      {guide.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs text-stone-400">
                      {guide.sections.length} topics
                    </span>
                    <ChevronRight
                      size={16}
                      className="text-stone-400 group-hover:text-orange transition-colors duration-150"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
          {[
            {
              href: "/guide/signs",
              title: "Dutch road signs explained",
              subtitle:
                "Blue mandatory circles, red prohibitions, priority diamonds and uitgezonderd sub-signs",
            },
            {
              href: "/guide/glossary",
              title: "Dutch cycling glossary",
              subtitle: "Dutch cycling terms translated, with pronunciation",
            },
          ].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded-lg animate-fade-up"
              style={{ animationDelay: `${(guides.length + i) * 60}ms` }}
            >
              <Card hover>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display font-semibold text-stone-900 text-sm group-hover:text-orange transition-colors duration-150">
                      {item.title}
                    </h2>
                    <p
                      className="text-stone-600 text-xs mt-0.5 line-clamp-1"
                      title={item.subtitle}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-stone-400 group-hover:text-orange transition-colors duration-150 flex-shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
