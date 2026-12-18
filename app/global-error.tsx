"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Bike } from "lucide-react";
import * as Sentry from "@sentry/nextjs";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-dvh flex flex-col items-center justify-center bg-stone-50 px-6 text-center">
          <Bike size={32} strokeWidth={1.5} className="text-stone-400 mb-4" aria-hidden="true" />
          <h1 className="font-display text-2xl font-semibold text-stone-900 mb-2">
            Something went wrong
          </h1>
          <p className="text-stone-600 mb-8 max-w-sm">
            An unexpected error occurred. Your progress is safe.
          </p>
          <div className="flex gap-3">
            <button
              onClick={reset}
              className="px-4 py-2 rounded-lg bg-orange text-white font-semibold hover:bg-orange/90 transition-colors"
            >
              Try again
            </button>
            <Link
              href="/learn"
              className="px-4 py-2 rounded-lg border border-stone-200 text-stone-600 font-semibold hover:bg-stone-100 transition-colors"
            >
              Back to modules
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
