# Publishing the portfolio

The site is fully static: `npm run build` produces a `dist/` folder that can be hosted anywhere. No server, database or environment variables are required for normal hosting.

## 1. Prepare the build

```bash
npm install
npm run build
npm run preview   # optional: check the production build locally
```

`dist/` contains `index.html`, compiled assets, the CV, certificates and your photo. Do not upload `node_modules/` or the project source to a static host — upload the contents of `dist/`.

## 2. Put the project on GitHub

```bash
git init
git add .
git commit -m "Portfolio site"
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `dist`, `.DS_Store` and local env files.

## 3. Choose a host

### This repository's GitHub Pages deployment

This project deploys to GitHub Pages with the `deploy` script. It builds with `VITE_BASE=/my-portfolio/` and pushes the generated `dist/` to the `gh-pages` branch. Source code stays on `main`:

```bash
npm run deploy
```

After changing content, run `npm run deploy` again (and `git push` if you also changed source files). If you rename the repository, update `VITE_BASE` in the `deploy` script in `package.json`.

The live URL is `https://mwa-23.github.io/my-portfolio/`.

### Netlify (recommended, simplest alternative)

1. Sign in at [netlify.com](https://www.netlify.com/) → **Add new site** → **Import an existing project** → GitHub.
2. Select the repository. Netlify usually detects Vite automatically; otherwise set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Click **Deploy site**. You get a URL like `https://your-site.netlify.app`.
4. For your own domain: **Domain settings** → **Add custom domain**, then point the domain's DNS at Netlify (CNAME for `www`, A record for the root). HTTPS is issued automatically.

### Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
3. Deploy, then add a custom domain under **Settings → Domains** if needed.

From the terminal you can also run `npx vercel --prod`.

### GitHub Pages on another repository

If the repository is named `<username>.github.io`, the site is served from the domain root and no base path is needed:

```bash
npm run build
```

For a project repository such as `portfolio_mwa`, the site is served from a subpath. Set the base path when building:

```bash
VITE_BASE=/portfolio_mwa/ npm run build
```

`vite.config.js` reads `VITE_BASE`, so all asset URLs are prefixed correctly.

To publish `dist/` to the `gh-pages` branch:

```bash
npm install -D gh-pages
```

Add this script to `package.json`:

```json
"deploy": "VITE_BASE=/portfolio_mwa/ npm run build && gh-pages -d dist"
```

Then run `npm run deploy` and set **Repository → Settings → Pages → Build and deployment → Source** to the `gh-pages` branch. If you use a custom domain that serves the repository at the root, `VITE_BASE=/` is correct instead.

### Other static hosts

Cloudflare Pages, Firebase Hosting, nginx, cPanel or any file host works. Set the build command to `npm run build` and the publish directory to `dist` where the host supports builds; otherwise upload the contents of `dist/` directly. For a subpath deployment, build with `VITE_BASE=/your-path/`.

## 4. After deployment, check

- All navigation links scroll to the right sections.
- Certificate cards open the PDFs and the "Open in new tab" links work.
- The CV download works.
- The theme switch changes palette and remembers the choice after refresh.
- The mobile menu works on a narrow screen.
- HTTPS is active and the custom domain resolves.

## 5. Making updates later

Edit `src/data/portfolio.js` for text, projects or certificates. Replace `public/profile/DrMyoWinAung.jpg` to change the photo, and `public/cv/DrMyoWinAung_Resume.pdf` to change the downloadable CV. Rebuild (`npm run build`) and redeploy — Git-based hosts redeploy automatically when you push.
