"use client";

import Link from "next/link";
import { COOKIE_SETTINGS_EVENT } from "@/components/layout/CookieConsentBanner";
import { PREMIUM_ENABLED } from "@/lib/config";

export function Footer() {
  function openCookieSettings() {
    window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_EVENT));
  }

  return (
    <footer className="border-t border-stone-200 py-5 px-5 pb-20 sm:pb-5">
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="text-xs text-stone-400 space-y-1">
          <p>© {new Date().getFullYear()} CycleDutch · KvK 42110285</p>
          <p>
            {PREMIUM_ENABLED && "Payments via Paddle · "}
            <Link
              href="/imprint"
              className="underline underline-offset-2 hover:text-stone-600 transition-colors"
            >
              Contact
            </Link>
          </p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2" aria-label="Footer">
          {[
            { href: "/guide", label: "Guide" },
            { href: "/guide/signs", label: "Road signs" },
            { href: "/guide/glossary", label: "Glossary" },
            { href: "/guide/legal", label: "Cycling fines" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs text-stone-400 hover:text-stone-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/privacy"
            className="text-xs text-stone-400 hover:text-stone-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded"
          >
            Privacy policy
          </Link>
          {PREMIUM_ENABLED && (
            <Link
              href="/terms"
              className="text-xs text-stone-400 hover:text-stone-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded"
            >
              Terms of service
            </Link>
          )}
          <Link
            href="/cookies"
            className="text-xs text-stone-400 hover:text-stone-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded"
          >
            Cookie policy
          </Link>
          <Link
            href="/imprint"
            className="text-xs text-stone-400 hover:text-stone-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded"
          >
            Imprint
          </Link>
          <button
            onClick={openCookieSettings}
            type="button"
            className="text-xs text-stone-400 cursor-pointer hover:text-stone-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 rounded"
          >
            Cookie settings
          </button>
        </nav>
      </div>
    </footer>
  );
}
