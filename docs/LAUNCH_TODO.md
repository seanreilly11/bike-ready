# Launch TODO (social-ready pass, 17 Dec 2026)

These are facts I couldn't verify from the code or the Terms. The copy has been left alone or written conservatively until you decide.

## Facts to confirm

- [ ] **TODO: bell and pavement fines for 2026.** The old €35 (no bell) and €95 (riding on the pavement) amounts were removed from the guide copy because they weren't in the 2026 list you gave. Add them back to `data/guides.json` once confirmed. €35 and €95 still appear as *wrong* answer options in a few questions, which is fine.
- [ ] **TODO: "no lights €75".** The copy treats this as €75 per missing light (front or rear). Confirm it isn't €75 total.
- [ ] **TODO: payment methods.** The FAQ says "major credit and debit cards", which matches the Terms. Paddle may also show iDEAL, PayPal or Apple Pay. If they're enabled, update the FAQ (`data/faqs.ts`, `PURCHASE_FAQS`) and the Terms together.
- [ ] **TODO: refund and access FAQ.** These answers repeat the Terms: a 14-day refund if no premium content has been opened, and access that doesn't expire. Confirm they still say what you intend.
- [ ] **TODO: session length.** The cookie policy says the auth cookie lasts "until sign-out or 7 days", but CLAUDE.md says 30 days. Check the Supabase setting and fix whichever is wrong (`app/(legal)/cookies/page.tsx`, marked inline).
- [ ] **TODO: unlisted localStorage keys.** These keys are in use but not listed in the cookie policy: `anon_id`, `cookie_consent`, `rider_profile`, `riding_timeline` and `signup_tracked`. Two of the new keys added in this pass (`return_banner_dismissed` and `signed_in_before`) are listed.

## Content issues found

- [ ] **signs_020 image mismatch.** The `no_parking` image shows an E3 sign (no parking for bicycles *and mopeds*), but the question explains it as E1 (no parking). Either swap the image or reword the explanation.
- [ ] **"80+ scenarios".** I couldn't find this in the code, so it's probably in a social post or bio. There are 79 active questions: legal 14, priority 13, vocabulary 12, roadusers 11, infrastructure 11, signs 10, fundamentals 8. Say "79 scenarios" or "nearly 80".

- [ ] **Onboarding is 4 steps, not 1.** CLAUDE.md describes a single-screen overlay, but the live one has 4 steps: welcome, rider profile, timeline, then plan. Its buttons still show arrows ("Get started →", "Continue →"). The arrows were left alone because the brief only asked for the header and final CTA.

## Optional

- [ ] **TODO: domain email.** Contact and refunds use dovedaledev@gmail.com (Imprint, Terms, FAQ). A `hello@cycledutch.com` address would look more trustworthy at checkout.
- [ ] **Hero A/B test.** The body copy for the `control` variant was made more concrete in this pass. Its results from before and after the change aren't comparable, so consider resetting the experiment in PostHog.
- [ ] **`Module.icon` field.** Nothing reads it any more, because module cards now use numbers. Remove it from `data/modules.ts` and `types/index.ts` when convenient.
