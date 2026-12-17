import Image from "next/image";
import type { StaticImageData } from "next/image";

import { SIGN_IMAGES } from "./signImages";

const SignImage = ({ src, alt }: { src: StaticImageData; alt: string }) => (
  <Image src={src} alt={alt} width={100} height={100} loading="lazy" />
);

const BothDirectionsSign = () => (
  <SignImage
    src={SIGN_IMAGES.both_directions}
    alt="White sign: a bicycle and a moped above two arrows pointing towards each other"
  />
);
const FietsstraatSign = () => (
  <SignImage src={SIGN_IMAGES.fietsstraat} alt="Blue sign reading &quot;fietsstraat&quot; and &quot;auto te gast&quot;, a cyclist in front of a red car" />
);
const LetOpSign = () => (
  <SignImage src={SIGN_IMAGES.let_op} alt="Blue sign reading &quot;LET OP&quot;: a right-turn arrow, a crossing and a red exclamation mark" />
);
const MandatoryCycleSign = () => (
  <SignImage src={SIGN_IMAGES.mandatory_cycle} alt="Round blue sign with a white bicycle" />
);
const MotorizedOnlySign = () => (
  <SignImage src={SIGN_IMAGES.motorized_only} alt="Square blue sign with a white car" />
);
const NoCyclingSign = () => (
  <SignImage src={SIGN_IMAGES.no_cycling} alt="Round white sign with a red border and a black bicycle" />
);
const NoParkingSign = () => (
  <SignImage src={SIGN_IMAGES.no_parking} alt="Round blue sign with a red border and red diagonal line, over a bicycle and a moped" />
);
const PriorityEndsSign = () => (
  <SignImage src={SIGN_IMAGES.priority_end} alt="Yellow diamond sign with a white border, crossed by black diagonal lines" />
);
const PriorityRoadSign = () => (
  <SignImage src={SIGN_IMAGES.priority_road} alt="Yellow diamond sign with a white border" />
);
const UitgezonderdEntrySign = () => (
  <SignImage
    src={SIGN_IMAGES.uitgezonderd_entry}
    alt="Round red sign with a white bar, above a plate reading &quot;uitgezonderd&quot; with a bicycle and a moped"
  />
);
const UitgezonderdSign = () => (
  <SignImage src={SIGN_IMAGES.uitgezonderd} alt="White plate reading &quot;uitgezonderd&quot; with a bicycle" />
);

// ---------------------------------------------------------------------------
// Registry - lookup by SignId
// ---------------------------------------------------------------------------

export const SIGN_REGISTRY = {
  both_directions: BothDirectionsSign,
  fietsstraat: FietsstraatSign,
  let_op: LetOpSign,
  mandatory_cycle: MandatoryCycleSign,
  motorized_only: MotorizedOnlySign,
  no_cycling: NoCyclingSign,
  no_parking: NoParkingSign,
  priority_ends: PriorityEndsSign,
  priority_road: PriorityRoadSign,
  uitgezonderd_entry: UitgezonderdEntrySign,
  uitgezonderd: UitgezonderdSign,
};
