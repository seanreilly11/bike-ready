import { OG_SIZE, ogCard } from "@/lib/ogCard";
import { TRUST_LINE } from "@/data/constants";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "CycleDutch - Dutch cycling rules for expats";

export default function OpengraphImage() {
  return ogCard({
    heading: "Dutch cycling rules for expats",
    subtitle: "Priority junctions, shark teeth, trams, signs and fines. Start free, no account needed.",
    footer: `cycledutch.com · ${TRUST_LINE}`,
  });
}
