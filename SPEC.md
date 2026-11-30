# Data Analyst Portfolio Website

**Specification status:** Draft 0.1
**Owner:** Dr Myo Win Aung
**Source material:** `cv&certificates/DrMyoWinAung_Resume.pdf` and the nine certificate PDFs in the same folder
**Current project stage:** First public release implemented as a static React single-page application

This specification records the agreed scope for the portfolio site. All displayed biographical facts come from the CV and certificates. The site is informational: it does not accept submissions or store visitor data.

## 1. Product goal

Present Dr Myo Win Aung's data analysis, monitoring and evaluation, and public-health programme experience in a clear, credible and visually polished website. Visitors should be able to understand the professional story at a glance, review detailed work history, verify training through original certificates, and contact the owner.

## 2. Audience and use cases

- Employers and programme managers reviewing candidates for data analyst or M&E roles.
- Partners and colleagues looking for contact details or a quick overview of experience.
- Visitors who want to inspect or verify certificates.

Primary use cases: scan the landing page, explore selected work and experience, browse/filter certificates and open the original PDF, download the CV, and contact the owner.

## 3. Content rules

- CV facts are transcribed, not invented. "Selected work" cards are derived from responsibilities and achievements already listed in the CV; no fabricated metrics or outcomes.
- Certificates show the issuer logo or logos, issuer, completion date, credential identifier where printed, and a verification URL where available. The original PDF remains the source of truth.
- Contact details shown publicly: email, phone and city-level location. The street address and referee contact details from the CV are deliberately excluded.
- Certificate PDFs are copied to `public/certificates/` for web delivery. The original files in `cv&certificates/` are left untouched.
- The downloadable CV is copied to `public/cv/DrMyoWinAung_Resume.pdf`.
- The profile photo is copied to `public/profile/DrMyoWinAung.jpg` and shown in the header and hero.
- Issuer logos identify certificates and employers. Where a suitably licensed brand asset exists it is stored locally in `public/logos/`; otherwise a neutral letter mark is used. Logos do not imply endorsement or partnership.
- Content is centralised in `src/data/portfolio.js` so it can be edited without touching presentation code.

## 4. Information architecture

Single page with anchored sections:

1. Hero — photo, identity, role, tagline, primary calls to action, headline statistics, illustrative dashboard graphic labelled as a concept.
2. About — professional summary, focus areas, tools, languages and location.
3. Selected work — four CV-derived case-study cards.
4. Experience — five chronological roles with responsibility highlights.
5. Capabilities — skill groups and education timeline.
6. Certificates — provider filter, card grid and PDF viewer modal.
7. WorldQuant Lab — the eight Applied Data Science Lab projects, grouped by unit, with a link to the certificate and the official curriculum.
8. Contact — email, phone, location, email action and copy-to-clipboard action.

A fixed header provides section navigation, a light/dark theme switch, the active-section highlight, and a mobile menu on small screens. A footer provides a back-to-top link.

## 5. Interactions and behaviours

- Navigation links scroll to sections with a sticky-header offset.
- The certificate filter narrows cards by provider: All, IBM, Google, DataCamp, WorldQuant.
- Selecting a certificate opens a modal with the original PDF, credential metadata, verification link (where available) and an "open in new tab" fallback. Escape or backdrop click closes the modal; background scrolling is locked while it is open.
- "Copy email" uses the Clipboard API and falls back to a mailto link.
- "Download CV" links to the local PDF.
- The theme switch toggles a `theme-light` class on the root element. The choice is saved in `localStorage`; with no saved choice, the system colour preference is used. An inline script applies the saved theme before React mounts to avoid a flash.
- Section content fades in on scroll; reduced-motion preferences disable animation.

## 6. Technical decisions

- React 19 with plain JavaScript and Vite 7 for a fast, dependency-light static build.
- Tailwind CSS v4 via `@tailwindcss/vite`, with the design tokens declared in `src/index.css`. Light theme overrides the same tokens (including `--color-white`) so a single set of utilities works in both themes.
- WorldQuant project titles and scope follow the published WQU curriculum and Credly badge criteria; the site does not publish course notebooks or claim unverified personal results.
- No backend, database or API: all content is static and can be hosted on any static host.
- Google Fonts (Manrope and IBM Plex Mono) with system-font fallbacks if unavailable.
- PDFs are served as static assets by the web server; the app does not parse their contents at runtime.

## 7. Non-functional requirements

- Responsive from 320px mobile widths upward.
- Semantic landmarks, labelled controls, keyboard-accessible dialog and visible focus states.
- Respect `prefers-reduced-motion`; avoid layout shift from fonts by using fallbacks.
- Secrets and private data are not included. Only the contact details listed in section 3 are published.
- Content changes require editing one data file and, for new documents, copying files into `public/`.

## 8. Out of scope for the first release

- Contact form, analytics, newsletter or any server-side processing.
- Blog, case-study detail pages or client-side routing.
- Multilingual content or user accounts.
- Automatic CV parsing, PDF generation or certificate verification checks.

## 9. Pending decisions and future work

- Replace the illustrative dashboard graphic with screenshots of real dashboards if the owner can share them.
- Add project links or written case studies if standalone project details become available.
- Add a hosted domain and HTTPS configuration when a deployment target is chosen.
- Recheck the WorldQuant certificate metadata if a credential identifier or Credly badge URL becomes available.
- Add links to public notebooks or repositories for the WQU projects if the owner has shareable work that complies with WQU's policies.
