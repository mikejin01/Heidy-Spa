# Heidy Spa 养生堂 — content brief

What on the site is confirmed, where it came from, and what's still open.
All facts live in `src/lib/business.js`; all sentences in `src/lib/copy.js`.
Sources checked 2026-12-03.

## Confirmed

| Item | Value | Source |
| --- | --- | --- |
| Name | Site: "Heidy Spa" wordmark with 养生堂 beside it (user's choice). GBP writes "Heidy &养生堂 Spa" | User; Google Business Profile https://maps.app.goo.gl/7ky9zc3MbygERrDs7 |
| Address | 35-26 Union St, Basement, Flushing, NY 11354 | User |
| Phone / text / WhatsApp | (929) 888-3116 | User |
| Email | — (left off the site) | Not listed anywhere; user, 2026-12-03 |
| Hours | Every day 10 AM – 1:30 AM | User (from GBP) |
| Category | Massage therapist | Google Business Profile |
| Coordinates | 40.7646588, -73.8282839 | GBP URL (`!3d…!4d…`) |
| Description | "We only accept massage without erotic services. Our Awesome Spa provide customers with their unique methods of deep, hard massage to relive customers's pain, stress and freaks." | GBP "From the business" (via user) |
| House rules | "No sexual activities are allowed 色情免谈"; "Please keep underwear on! 请保留内裤" | Printed menu (GBP owner photo) |
| Attributes | Appointment required; accepts credit and debit cards; onsite services; no wheelchair-accessible entrance (basement) | GBP About |
| Owner | Heidy Chen | GBP owner promo photo (Jul 2022) |
| Booking | Phone calls (reviews: "We called and Heidy took our call"); GBP says "Appointment required", but reviews also describe walk-ins | GBP About; reviews |
| Rating | 4.7 from 751 reviews, 2026-12-03 | Google Business Profile |
| Reviews | Which reviews are featured, quoted verbatim ("…" marks a trim), first name + initial | Google Business Profile |
| Services | Printed menu on the wall: Body work 30 min $25 / 60 min $40 / 90 min $60; Foot rub 60 min $20; Scraping (刮痧, gua sha) $20; Cupping (拔罐) $20; Essential oils (精油) $20. "1 hour can not be less than a $15 tip." Handwritten note beside it: "Lymphatic is sixty" ($60, also in Anna's review: $60/1 hr). Handwritten after-11 PM rates, tips included: body 60 min $65, 90 min $100, 30 min $45; foot rub 60 min $50, 30 min $35 | GBP owner photos (printed menu, Jun 2025; handwritten sign) |
| Out-calls | No (`BOOKING.outcalls: false`). GBP About lists "Onsite services" and "Outdoor services"; nothing else mentions travelling | User, 2026-12-03 |
| Social | None linked on GBP; no website. Xiaohongshu (小红书) ID 1563148894 on an owner promo photo | GBP owner photo (Jul 2022) |
| Logo | Drawn mark (four stacked stones, after the storefront sign) in `static/assets/brand/logo-mark.svg`; nothing in `docs/brand/` yet. No logo file: the GBP avatar is a letter "H". Signage: "Heidy & 養生堂 Spa" in white script on a red banner (printed menu); storefront lightbox with a bold outlined "Heidy" script, grey stones and purple orchids | GBP owner photos |
| Photos | `about.jpg` was supplied by the user (license unconfirmed); the rest is Pexels stock — see `static/assets/images/README.md` | User; Pexels |

## Open — ask the business

| Item | Notes |
| --- | --- |
| Prices and session lengths | The site uses the printed wall menu (Jun 2025 photo). Confirm it's current, the 60-min length for lymphatic massage (from a review), and the after-11 PM rates. |
| Logo | Ask for a vector logo, or confirm the drawn stones mark. |
| About photo license | `about.jpg` (smiling client, shoulder massage) was supplied without a source; it looks like commercial stock. License it, or swap in a free-license or owner photo, before launch. |
| WhatsApp and texts | Do they take WhatsApp or texts on (929) 888-3116? The site only offers calls (`PHONE.whatsapp = ''`). |
| Social | Any Instagram, Facebook or TikTok? Their Xiaohongshu ID could be linked once we have the profile URL. |
| Foot rub description | "After a warm soak" comes from reviews (Epsom salt soak); confirm. |
| Booking delivery | Demo only: the form ends at the submit button and sends nothing (user, 2026-12-03). Before launch: how should requests reach them (WhatsApp, text, email form service, or a scheduler)? Confirm the slot rules in `BOOKING`. |
| Payment | GBP says credit and debit cards are accepted; several reviews say tips are cash or Zelle only, and one mentions an on-site ATM fee. |
| Walk-ins | GBP says "Appointment required", but many reviews describe walking in and being seated right away. |
| Booking hours | Booking slots run 10 AM – 11:30 PM: the form never offers a start after midnight, though they're open until 1:30 AM. Fine for a demo; revisit if late bookings matter. |
| Hours | One review from 2 years ago says they were open until 4 AM; GBP says 1:30 AM. The site uses GBP. |
| Hot stones | Several reviews mention hot stones with foot and body massages; not on the printed menu. |
| VIP offer | 2022 promo photo: "VIP买十送一" (buy ten, get one free). Still offered? |
| Name | GBP writes "Heidy &养生堂 Spa" (simplified 养); the printed menu writes "Heidy & 養生堂 Spa" (traditional 養). |

## Review selection

Read 150 GBP reviews (Most relevant) on 2026-12-03: 122 five-star, 3 four-star, 4 three-star, 7 two-star, 14 one-star. The low ratings are almost all about the mandatory minimum tip; a few mention cleanliness or a rude manager.

Featured (in this order): Francis D. (first visit, best foot massage), Jason C. (short: strong pressure, TV), Som B. (clean, comfortable space), Trifon G. (owner checks in), Arkei A. (Ken, tension), Warton D. (Can fixed a tennis shoulder), Jessica D. (regular, desk job and ballet), Lindsay R. (first time, a singer's tired feet). Trims: Francis D. (middle), Trifon G. (a line comparing other Flushing places and a years-in-business claim), Jessica D. (a line about her sister), Lindsay R. (a price comparison).

Other candidates: Jason C. (strong pressure, TV), Arkei A. (Ken, tension), Trifon G. (owner checks in), Som B. (clean, comfortable), Warton D. (Can, tennis shoulder), Harold D. (Epsom salt soak), Ben C. (warm soak, hot stone), Jessica D. (desk job, ballet), Christian P. (Mimi or Ken, open until 1:30am), Francis D. (water and snacks), Dilara P. (mom and I), Javier C. (falls asleep).

Left out: reviews about tipping disputes, complaints, Annie C. (lists facials, body scrubs and aromatherapy, none of which are on the menu), and Anna (no last initial).

## Voice

GBP description: "deep, hard massage to relive customers's pain, stress", "unique methods", "Awesome Spa". Reviews: strong pressure, great prices, hidden gem, friendly, open late. Site voice: plain, warm and direct; deep, strong massage that works out pain and stress, at fair prices, open late.

## Before launch

- Resolve everything under **Open**.
- Remove `<meta name="robots" content="noindex, nofollow">` from `src/app.html`.
