# Fact check: laws and fines (18 Dec 2026)

Every legal claim in `data/questions.json`, `data/lessons.json`, `data/guides.json`, `data/signs-reference.json` and `data/faqs.ts` was checked against the primary texts:

- RVV 1990 and BABW (wetten.overheid.nl)
- Regeling voertuigen, chapter 5 section 9 (bicycles)
- WVW 1994
- OM Feitenboekje 2026 (fine amounts)

## Fixed

| Topic | Was | Now | Source |
| --- | --- | --- | --- |
| Lights fine | €75 per missing light | One €75 fine, whether front, rear or both are missing | Feitenboekje R 438 k |
| Trams | "Absolute priority", overriding lights and signs ("Art. 11") | You give way to trams at junctions as an exception to right-before-left. Signs and lights still apply. The advice to always look for trams is kept. | RVV art. 15(2)(b), art. 63 |
| Priority order | Emergency > trams > priority road > right-before-left | Instructions > emergency vehicles > traffic lights > signs and markings > basic rules (right-before-left, with the tram exception) | RVV art. 82, 50, 64, 63, 15 |
| Bus lanes | Open to cyclists unless signed | Buses and trams only (infrastructure_009 answer flipped) | RVV art. 81 |
| Fietsstraat | Cars may not overtake | No legal status and no overtaking ban; cars are guests by design (signs_003 answer flipped; sign code L51b removed) | Not in RVV/BABW |
| "Inhalen verboden" | Applies to cyclists | Sign F1 covers motor vehicles only (vocabulary_011 answer flipped) | RVV Appendix 1, F1 |
| Passengers | Needs footrests and handholds | One passenger aged 8+ on the rack; under 8 in a seat supporting back, hands and feet (legal_010 answer changed) | RVV art. 58a |
| Cycle paths | Any marked fietspad is mandatory | Only G11/G12a are mandatory; G13 "fietspad" is optional (fundamentals_002 answer flipped) | RVV art. 5 |
| Helmets | Only speed pedelecs | All moped riders, including snorfiets and speed pedelecs | RVV art. 60 |
| Phone | "Using" a phone | Holding a phone; €170 (not €95) | RVV art. 61a |
| Riding abreast | "Most roads"; must make way | Two abreast on any road or path; single file is courtesy | RVV art. 3 |
| Towing a bike | Illegal (both hands required) | No specific ban; reframed as safety advice | WVW art. 5 |
| Flashing lights | Tolerated | Not allowed | RVV art. 35a |
| Brakes | Two brakes | One working brake (two if rim brakes only) | Regeling voertuigen 5.9.38 |
| Wheel reflectors | Spoke reflectors | On tyres or rims | Regeling voertuigen 5.9.51, 5.9.54 |
| Sign codes | C15 for no cycling; B01/B02; E1 on signs_020 | C14; B1/B2; E3 | RVV Appendix 1 |
| C14 / C1 Dutch names | "Verboden fietsen"; "Gesloten voor alle verkeer" | "Gesloten voor fietsen"; "Gesloten in beide richtingen" (pedestrians allowed) | RVV Appendix 1 |
| "End of" signs | Always a red sash | Only G12 has a red line; B2 and speed-limit ends use black/grey stripes | RVV Appendix 1 |
| Citations | Art. 16, Art. 49a, "Voertuigreglement" | Sign B1 + art. 63; art. 49(2); Regeling voertuigen articles | — |
| Roundabouts | Cycle rings "have priority" at most roundabouts; no markings = car goes first | Priority comes from shark teeth and sign B6 at each crossing. In towns these usually favour the ring (CROW), outside towns often not. With no markings, don't assume either way. Questions mixed_005, infrastructure_001/003/013 rewritten | RVV art. 80, art. 18, Appendix 1 B6 |
| Roundabout signalling | "RVV 1990" for exit timing | Art. 17 requires a signal; the timing is advice | RVV art. 17 |
| Bell / pavement fines | Removed earlier as unverified | €50 / €75 restored in the guide | Feitenboekje 2026 |

Fines are labelled "(2026 amount)" where they appear in copy.

## Not changed: needs your call

1. ~~Roundabouts~~: done, see table above.
2. **vocabulary_017 "rijwielpad"**: an old term, not a separate legal category. Probably fine as vocabulary.
3. **"Doorrijden verboden" = don't block the junction** (vocabulary_009, Dutch Words lessons, guide). I couldn't confirm this mapping to a standard sign.
4. **City Cycling hard lesson**: "A vehicle parked illegally on your cycle path is liable..." is a civil liability claim; no source found.
5. **Signalling exemption** (guide, fundamentals section): implies you can skip signalling when unsafe. RVV art. 17(2) has no exception.
6. **Bike impounding** (guide, city section): process and fees vary by municipality.
7. **"Very young children tolerated on the pavement"** (guide, legal section): practice, not law.
8. **"Move to the right and stop"** for emergency vehicles: art. 50 only says give way. The guide now says "make way"; check the other places it appears.
9. **Flashing lights fine** (R 438 m): this line may be for Segways, so no amount is quoted.
10. ~~Passenger fine and E3 fine~~: E3 (bikes) €40 confirmed (R 587 a). No passenger fine is quoted in the copy.

## 2027 fines

New amounts take effect on 1 January 2027. The proposed amounts are: phone €180, red light €130, lights €80, cycle path €80. These are not final. Once the official Feitenboekje 2027 is published, update `data/constants.ts` and every "(2026 amount)" in the data files.
