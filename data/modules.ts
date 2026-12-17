import {
  Bike,
  Zap,
  Signpost,
  Footprints,
  RotateCw,
  Scale,
  Languages,
} from "lucide-react";
import type { Module } from "@/types";

const modules: Module[] = [
  {
    id: "fundamentals",
    title: "Fundamentals",
    icon: Bike,
    description:
      "Riding on the right, cycle paths, lights after dark, phones and red lights.",
    badgeId: "badge_fundamentals",
    badgeName: "Ready to Ride",
    alwaysFree: true,
  },
  {
    id: "priority",
    title: "Priority Rules",
    icon: Zap,
    description: "Right before left, shark teeth, priority roads and who goes first at junctions.",
    badgeId: "badge_priority",
    badgeName: "Priority Pro",
    alwaysFree: false,
  },
  {
    id: "signs",
    title: "Signs & Signals",
    icon: Signpost,
    description: "Blue, red and white signs and their sub-signs, read from the saddle.",
    badgeId: "badge_signs",
    badgeName: "Sign Reader",
    alwaysFree: false,
  },
  {
    id: "roadusers",
    title: "Road Users",
    icon: Footprints,
    description: "Trams, pedestrians, trucks turning right and crowded city streets.",
    badgeId: "badge_roadusers",
    badgeName: "Road Aware",
    alwaysFree: false,
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    icon: RotateCw,
    description: "Roundabouts, cycle lanes, bus lanes and one-way streets.",
    badgeId: "badge_infra",
    badgeName: "Roundabout Ready",
    alwaysFree: false,
  },
  {
    id: "legal",
    title: "Legal Rules",
    icon: Scale,
    description:
      "Bells, reflectors, phones, alcohol, passengers and the fines.",
    badgeId: "badge_legal",
    badgeName: "Law Abiding",
    alwaysFree: false,
  },
  {
    id: "vocabulary",
    title: "Vocabulary",
    icon: Languages,
    description: "Voorrang verlenen, haaientanden, uitgezonderd and other words on Dutch signs.",
    badgeId: "badge_vocab",
    badgeName: "Dutch Speaker",
    alwaysFree: false,
  },
];

export default modules;
