# NOLA Dubai public-site audit used for this redesign

Audit date: 2026-08-24.

## Public pages found

1. `https://www.noladubai.com/` — homepage
2. `https://www.noladubai.com/citywalk` — Nola Bijou Bistro & Bar, City Walk
3. `https://www.noladubai.com/jlt` — Nola Eatery & Social House, JLT
4. `https://www.noladubai.com/menu` — City Walk menu gateway
5. `https://www.noladubai.com/menus` — JLT menu gateway
6. `https://www.noladubai.com/reservation` — reservation chooser
7. `https://www.noladubai.com/booknow` — legacy/duplicate booking page
8. `https://www.noladubai.com/awards` — older NOLA award archive
9. `https://www.noladubai.com/festiveseason` — expired 2024/25 festive campaign, still publicly accessible

The current navigation also links out to M Management's shared `Awards` and `Buzz` archives.

## Homepage content retained

- “cultivating good times / oozing nostalgia” positioning
- inspiration: 19th-century New Orleans, French influence, Caribbean energy, Southern flair
- two venue identities
- music as a core experience from daytime to late night
- jazz, complementary genres, Nuvo Soul band, resident DJ
- newsletter signup block
- both venue phone numbers, emails, addresses, opening hours
- smart-casual dress code / age-restriction notice

## City Walk facts retained

**Nola Bijou Bistro & Bar**  
C2, City Walk, Dubai  
+971 (0) 4 334 4098  
cwreservations@noladubai.com

Current public page positioning:
- inspired by a rural New Orleans colonial house in the 1800s
- intimate, chic setting
- 19th-century art-collector-home references
- marble-top jewel-box bar with carved wood
- sharing plates, raw-bar seafood, signature mains

Offers on the venue page:
- business lunch — page says 12–5pm Monday–Friday
- happy hour — 5–7pm daily
- ladies night — 7–11pm Wednesday

**Important discrepancy:** the current linked business-lunch PDF says Monday–Friday 12:00pm–3:45pm and AED 115 for 2 courses / AED 135 for 3 courses. This redesign uses the PDF's time/value in customer-facing offer copy.

## JLT facts retained

**Nola Eatery & Social House**  
Cluster P, Jumeirah Lakes Towers, Dubai  
+971 (0) 4 399 8155  
jltreservations@noladubai.com

Positioning:
- old Southern / Louisiana-style hospitality
- colorful cocktails
- New Orleans culinary inspiration
- Creole and Cajun traditions

Offers:
- happy hour — 5–7pm daily
- ladies night — 7–11pm Tuesday
- live jazz — Tuesday & Saturday

## Opening hours shown on current site

Both venues:
- Sunday–Thursday: 12pm–12am
- Friday–Saturday: 12pm–1am

## Booking endpoints

- City Walk: `https://eatapp.co/en/reserve/nola-city-walk-00c12b`
- JLT: `https://eatapp.co/reserve/nola-jumeirah-lake-towers`

Eat App terms surfaced publicly include:
- max 8 guests online
- 15-minute reservation grace period
- up to 3-hour dining duration
- smart-casual dress code
- family friendly
- age restrictions may apply
- indoor/terrace seating; City Walk also exposes bar area
- group bookings of 10+ use a mandatory sharing menu

## Directions resolved from original Google short links

- City Walk: 25.2081619, 55.2614876
- JLT: 25.0747288, 55.1447776

## Menu endpoints

### City Walk
- Food: `e57cce_83b63c8cb9df47f2af1f1cd25456ff7a.pdf`
- Beverage: `e57cce_63827f5374aa4df6911c943e505937f4.pdf`
- Business lunch: `e57cce_da66264487144399a82c322eb6225119.pdf`
- Dessert: `e57cce_2972392c309d46d496c92912d44ba6e3.pdf`
- Bar: `e57cce_10518749cd6b4d098cefc584f7712f2e.pdf`
- Ladies night: `e57cce_4677828bf91647d8a9763345c5dca2c5.pdf`

### JLT
- Food: `e57cce_5da46760fab74ca2bce3d38bb5b3699c.pdf`
- Beverage: `e57cce_c4292d8781e740dc9d8a66320a864ece.pdf`
- Dessert: `e57cce_52d8a769629443a792b9da199b69540b.pdf`
- Bar: `e57cce_b9ed800dad99408d91e57b9e2887bc26.pdf`
- Ladies night: current search also surfaces `e57cce_342072eb074845fc9492cb3c9087b285.pdf`

Full absolute URLs are in `lib/site-data.ts`.

## Awards / press

Current M Management awards page lists NOLA recognitions through 2024, including:
- 2024 Winner Best North American Restaurant — Time Out Restaurant Awards
- 2024 Highly Commended Best Happy Hour — Time Out Nightlife Awards
- 2023 Finalist Homegrown Restaurant — BBC Good Food ME
- 2021 Winner Favorite Bar — What's On Awards
- repeat Best North American / Caribbean cuisine wins in prior years

The external Buzz archive includes press from Condé Nast Traveller ME, Time Out Dubai, Emirates Woman, What's On Dubai, BBC Good Food Middle East and others.

## Social endpoints

- Instagram: `https://www.instagram.com/noladubai/`
- Facebook: `https://www.facebook.com/noladubai`
- X/public handle surfaced by current listings: `https://x.com/noladubai`

No current TikTok endpoint was reliably verifiable from the public site crawl, so one is **not invented** in the build.

## Newsletter limitation

The public Wix content shows an email signup field and “join the list” CTA, but the crawl does not expose the backing Wix/CRM submission endpoint. The rebuild therefore exposes a clean internal API route wired through `NEWSLETTER_WEBHOOK_URL`, rather than pretending to submit to an unknown endpoint.
