import guides from "@/data/guides.json";
import { OG_SIZE, ogCard } from "@/lib/ogCard";

export const size = OG_SIZE;
export const contentType = "image/png";

// Pre-render one OG card per guide at build time.
export function generateStaticParams() {
  return guides.map((g) => ({ moduleId: g.moduleId }));
}

export default async function GuideOpengraphImage({
  params,
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const { moduleId } = await params;
  const guide = guides.find((g) => g.moduleId === moduleId);

  return ogCard({
    heading: guide?.h1 ?? guide?.title ?? "Dutch cycling guide",
    subtitle: guide?.subtitle ?? "Cycle safely in the Netherlands",
    footer: "cycledutch.com · Dutch cycling guide for expats",
  });
}
