# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS, custom-coded (no framework, no CMS-as-a-platform). Fonts self-hosted in `fonts/` (Bricolage Grotesque, Inter Tight, Anton). Firebase Firestore (project "red-lotus-eventkalender", database `default`, collection `website`) is live as a read-only data source for the weekly menu (`speiseplan_*`) and catering availability (`verfuegbarkeit`, written by the internal Eventkalender). Hosting: Hostinger, deploy on push to `main`.

## Users

Three audiences, all in the Biberach/Ulm/Baden-Württemberg region (approx. 150 km radius):
- Gastgeber who want to **rent the food truck with crew** (Foodtruck mieten) for Firmenfeste, Hochzeiten, Geburtstage, Vereins- and Straßenfeste. This is now the lead use case of Site 1.
- Firmenkunden and Brautpaare planning catering (Buffet, Live-Cooking, Fingerfood, Abholung).
- Stammgäste of the weekly markets (Mittwoch Biberach, Donnerstag Laupheim; samstags Biberach als Red Lotus Streetfood) checking day, place and this week's menu.

## Product Purpose

The website for "Red Lotus Asian Food" (Site 1 of three planned Red Lotus sites), the original business Felix and his wife have run since 2022, starting with a small trailer ("Knutschkugel") and adding the big truck in 2025. Its job is to turn visitors into truck-rental and catering inquiries (via the Preisrechner and the inquiry forms) and to be the reference for the weekly market schedule. Success = more qualified inquiries and Preisrechner completions, especially for truck rental with crew.

## Positioning

**Ein Foodtruck, der Catering kann – nicht ein Caterer mit Truck.** Leitsatz: *Foodtruck-Seele, Catering-Niveau.* Playful in story, photos and details (night-market world: string lights, chalkboard, polaroids, order slip); calm and reliable wherever people book and pay (Preisrechner, Hochzeiten, inquiry). The truck is always rented **with crew**, never without staff. Site 1 shares its family DNA with Site 2 "Red Lotus Streetfood" (Anton type, red ticker band, polaroids) but stays the bookable, event-ready side; Site 2 is the casual Saturday street-food brand. Mechanism others cannot copy: two real trucks of their own, real event photography, a live weekly menu from the kitchen app, and a transparent public price calculator.

## Operating Context

- Wochenmärkte at fixed weekly locations (Mittwoch Biberach, Donnerstag Laupheim; samstags Biberach als Red Lotus Streetfood) — the current location/day must be easy to find, not buried in an FAQ as on the old site.
- Catering delivered on-site for company events, weddings, and private parties, booked via three separate segment-specific inquiry forms.
- Kochkurse run as hands-on group sessions (dumpling-folding, shared prep), bookable by private groups and companies (team event framing).
- Contact happens via WhatsApp (wa.me link), Instagram, email and a Kontakt page; the main conversion path is the Preisrechner.

## Capabilities and Constraints

- No traditional CMS. Static, hand-built HTML/CSS pages. Content that changes often (weekly menu, availability) comes from the `website` collection in the Firebase project "red-lotus-eventkalender"; `tools/speiseplan-statisch.py` also writes the menu into the static HTML between `<!--speiseplan:…-->` markers for SEO.
- Hard security constraint: the public website may only ever get **read-only** access to the new `website` Firestore collection. It must never have access to the internal collections (Löhne, Inventar, Bestellungen). This must be enforced with Firestore security rules before the Firebase integration ships.
- Three separate catering landing pages (Firmenevents / Hochzeiten / Private Feiern) instead of one page with sections, each with its own inquiry form and its own URL, for targeted local SEO and clearer user paths per audience.
- Kochkurse gets its own page and own form (a real gap on the old Wix site — the old link to it was broken).

## Brand Commitments

- Name: Red Lotus Asian Food (Site 1 of a three-site family: Site 1 Asian Food/catering, Site 2 Streetfood, Site 3 hub/blog — all must feel like "eine Familie, klar erkennbar" ; Site 1 is the night-market, event-and-booking side, Site 2 the casual Saturday street-food side).
- Logo: final decision is the **wordmark only** (lotus icon + "Red Lotus" script + "Asian Food" line), no circular badge. The round Maneki-Neko-cat badge is explicitly rejected for the website (mismatched symbolism: Japanese luck cat vs. Thai-leaning food offering; 3D badge vs. flat line-art wordmark) and is reserved for social media only. The two standalone lotus icons are approved for favicon / recurring divider use.
- Imagery must be real photography of the business's own events and food — explicitly not stock or AI-generated imagery (a flaw identified and rejected on the old Wix site, where some food photos were visibly AI-generated).
- Voice/character: warm, playful, night-market — du/ihr, direct, never corporate-clinical; calm and precise on prices and booking.

## Evidence on Hand

- 92 photos in the connected Lightroom folder, all reviewed. Strong existing material for Site 1: red-lantern-lit spring roll display against red velvet, canapé/betel-leaf appetizers, Thai-tea pudding jars, a fruit platter with edible flowers, a night shot of two trucks with string lights and guests at standing tables (social proof for events), and a warm ingredient-prep / dumpling-folding group photo for Kochkurse.
- Known gap: few photos of actual guests at the buffet/truck during a wedding or upscale corporate event (current material is mostly food/truck without people). More photos can be supplied later; layout should tolerate adding them.
- Reference for what NOT to repeat: the live Wix site at www.redlotus-asianfood.com, critiqued for inconsistent nav/URLs, a broken Kochkurse link, AI-looking food photos, market locations hidden in an FAQ, repetitive text, no testimonials/social proof, a broken WhatsApp link, and leftover old-agency/Wix branding in the footer. Its 4-step catering process, local-SEO meta text, and city list are the parts worth keeping.
- Full project briefing with all confirmed decisions: `Red Lotus - Projektbriefing Seite 1.md` in the user's Lightroom folder.

## Product Principles

1. Truck first: the food truck is the hero of the story; catering is what the truck can do.
2. Every claim needs a real photo behind it — no stock or AI imagery, ever.
   - Exception (decided by Felix, 19.12.2026): the loose decorative ingredients that orbit the plates in the food carousel (`img/gerichte/zutaten/`) may be AI-generated, because they show no dish, event, person or truck. Dishes, events, people and trucks stay real photography only.
   - Extension (decided by Felix, 20.12.2026): the same loose ingredients (chilies, herbs, lime) may also float around the truck photo in the homepage hero. The spice-dust and coconut-wave graphics in `img/gerichte/deko/` are computed textures, not photos and not AI images. The hero photo itself stays real photography.
3. Price transparency: the Preisrechner is the main path to an inquiry; the homepage order slip pre-fills it.
4. Don't hide operational facts — this week's market days, places and menu are on the homepage, fed live from the kitchen app.
5. Playful where people browse, calm where people book.
6. One Red Lotus family: recognizably related to Red Lotus Streetfood, but Site 1 is the event and booking side.

## Accessibility & Inclusion

No product-specific accessibility requirement has been established yet; standard web accessibility practice applies by default.
