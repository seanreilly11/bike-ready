import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "What cookies CycleDutch uses and why.",
  alternates: { canonical: "/cookies" },
};

interface CookieRow {
  name: string;
  purpose: string;
  duration: string;
  /** localStorage entry rather than a cookie */
  local?: boolean;
}

const NECESSARY: CookieRow[] = [
  {
    name: "sb-[project]-auth-token",
    purpose: "Supabase authentication session. Keeps you logged in between visits.",
    // TODO(Sean): CLAUDE.md says sessions last 30 days; confirm which is right.
    duration: "Until sign-out or 7 days",
  },
  {
    name: "store",
    purpose: "Stores your question progress and earned badges on this device. Synced to your account once you sign in.",
    duration: "Until account created or cleared",
    local: true,
  },
  {
    name: "onboarding_done",
    purpose: "Remembers whether you have completed the onboarding overlay.",
    duration: "Permanent (localStorage)",
    local: true,
  },
  {
    name: "return_banner_dismissed",
    purpose: "Remembers that you closed the \"save your progress\" banner, so it stays closed.",
    duration: "Permanent (localStorage)",
    local: true,
  },
  {
    name: "signed_in_before",
    purpose: "Remembers that this device has signed in before, so the sign-in dialog shows the right instructions.",
    duration: "Permanent (localStorage)",
    local: true,
  },
  {
    name: "cookie_consent",
    purpose: "Remembers whether you accepted or declined analytics, so we don't ask again.",
    duration: "Permanent (localStorage)",
    local: true,
  },
  {
    name: "rider_profile, riding_timeline",
    purpose: "Your answers to the onboarding questions (what you ride, when you start), used to suggest where to begin.",
    duration: "Permanent (localStorage)",
    local: true,
  },
  {
    name: "__cf_bm",
    purpose: "Set by Cloudflare for Paddle, our payment provider, when its checkout script loads. Protects the checkout against bots.",
    duration: "30 minutes",
  },
];

const MEASUREMENT: CookieRow[] = [
  {
    name: "ab_hero_copy",
    purpose: "Which version of the home page text you were shown, so you see the same one each visit. A random label such as \"variant_a\" - no identifier.",
    duration: "1 year (cookie and localStorage)",
  },
  {
    name: "signup_tracked",
    purpose: "Remembers that your sign-up was already counted, so it isn't counted twice. Contains only \"true\".",
    duration: "Permanent (localStorage)",
    local: true,
  },
];

const ANALYTICS: CookieRow[] = [
  {
    name: "ph_[project]_posthog",
    purpose: "PostHog analytics: a random ID and session data used to count which modules are opened and how questions are answered. Linked to your account if you sign in.",
    duration: "Until cleared (localStorage)",
    local: true,
  },
  {
    name: "anon_id",
    purpose: "A random ID attached to analytics events, so we can tell visits from the same device apart.",
    duration: "Permanent (localStorage)",
    local: true,
  },
  {
    name: "__ph_opt_in_out_[project]",
    purpose: "PostHog's record of your analytics choice.",
    duration: "Permanent (localStorage)",
    local: true,
  },
];

// Stacked list on phones (a 3-column table overflows at 390px), table from sm up.
function CookieTable({ rows, className = "" }: { rows: CookieRow[]; className?: string }) {
  return (
    <div className={`rounded-lg border border-stone-200 text-sm ${className}`}>
      <ul className="divide-y divide-stone-200 sm:hidden">
        {rows.map((row) => (
          <li key={row.name} className="px-4 py-3">
            <p className="font-mono text-xs text-stone-900 break-all mb-1">{row.name}</p>
            <p className="text-stone-600">
              {row.purpose}
              {row.local && <span className="text-stone-400"> Not a cookie - localStorage data.</span>}
            </p>
            <p className="text-stone-400 text-xs mt-1">Duration: {row.duration}</p>
          </li>
        ))}
      </ul>
      <table className="hidden sm:table w-full">
        <thead>
          <tr className="bg-stone-100 text-left">
            <th className="font-display font-semibold text-stone-900 px-4 py-3 whitespace-nowrap">Cookie</th>
            <th className="font-display font-semibold text-stone-900 px-4 py-3">Purpose</th>
            <th className="font-display font-semibold text-stone-900 px-4 py-3 whitespace-nowrap">Duration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-200">
          {rows.map((row) => (
            <tr key={row.name}>
              <td className="px-4 py-3 text-stone-600 align-top font-mono text-xs">{row.name}</td>
              <td className="px-4 py-3 text-stone-600 align-top">
                {row.purpose}
                {row.local && <span className="text-stone-400"> Not a cookie - localStorage data.</span>}
              </td>
              <td className="px-4 py-3 text-stone-600 align-top">{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CookiesPage() {
  return (
    <>
      <h1 className="font-display font-semibold text-2xl text-stone-900 mb-2">
        Cookie policy
      </h1>
      <p className="text-xs text-stone-400 font-mono mb-10">
        Last updated: December 2026 · Applies to cycledutch.com
      </p>

      {/* What are cookies */}
      <section className="mb-8">
        <h2 className="font-display font-semibold text-lg text-stone-900 mb-3">
          What are cookies
        </h2>
        <p className="text-sm text-stone-600 leading-relaxed">
          Cookies are small text files stored on your device when you visit a
          website. We use cookies and similar local storage technologies to make
          CycleDutch work and to understand how it is used.
        </p>
      </section>

      {/* Cookies we use */}
      <section className="mb-8">
        <h2 className="font-display font-semibold text-lg text-stone-900 mb-5">
          Cookies we use
        </h2>

        {/* Strictly necessary */}
        <h3 className="font-display font-semibold text-base text-stone-900 mb-3">
          Strictly necessary{" "}
          <span className="text-xs font-mono font-normal text-stone-400 ml-1">
            no consent required
          </span>
        </h3>
        <CookieTable rows={NECESSARY} className="mb-7" />

        {/* Measurement without personal data */}
        <h3 className="font-display font-semibold text-base text-stone-900 mb-3">
          Measurement without personal data{" "}
          <span className="text-xs font-mono font-normal text-stone-400 ml-1">
            no consent required
          </span>
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-3">
          These contain no identifier and stay on your device. They only reach
          PostHog, attached to analytics events, if you accept analytics.
        </p>
        <CookieTable rows={MEASUREMENT} className="mb-7" />

        {/* Analytics */}
        <h3 className="font-display font-semibold text-base text-stone-900 mb-3">
          Analytics{" "}
          <span className="text-xs font-mono font-normal text-stone-400 ml-1">
            requires consent
          </span>
        </h3>
        <CookieTable rows={ANALYTICS} />
      </section>

      {/* Cookie consent */}
      <section className="mb-8">
        <h2 className="font-display font-semibold text-lg text-stone-900 mb-3">
          Cookie consent
        </h2>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          Strictly necessary and measurement entries are set automatically.
          Analytics entries are only stored after you accept analytics in the
          cookie banner shown on your first visit.
        </p>
        <p className="text-sm text-stone-600 leading-relaxed">
          You can withdraw consent at any time by clicking &quot;Cookie
          settings&quot; in the footer. Withdrawing consent will stop PostHog
          from collecting new data. It will not delete data already collected.
        </p>
      </section>

      {/* Managing cookies in your browser */}
      <section className="mb-8">
        <h2 className="font-display font-semibold text-lg text-stone-900 mb-3">
          Managing cookies in your browser
        </h2>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          You can delete or block cookies through your browser settings. Note
          that blocking strictly necessary cookies will prevent you from staying
          logged in. Instructions for major browsers:
        </p>
        <ul className="space-y-2 pl-4 border-l-2 border-stone-200">
          {[
            {
              browser: "Chrome",
              path: "Settings → Privacy and Security → Cookies",
            },
            {
              browser: "Firefox",
              path: "Settings → Privacy and Security → Cookies and Site Data",
            },
            {
              browser: "Safari",
              path: "Settings → Privacy → Manage Website Data",
            },
          ].map((item) => (
            <li
              key={item.browser}
              className="text-sm text-stone-600 leading-relaxed"
            >
              <span className="font-semibold text-stone-900">
                {item.browser}:
              </span>{" "}
              {item.path}
            </li>
          ))}
        </ul>
      </section>

      {/* Third-party cookies */}
      <section>
        <h2 className="font-display font-semibold text-lg text-stone-900 mb-3">
          Third-party cookies
        </h2>
        <p className="text-sm text-stone-600 leading-relaxed">
          We do not allow third-party advertisers to set cookies on CycleDutch.
          The only third-party cookie is __cf_bm, a security cookie set by
          Cloudflare for Paddle (payment processing). PostHog stores its data
          in your browser on our domain, as listed above, not as a third-party
          cookie.
        </p>
      </section>
    </>
  );
}
