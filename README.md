# Wall Calendar – Interactive React Component

A polished, responsive wall calendar component built with **Next.js 14** and **React 18**, inspired by a physical wall calendar aesthetic.

## Features

- **Wall calendar aesthetic** — dark navy left panel with a monthly hero image (changes per month via Unsplash), Playfair Display serif typography, spiral binding detail, and stacked paper shadow effect
- **Day range selector** — click a start date, hover to preview the highlighted range in real time, click an end date to confirm; distinct visual states for start/end anchors, in-range fill, today indicator, and weekend coloring
- **Per-range notes** — attach a text note to any selected date range; notes are saved and restored when you re-select the same range
- **Monthly notes** — freeform text area in the left panel, saved per month
- **localStorage persistence** — all notes survive page refresh
- **Month-flip animation** — smooth fade + translate when navigating months
- **Fully responsive** — two-column layout on desktop, single-column stacked on mobile (≤640 px)

## Tech choices

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (Pages router) | Simple, zero-config, easy Vercel deploy |
| Styling | Inline styles + Tailwind utility classes | Precise control for complex calendar states without a heavy CSS file |
| State | React `useState` | No external state lib needed for this scope |
| Persistence | `localStorage` | Client-side only per the assessment brief |
| Fonts | Google Fonts (Playfair Display + DM Sans) | Distinctive pairing; loaded via `<Head>` |
| Images | Unsplash CDN (monthly themed) | No backend needed, graceful fallback SVG if offline |

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel
```

No environment variables required.
