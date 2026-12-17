import { FREE_PER_MODULE } from "@/types";

// Machine-readable halves of the price, for schema.org Offer and Paddle. Keep
// APP_PRICE (the display string) in step with them.
export const APP_PRICE_AMOUNT = "9.99";
export const APP_CURRENCY = "EUR";

export const APP_PRICE = "€9.99";

// Trust line shown in the hero and GateModal. Deliberately a claim about the
// source of the content, not about how many people use it: a user-count claim
// we cannot evidence is a misleading commercial practice under NL/EU consumer
// law. Keep any replacement verifiable from the product itself - 41 questions
// in data/questions.json cite RVV 1990 directly.
export const TRUST_LINE = "Based on Dutch traffic law (RVV 1990)";

// Shown in every unlock surface so the price never disappears mid-flow.
export const PRICE_TERMS = `${APP_PRICE} one-off, no subscription, via Paddle`;

// 2026 cyclist fines (OM tariff list), excluding the €9 admin charge:
// holding a phone €170, red light €120, no lights €75, ignoring a mandatory
// cycle path €75. Tariffs are re-indexed every 1 January - update FINES_YEAR
// and every amount in data/*.json together, misleading-advertising risk in NL/EU.
export const FINES_YEAR = "2026";
export const RED_LIGHT_FINE = "€120";

// Price anchor: a real fine dwarfs the course price, so it sits next to
// APP_PRICE (never a cost in isolation). Always carries the year.
export const FINE_ANCHOR = `Less than the ${RED_LIGHT_FINE} fine for running a red light (${FINES_YEAR} amount)`;

// The free offer, worded once. Fundamentals is free in full; every other
// module previews FREE_PER_MODULE questions. Use this instead of rewording it.
export const FREE_OFFER = `Fundamentals free in full, plus ${FREE_PER_MODULE} free questions in every other module`;
