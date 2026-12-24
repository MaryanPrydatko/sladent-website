# Sladent

Website for [Sladent](https://sladent.com/), my family's dental clinic in Ternopil, Ukraine. I built it and keep it running.

**[sladent.com](https://sladent.com/)** · [English version](https://sladent.com/en/) · [Games and cartoons for kids](https://sladent.com/kids/)

![Sladent home page](docs/screenshot.jpg)

## What it is

Seven pages in Ukrainian and English: home, services, doctors, about, reviews, contact, and a 404. Every "book" button leads to the booking form on the contact page, which a small Cloudflare Worker sends to the clinic by email. The phone number is one tap away everywhere, and phones get a call and book bar at the bottom.

The content sticks to what the clinic can stand behind: the clinic's own team photos, real cases from its Instagram, and real Google reviews (4.8 from 94). Claims nobody could source were removed.

`kids/` is a separate app for the waiting room and the chair TV: games, six short cartoons and a sticker album. It has its own styles and links back to the main site.

## How it's built

Astro and Tailwind, built to static pages in `dist/`, served by Cloudflare Workers.

- `src/components/pages/` holds one component per page; the Ukrainian and English routes in `src/pages/` both use them. Shared text, hours, doctors and reviews are in `src/lib/site.ts`, the treatments in `src/lib/services.ts`.
- `src/scripts/site.ts` does the small live parts: the mobile menu, the "open now" status in Kyiv time, the before/after slider, video loops and the booking form. The pages still read fine without it.
- `worker/index.js` answers `POST /api/booking` and emails the request through Cloudflare Email Service. Everything else is served straight from `dist/`. The recipients are the `BOOKING_TO` secret, not in the repo.
- The booking form uses Cloudflare Turnstile. The public sitekey defaults to the managed widget for sladent.com and can be overridden with `PUBLIC_TURNSTILE_SITEKEY` at build time. The Worker checks each token with Siteverify before sending email. `TURNSTILE_SECRET` is a Worker secret. `TURNSTILE_HOSTNAMES` is set in `wrangler.jsonc` to `sladent.com,www.sladent.com`.

## Search

Most patients find a clinic through search, so the site does the local SEO work:

- Schema.org `Dentist` data with address, opening hours, coordinates, rating, treatments and doctors, plus an FAQ block on the contact page
- `hreflang` between the Ukrainian and English pages, with `x-default`
- `sitemap.xml` and `robots.txt`
- `llms.txt` and `llms-full.txt` for AI assistants, built from the same data as the pages

[SEO.md](SEO.md) is the plan for everything outside the code, starting with the Google Business Profile.

## Running it

`npm install`, then `npm run dev` for the site, or `npm run build` and `npx wrangler dev` to try the booking form locally (emails are written to a local file, not sent). Copy `.dev.vars.example` to `.dev.vars` and fill in `TURNSTILE_SECRET` plus local `TURNSTILE_HOSTNAMES` (`localhost,127.0.0.1`) before trying the form with Wrangler. `npm test` checks the Worker verification logic. `npm run deploy` builds and deploys to Cloudflare.
