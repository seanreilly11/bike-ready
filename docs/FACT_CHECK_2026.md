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

## Follow-up fixes (18 Dec 2026)

- **Rijwielpad** (vocabulary_017): a text board is optional like G13; only the round blue sign is mandatory (art. 5). Answer changed.
- **"Doorrijden verboden"**: not a standard sign. Replaced with the real rule, art. 14 ("Bestuurders mogen een kruispunt niet blokkeren"), in vocabulary_009, the lessons, the guide and the glossary.
- **Liability sentence** in the City Cycling lesson removed (no source).
- **Signalling**: art. 17 has no exception; the guide now says always signal, early if you need both hands to brake.
- **Bike impounding** claims removed from the alcohol section and FAQ.
- **Children on the pavement**: no legal exception; described as police practice.
- **Emergency vehicles**: "make way" instead of "move to the right and stop" (art. 50).
- **Woonerf**: 15 km/h and pedestrians may use the full width (art. 44-45), not "walking pace".
- **Glossary** (`data/glossary.json`, not in the first check): fietsstraat, auto te gast, inhalen verboden, speed pedelec, busstrook, woonerf and the fietspad sign description fixed.

## Still open

- **Snorfiets "allowed on most cycle paths"** (glossary, guide): broadly true, but some cities (Amsterdam) have moved snorfietsen to the road. Not changed.
- **Flashing lights fine** (R 438 m): no amount quoted, by design.

## 2027 fines

New amounts take effect on 1 January 2027. The proposed amounts are: phone €180, red light €130, lights €80, cycle path €80. These are not final. Once the official Feitenboekje 2027 is published, update `data/constants.ts` and every "(2026 amount)" in the data files.
