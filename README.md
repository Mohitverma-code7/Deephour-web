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
| `NEXT_PUBLIC_APP_DOWNLOAD_URL` | Android download URL. | “Get the App” opens the coming-soon dialog. |

`NEXT_PUBLIC_*` values are inlined into the client bundle. Restart the dev server or rebuild after changing them. Do not commit `.env.local`.

Link behavior in the site:

- `Learn More` scrolls to the features section (`#features`).
- `Get the App` opens the download link when configured; otherwise it opens the coming-soon dialog.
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

The page is one short editorial layout:

1. Sticky navigation: logo, Home, Features, GitHub, and the Get the App button
2. Two-column hero: a compact weekly focus chart (sample data) on the left, serif headline and calls to action on the right
3. Three feature columns with thin dividers
4. FAQ: questions in bold with answers below, separated by thin rules
5. Closing call to action: “Make time for what matters.” with the Get DeepHour button
6. Footer: logo, copyright, GitHub, Privacy, and Get the App
7. Accessible Get the App coming-soon dialog

Section anchors: `#top`, `#features`, and `#faq`.

## Real screens, previews, and facts

- **Sample hero chart:** the hero shows a weekly focus chart built from illustrative sample data. It is not real user data. `public/screens/home.png` stays in the project as the genuine DeepHour v1.0.0 Android capture but is not rendered on the page.
- **Genuine app capture:** the screenshot in `public/screens/home.png` was captured from DeepHour v1.0.0 on an Android emulator.
- **No invented links or metrics:** external links are limited to configured URLs and verified public profiles.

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
