import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { colors } from "@/lib/tokens";

export const OG_SIZE = { width: 1200, height: 630 };

// Bricolage static TTFs committed under assets/fonts (SIL OFL). Read from disk
// rather than fetched from Google Fonts: a rate-limited or odd response at
// build time crashed satori and failed the whole deploy. Returns null if the
// file can't be read; the card then renders in the bundled default font.
async function loadFont(weight: 400 | 600): Promise<Buffer | null> {
  try {
    return await readFile(join(process.cwd(), "assets/fonts", `BricolageGrotesque-${weight}.ttf`));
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
  const [regular, semibold] = await Promise.all([loadFont(400), loadFont(600)]);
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
