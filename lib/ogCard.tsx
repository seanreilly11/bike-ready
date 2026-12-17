import { ImageResponse } from "next/og";
import { colors } from "@/lib/tokens";

export const OG_SIZE = { width: 1200, height: 630 };

// Bricolage subset to the card's text. Every string on the card must be in
// `text`, or missing glyphs fall back one by one and the line looks mixed.
// Returns null if Google Fonts is unreachable at build time; the card then
// renders in the bundled default font.
async function loadFont(weight: 400 | 600, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

interface OgCardProps {
  heading: string;
  subtitle: string;
  footer: string;
}

// Flat type card: cream ground, near-black heading, orange only for the
// wordmark and the row of shark teeth. No emoji, gradients or shadows.
export async function ogCard({ heading, subtitle, footer }: OgCardProps) {
  const text = `CycleDutch${heading}${subtitle}${footer}`;
  const [regular, semibold] = await Promise.all([loadFont(400, text), loadFont(600, text)]);
  const fonts = regular && semibold
    ? [
        { name: "Bricolage", data: regular, weight: 400 as const, style: "normal" as const },
        { name: "Bricolage", data: semibold, weight: 600 as const, style: "normal" as const },
      ]
    : undefined;
  const display = fonts ? { fontFamily: "Bricolage", fontWeight: 600 } : {};

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: colors.stone50,
          color: colors.stone900,
          fontFamily: fonts ? "Bricolage" : undefined,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 40,
            color: colors.orange,
            ...display,
          }}
        >
          CycleDutch
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              maxWidth: 1000,
              ...display,
            }}
          >
            {heading}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              marginTop: 24,
              color: colors.stone600,
              maxWidth: 980,
              lineHeight: 1.35,
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: colors.stone600 }}>
            {footer}
          </div>
          {/* Shark teeth: the give-way marking, points facing the reader */}
          <svg width="220" height="40" viewBox="0 0 220 40">
            {[0, 1, 2, 3, 4].map((i) => (
              <polygon
                key={i}
                points={`${i * 46},0 ${i * 46 + 36},0 ${i * 46 + 18},40`}
                fill={colors.orange}
              />
            ))}
          </svg>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts,
    },
  );
}
