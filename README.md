# Dr Myo Win Aung — Data Analyst Portfolio

A responsive, single-page portfolio built with React 19, Vite 7, Tailwind CSS v4 and plain JavaScript. Content comes from the CV and certificates in [`cv&certificates/`](cv&certificates/); product scope is recorded in [SPEC.md](SPEC.md).

## Quick start

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

The deployable output is in `dist/`. It is fully static — upload it to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, nginx, etc.). No environment variables or backend services are required.

## Project structure

```
.
├── cv&certificates/            # Original CV and certificate PDFs (source material)
├── public/
│   ├── certificates/           # Copies of certificate PDFs served to visitors
│   ├── cv/                     # Copy of the CV available for download
│   ├── profile/                # Profile photo used in the header and hero
│   └── favicon.svg
├── src/
│   ├── components/             # Header, Hero, sections, theme switch, modal, icons
│   ├── data/portfolio.js       # Profile, experience, certificates and WQU projects
│   ├── App.jsx                 # Page composition and active-section tracking
│   ├── index.css               # Tailwind import, theme tokens and base styles
│   └── main.jsx                # React entry point
├── index.html
├── vite.config.js
├── SPEC.md
├── README.md
└── DEPLOY.md
```

## Publishing

This repository is published at `https://mwa-23.github.io/my-portfolio/`. After making changes, push source to `main` and run `npm run deploy` to refresh the GitHub Pages site. See [DEPLOY.md](DEPLOY.md) for other hosting options.

## Updating content

Edit [`src/data/portfolio.js`](src/data/portfolio.js). It holds the profile, headline statistics, selected work, experience, skills, education and certificate records. No component edits are needed for text changes.

To add or replace a certificate:

1. Copy the PDF into `public/certificates/`.
2. Add an entry to the `certificates` array in `src/data/portfolio.js` with `file` set to the exact PDF filename (including spaces and punctuation). The `certificateUrl` helper encodes the filename for the browser.
3. Update `certificateProviders` if the new issuer needs its own filter option.

Keep the original documents in `cv&certificates/` as the source of truth. To refresh the downloadable CV, copy the updated PDF over `public/cv/DrMyoWinAung_Resume.pdf`. To change the photo, copy the new image over `public/profile/DrMyoWinAung.jpg` (or update `profile.photo` in the data file if the filename differs). Asset URLs use `import.meta.env.BASE_URL`, so they work both at the domain root and on a GitHub Pages subpath.

The eight WorldQuant University projects are stored in `wquProjects` in the same data file. Their titles and scope follow the [official curriculum](https://www.wqu.edu/data-science-lab) and the WQU Credly badge criteria. Edit or extend that array to change the WQU Lab section; course notebooks are not included.

## Design notes

- Dark navy palette with teal accents and a faint grid to echo a data/analytics theme. A theme switch in the header toggles a light palette; the choice is saved in `localStorage` and falls back to the system preference.
- The hero dashboard is explicitly labelled "Dashboard concept" and is decorative, not a claim about a real deliverable.
- Certificate cards open the original PDF in an accessible modal with a new-tab fallback and, where printed on the certificate, a verification link.
- Animations are disabled for users who prefer reduced motion.

## Checks

```bash
npm run build
```

A successful build confirms that dependencies, Tailwind and all imports resolve correctly.
