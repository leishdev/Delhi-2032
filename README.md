# Delhi 2032

A speculative Olympic and Paralympic product ecosystem: fan app, athlete app, Apple Watch, coach iPad and website. Design by Leishemba Kanglei; built as a clickable prototype for a UX portfolio.

**Speculative concept, not affiliated with the IOC.** No Olympic rings or Paralympic Agitos are used, only the Delhi 2032 emblem. Athlete names are fictional; `delhi2032.example` is a placeholder domain.

- **Live prototype:** https://delhi-2032.vercel.app
- **All prototypes (hub):** https://delhi-2032.vercel.app/prototype
- **Figma (source of truth):** https://www.figma.com/design/NMLq8TqJ4aQJpcBgJb7tqm

## What is in it

| Product | Start at | Screens |
|---|---|---|
| Website | `/` | Home, event and tickets (every event), checkout to confirmation; plus Schedule, Tickets, Paralympics, Accessibility, Privacy |
| Fan app (iPhone) | `/app/welcome` | Welcome, Home, Schedule, Event, Live results, Tickets, Map, Me |
| Athlete app (iPhone) | `/athlete` | Today, Competition, Travel, Village, Me |
| Apple Watch | `/watch` | 6 screens side by side |
| Coach (iPad) | `/coach` | Squad, athlete live view; plus Schedule, Entries, Messages |

Phone and iPad screens sit in device frames on a desktop and go full-screen on a real phone. The site can be added to a home screen (PWA manifest and icons).

Things that work: seat category and quantity with a live total; a checkout form with validation; an order saved and shown as a confirmation; ticket and schedule filters driven by the URL; saving events and settings; adding an event to a calendar (`.ics`); athlete check-in with undo; coach messages and debrief notes. Everything is saved in the browser (localStorage). **No payment is taken and no card details are collected.**

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` then `npm start` runs the production build.

## How it is built

- Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript, Tailwind CSS v4. No UI kit and no icon library: icons and sport pictograms are the Figma SVGs (`components/icons.tsx`, `components/pictograms.tsx`).
- Mock data in `/data` (events, results, athlete, coach, website prices). No backend.
- State is React plus localStorage (`lib/settings.ts`, `usePersisted`).
- Fonts: SF Pro on Apple devices, Inter everywhere else (SF Pro is not self-hosted).
- Design system (`app/globals.css`, `components/ui.tsx`): solid colours only (grey canvas #F2F2F5, white cards, ink #1D1D1F, saffron #F9AF1C for the main action, red only for live, green only for success); one type family with Apple sizes and zero letter-spacing; big white cards with no borders or divider lines; 56px rounded-rectangle buttons; a docked tab bar. Sport colours appear only on pictogram tiles.
- Deliberately avoided: tags and pills, italics, serif display type, negative tracking, borders and dividers, tints and opacity shades, eyebrows, numbered sections, breadcrumbs, all-caps labels, monospace, gradients and periods in titles.
- Navigation floats: the phone tab bars, the coach sidebar and the website header are solid cards with a highlight that slides to the current item.
- Motion (`components/motion.tsx`, `app/globals.css`): React view transitions slide screens forward and back (clipped to the device screen), crossfade between tabs, and morph an event photo from a list into the event page. Inside screens: staggered entrances, count-up numbers, growing bars, self-drawing ticks, a pulsing live dot, and scroll-driven reveals and ticket scaling. Only transform and opacity animate, on one ease-out curve and one gentle spring, and everything switches off under `prefers-reduced-motion`. Screens are sized to fit without scrolling unless the content is genuinely long.

| Folder | Holds |
|---|---|
| `app/(site)` | Website pages |
| `app/app`, `app/athlete`, `app/watch`, `app/coach` | The four device prototypes |
| `app/prototype` | Hub linking every screen, with photo credits |
| `components` | Device frames, shared UI, per-product pieces (`fan`, `coach`, `site`) |
| `data`, `lib` | Mock data and small helpers |

## Quality

Aimed at WCAG 2.2 AA: 2px #1A1712 focus ring, 44px touch targets, a skip link, labelled controls, text contrast of at least 4.5:1, and a branded 404 page.

Lighthouse (mobile, live site, December 2026) on 11 pages across all five products: Performance 94–100 (varies a few points run to run), Accessibility 100, Best Practices 100, SEO 100. Checkout is deliberately marked noindex, so its SEO score is lower.

## Deploy

Hosted on Vercel at the default `*.vercel.app` domain:

```
vercel deploy --prod
```

## Photos

Free photos from [Unsplash](https://unsplash.com), used under the [Unsplash licence](https://unsplash.com/license). Masters are 3840px in `public/photos`; `next/image` serves each device a resized AVIF or WebP.

| File | Photo | Photographer |
|---|---|---|
| `athletics-blocks.jpg` | [Sprinter in the starting blocks](https://unsplash.com/photos/9HI8UJMSdZA) | Braden Collum |
| `athletics-track.jpg` | [Curving red running track](https://unsplash.com/photos/X--fADxhNIs) | Yanhao Fang |
| `athletics-runner.jpg` | [Runner on a red track](https://unsplash.com/photos/2nUwx5QSJ84) | Zhivko Minkov |
| `athletics-aerial.jpg` | [Runners from above](https://unsplash.com/photos/atSaEOeE8Nk) | Steven Lelham |
| `swimming.jpg` | [Swimmer from above](https://unsplash.com/photos/C-pj1Qtne1g) | João Marcelo Martins |
| `badminton.jpg` | [Shuttlecock over a court](https://unsplash.com/photos/VePgmkq3hHI) | Stephan Rothe |
| `hockey.jpg` | [Hockey sticks and ball](https://unsplash.com/photos/vOI7ePr8Ttc) | Lea Panaino |
| `wrestling.jpg` | [Wrestlers on the mat](https://unsplash.com/photos/TxxSLvOvfCk) | Chris Chow |
| `stadium-night.jpg` | [Floodlit stadium](https://unsplash.com/photos/uplPFLDsn84) | Zoshua Colah |
| `seats.jpg` | [Stadium seats](https://unsplash.com/photos/9lzWg5OUgAk) | Taka Zono |
| `india-gate.jpg` | [India Gate at dusk](https://unsplash.com/photos/XjKaPInYVCM) | Shalender Kumar |
| `metro.jpg` | [Delhi Metro platform](https://unsplash.com/photos/HW0bsU2SnmE) | Shivansh Singh |
| `bus.jpg` | [City bus](https://unsplash.com/photos/J3rmsz9VvGM) | LEDC |
| `village.jpg` | [Residential blocks and garden](https://unsplash.com/photos/KxQJt7aWjOk) | Jordan Heinz |
| `physio.jpg` | [Physio session](https://unsplash.com/photos/inoZpsBQRqk) | Sincerely Media |
| `dining.jpg` | [Indian thali](https://unsplash.com/photos/gep3f7NQzZY) | Zoshua Colah |
