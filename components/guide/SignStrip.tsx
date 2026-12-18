import Image from "next/image";
import signsData from "@/data/signs-reference.json";
import { SIGN_REFERENCE_IMAGES } from "@/data/signImages";
import type { SignsCategory } from "@/types";

interface SignStripProps {
  /** `component` keys from data/signs-reference.json that have a real photo */
  ids: string[];
}

const categories: SignsCategory[] = signsData.sign_categories;
const allSigns = categories.flatMap((c) => c.signs);

// A short row of real Dutch sign photos with their Dutch and English names.
// Signs without a photo are skipped, never drawn.
export default function SignStrip({ ids }: SignStripProps) {
  const items = ids.flatMap((id) => {
    const sign = allSigns.find((s) => s.component === id);
    const image = SIGN_REFERENCE_IMAGES[id];
    return sign && image ? [{ sign, image }] : [];
  });

  return (
    <ul className="grid grid-cols-3 gap-3">
      {items.map(({ sign, image }) => (
        <li
          key={sign.id}
          className="bg-white border border-stone-200 rounded-lg p-3 flex flex-col items-center text-center"
        >
          <Image
            src={image}
            alt=""
            width={64}
            height={64}
            className="h-16 w-16 object-contain mb-2"
          />
          <p className="font-display font-semibold text-sm text-stone-900 leading-tight">
            {sign.dutch_name}
          </p>
          <p className="text-xs text-stone-600 mt-0.5">{sign.name}</p>
        </li>
      ))}
    </ul>
  );
}
