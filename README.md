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
| `NEXT_PUBLIC_GITHUB_URL` | Public DeepHour repository URL. | Header “GitHub” scrolls to `#github`; source buttons show a disabled “Source coming soon” state. |
| `NEXT_PUBLIC_APP_DOWNLOAD_URL` | Android download URL. | “Get the App” opens the coming-soon dialog. |

`NEXT_PUBLIC_*` values are inlined into the client bundle. Restart the dev server or rebuild after changing them. Do not commit `.env.local`.

Link behavior in the site:

- `Explore DeepHour` scrolls to the app showcase (`#showcase`).
- `Get the App` opens the download link when configured; otherwise it opens the coming-soon dialog.
- Source links open `NEXT_PUBLIC_GITHUB_URL` when configured; otherwise they remain disabled and honest about it.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Turbopack dev server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run `tsc --noEmit`. |

## Sections

1. Sticky navigation with mobile menu
2. Hero with floating product widgets and a real app screen
3. Product philosophy and principles
4. Seven feature cards with bespoke interface previews
5. App showcase with four tabbed, genuine app screens
6. Focus loop with an interactive browser timer preview
7. Technology stack with versions taken from the app manifest
8. Source and transparency section
9. Final call to action and footer
10. Accessible “Get the App” coming-soon dialog

## Real screens, previews, and facts

- **Genuine app captures:** `public/screens/home.png`, `focus.png`, `schedule.png`, and `insights.png` are captured from DeepHour v1.0.0 on an Android emulator.
- **Coded previews:** the floating hero widgets, feature-card interfaces, and the interactive Focus Experience timer are illustrations built in HTML/CSS/React, not app screenshots. The feature cards and the Focus Experience timer are labeled as previews in the interface. The floating hero widgets are decorative and hidden from assistive technology.
- **Verified stack:** the versions shown in the Technology section come from the DeepHour mobile app’s `package.json` (`expo ~57.0.28`, `react-native 0.86.3`, `react 19.2.3`, and related packages).
- **No invented links or metrics:** external links are limited to configured URLs and verified public profiles. The repository is private at the time of writing, so source CTAs show a coming-soon state until `NEXT_PUBLIC_GITHUB_URL` is set.

## Project structure

```text
src/
  app/
    globals.css          Design tokens, utilities, motion, base styles
    layout.tsx           Fonts, metadata, viewport
    page.tsx             Home route
    opengraph-image.tsx  Generated social share image
  components/
    landing/             Page sections, widgets, dialog, shared pieces
  lib/
    content.ts           Copy and structured content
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
