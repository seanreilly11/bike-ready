"use client";

import { useEffect, useRef } from "react";

/**
 * Scrolls the returned element into view whenever `key` changes (not on
 * mount). For in-page steps like Next question: on mobile people tap Next at
 * the bottom of a long feedback panel, and without this the new question
 * renders at the old scroll position, under the sticky headers.
 *
 * Give the element a `scroll-mt-*` at least as tall as the sticky chrome above
 * it, so it lands just below the headers instead of behind them.
 */
export function useScrollToTopOn<T extends HTMLElement = HTMLDivElement>(
  key: unknown,
) {
  const ref = useRef<T>(null);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    ref.current?.scrollIntoView({ block: "start" });
  }, [key]);

  return ref;
}
