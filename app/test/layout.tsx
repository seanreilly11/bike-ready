import type { Metadata } from "next";
import modules from "@/data/modules";
import { TEST_PER_MODULE } from "@/types";

export const metadata: Metadata = {
  title: "Test",
  description:
    `Take the CycleDutch Test - ${modules.length * TEST_PER_MODULE} questions across all modules. Pass to earn your CycleDutch badge.`,
  alternates: { canonical: "/test" },
  // See /review: gated, stateful, nothing crawlable. Allowed in robots.txt
  // precisely so this noindex is readable.
  robots: { index: false, follow: true },
};

export default function TestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
