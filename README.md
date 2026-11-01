# Tehilla Obanor portfolio site (source)

Source for a one page CV and portfolio website, written for recruiters and hiring managers who want a quick view of my projects, experience and skills, with a downloadable PDF CV.

Current portfolio: https://cv.omnitest.dev/

## What it does

The site is a single page built with Next.js and exported as static files, so it can be hosted on any plain web host with no Node.js server. It has a sticky navigation bar, sections for projects, a case study, experience and skills, a back to top button, light scroll animations, and a "Download CV" link to `public/cv.pdf`.

All text lives in `data/profile.ts`. The page components read from that file, so updating the CV content does not need any layout changes.

## Quick start

Needs Node.js 20 or newer.

```bash
git clone https://github.com/TEHILLA-O/cv.git
cd cv
npm ci
npm run dev      # http://localhost:3000
npm run build    # static export into out/
```

## Real output

`npm run build` on 1 November 2026 with Next.js 15.5.12:

```text
Route (app)                                 Size  First Load JS
┌ ○ /                                    39.8 kB         142 kB
├ ○ /_not-found                            999 B         103 kB
└ ○ /icon.svg                                0 B            0 B
+ First Load JS shared by all             102 kB

○  (Static)  prerendered as static content
```

The `out/` folder then contains `index.html`, `404.html`, `_next/`, `cv.pdf` and `icon.svg`.

## What was verified

| Check | Result |
| --- | --- |
| `npm ci` | installs |
| `npm run build` | succeeds and exports `out/` |
| `npx tsc --noEmit` | clean |
| `npm run lint` | not usable yet: there is no ESLint config, so `next lint` stops at an interactive setup prompt |

There is no CI and there are no tests. Lighthouse scores and page load times are not measured yet.

## Structure

```text
app/
  layout.tsx       page metadata and fonts
  page.tsx         the single page and its sections
  globals.css      Tailwind base styles
  icon.svg         favicon
components/
  Nav.tsx          section navigation
  BackToTop.tsx
  SectionFadeIn.tsx  framer-motion scroll animation
data/
  profile.ts       all CV content: summary, projects, case study, experience, skills
public/
  cv.pdf           the downloadable CV
  .htaccess        Apache settings for shared hosting
next.config.ts     static export (output: "export")
```

## Deployment

The static export can be uploaded to any host. Step by step instructions for Hostinger, including the `.htaccess` file and common problems, are in [DEPLOY_HOSTINGER.md](DEPLOY_HOSTINGER.md).

## Limitations and status

- This repository holds an earlier version of the site. The page currently live at https://cv.omnitest.dev/ has a different title and content, so treat this as a snapshot rather than the live source.
- The project outcomes in `data/profile.ts` are written as ranges (for example latency, uptime and AUROC ranges) and are not backed by benchmark files in this repository. They should be checked against the linked project repositories before reuse.
- No ESLint config, no tests and no CI.

## Licence

No licence file is included, so all rights are reserved by default.
