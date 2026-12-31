# DeepHour — Web Showcase

The product showcase website for **DeepHour**, a local-first Android app for planning tasks, protecting focus, and reflecting on the work you finish.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, and Framer Motion.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configure links

Copy `.env.example` to `.env.local` and fill in any values you have:

```bash
cp .env.example .env.local
```

| Variable | Purpose | When empty |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Site origin used for metadata and Open Graph URLs. | Falls back to `http://localhost:3000`. |
| `NEXT_PUBLIC_GITHUB_URL` | Public DeepHour repository URL. | Header and footer “GitHub” links use the public GitHub profile. |
| `NEXT_PUBLIC_APP_DOWNLOAD_URL` | Override for the Android download URL. | Falls back to the v1.0.0 GitHub release page. |

`NEXT_PUBLIC_*` values are inlined into the client bundle. Restart the dev server or rebuild after changing them. Do not commit `.env.local`.

Link behavior in the site:

- `Learn More` scrolls to the features section (`#features`).
- `Get DeepHour` opens the configured download link, or the v1.0.0 GitHub release page by default.
- `GitHub` opens `NEXT_PUBLIC_GITHUB_URL` when configured; otherwise it opens the public GitHub profile.
- `Privacy` opens the public privacy policy.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Turbopack dev server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run `tsc --noEmit`. |

## Sections

The page is a standalone editorial brand site with original SVG artwork:

1. Sticky navigation: logo, section links, GitHub, the Get DeepHour button, and a full-screen mobile menu
2. Hero: “Make time for what matters.” with an animated orbital dial that reacts to the cursor
3. Full-width typography marquee: Focus, Clarity, Intention, Balance, Simplicity
4. Manifesto: “Less noise. More meaning.” with scroll-driven word reveals and contour artwork
5. Features: Organization, Focus, Progress, and Intentional living, each with its own abstract artwork and layout
6. Forest-green section: “The world is loud. Your mind doesn’t have to be.”
7. How it works: three principles on a scroll-drawn timeline
8. FAQ: compact two-column accordion
9. Closing call to action: “Your time. Your attention. Your life.” with the Get DeepHour button
10. Footer: navigation, GitHub, privacy policy, credits, and a large DeepHour wordmark
11. Accessible Get DeepHour coming-soon dialog

Section anchors: `#top`, `#manifesto`, `#features`, `#quiet`, `#approach`, and `#faq`.

## Real screens, previews, and facts

- **No app mockups:** the page does not show the DeepHour app interface. All visuals are original SVG artwork. `public/screens/` stays in the project but is not rendered on the page.
- **No invented links or metrics:** external links are limited to configured URLs and verified public profiles. The page shows no testimonials, statistics, or user counts.

## Project structure

```text
src/
  app/
    globals.css          Design tokens, base styles, buttons and labels
    layout.tsx           Fonts (Inter, DM Serif Display), metadata, viewport
    page.tsx             Home route
    opengraph-image.tsx  Generated social share image
  components/
    landing/             Header, hero, features, FAQ, CTA, footer, dialog, shared pieces
  lib/
    content.ts           Older copy used by the previous layout
    site-config.ts       Environment-backed links and app version
    cn.ts                Class name helper
public/
  brand/                 DeepHour mark and app icon
  screens/               Genuine Android app captures (720 × 1600)
```

Local capture and verification files live in `artifacts/`, which is ignored by Git.

## Notes

- The Open Graph image is generated on request via `next/og`.
- Animations respect `prefers-reduced-motion`.
- When deploying, set the environment variables in the hosting provider before building so the public URLs are baked into the static output.
