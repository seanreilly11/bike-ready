import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-stone-50 px-6 text-center">
      <Compass size={48} className="text-stone-400 mb-4" aria-hidden="true" />
      <h1 className="font-display text-2xl font-semibold text-stone-900 mb-2">
        Page not found
      </h1>
      <p className="text-stone-600 mb-8 max-w-sm">
        This page doesn&apos;t exist. Head back to the modules to keep learning,
        or try the free guides.
      </p>
      <nav
        className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-8"
        aria-label="Popular pages"
      >
        {[
          { href: "/guide", label: "Cycling guides" },
          { href: "/guide/signs", label: "Road signs" },
          { href: "/guide/legal", label: "Cycling fines" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm text-stone-600 underline underline-offset-2 hover:text-stone-900 transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link
        href="/learn"
        className="px-4 py-2 rounded-lg bg-orange text-white font-semibold hover:bg-orange/90 transition-colors"
      >
        Back to modules
      </Link>
    </div>
  );
}
