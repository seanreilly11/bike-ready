import { colors, roadColors } from "@/lib/tokens";

/**
 * Top-down diagram: a red cycle path meets a road, shark teeth (haaientanden)
 * across the path, a car approaching from the cyclist's left. Illustrates the
 * one case expats get wrong most: markings override right-before-left.
 */
export default function SharkTeethJunction() {
  // Four teeth across the 40px-wide path, points facing the cyclist.
  const teeth = [140, 150, 160, 170];

  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-labelledby="shark-teeth-title"
      className="w-full h-auto rounded-lg"
    >
      <title id="shark-teeth-title">
        A cycle path joins a road. White shark-teeth triangles across the path
        point at the cyclist. A car approaches on the road from the
        cyclist&apos;s left.
      </title>

      <rect width="320" height="220" fill={roadColors.verge} />

      {/* Main road with a dashed centre line */}
      <rect y="70" width="320" height="64" fill={roadColors.asphalt} />
      <line
        x1="0"
        y1="102"
        x2="320"
        y2="102"
        stroke={roadColors.paint}
        strokeWidth="2"
        strokeDasharray="12 10"
      />

      {/* Cycle path joining from below */}
      <rect x="140" y="134" width="40" height="86" fill={roadColors.cyclePath} />

      {/* Shark teeth: give way */}
      {teeth.map((x) => (
        <polygon
          key={x}
          points={`${x},136 ${x + 10},136 ${x + 5},148`}
          fill={roadColors.paint}
        />
      ))}

      {/* Car from the left, in the near lane */}
      <rect x="36" y="110" width="40" height="18" rx="3" fill={colors.stone900} />
      <path
        d="M84 119 H110 M104 113 L110 119 L104 125"
        stroke={colors.stone900}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* You, waiting at the teeth */}
      <circle cx="160" cy="176" r="7" fill={colors.orange} />
      <path
        d="M160 202 V188"
        stroke={colors.orange}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
