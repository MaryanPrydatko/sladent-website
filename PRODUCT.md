# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, Tailwind v4, fonts from fontsource, inline Lucide icons, hand-written components. The same stack and level of craft as drebbellabs.com (Maryan, 4 Dec 2026). Hosted on Cloudflare Workers (moved from Netlify, Dec 2026).

## Users

All three groups matter equally (Maryan, 4 Dec 2026):

- Ternopil families, parents and older patients deciding whether to trust the clinic, mostly on phones. Success is a call or a booking request.
- New patients comparing Ternopil clinics on services and what they can expect.
- Existing patients who need the phone, hours, address and the kids' games.

## Product Purpose

Sladent is the Prydatko family dental clinic at 8 Zluky Avenue in Ternopil, open since 2008. The site gets people to call or book, and answers the questions they would otherwise call about.

## Positioning

A family practice run by one family of dentists since 2008, where whole families have been patients for years. One reviewer has seen Dr. Yaroslav Prydatko since the 1990s. Root canals under a dental microscope, which the home page gives its own section. Open until 20:00 on weekdays. Children from age three, with the clinic's own games and cartoons (Zubchyk) at /kids/.

## Operating Context

Visitors find the clinic through Google search and Maps, Instagram, or a relative's recommendation. Booking happens by phone (+380 97 935 15 35) or a request form; the administrator calls back. The kids' app is used in the waiting room and on the chair TV.

## Capabilities and Constraints

- Ukrainian is the primary language; English is a full second version.
- Treatments offered: listed on the current services page. Nothing from section 1 of `../CLAIMS-TO-CONFIRM.md` may come back until the clinic confirms it.
- No prices yet (missing, see CLAIMS-TO-CONFIRM.md section 5).
- Booking form is our own (Cloudflare Worker, email); the Elfsight widgets are gone.

## Brand Commitments

- The clinic red (#D81F27) and the heart-and-tooth logo stay (Maryan, 4 Dec 2026). Everything else may change.
- Copy is plain, specific and written as people speak. No AI-style phrasing. Review quotes are real and keep their wording.

## Evidence on Hand

- Team photos: `images/team/`, `images/photos/team-*.jpg`, two team videos in `videos/`.
- Clinical cases from the clinic's Instagram: whitening before and after, a full arch on six implants (X-ray), zirconia crowns, crowns on a model.
- Yaroslav at the dental microscope (`images/photos/microscope.jpg`, a frame from the clinic's Instagram reel).
- A thank-you letter to the clinic from the Caritas charity (`images/photos/caritas-thanks.jpg`), shown with Maksym T.'s review.
- Real Google review excerpts in `src/lib/site.ts` (4.8 from 94, checked 4 Dec 2026).
- No patient counts, success rates, guarantees or device names. Do not invent any. The Caritas thank-you is the one letter on the site.

## Product Principles

- Show the people. The family and the team are the reason to choose this clinic.
- Every claim traces to a photo, a review or a fact the clinic gave.
- The phone number is never more than one tap away.
- Speak to a nervous patient: say what happens, how long it takes, and that you can ask.

## Accessibility & Inclusion

Older patients and parents on phones: large tap targets, readable sizes, full Ukrainian Cyrillic in every font (ґ, є, і, ї), works without JavaScript.
