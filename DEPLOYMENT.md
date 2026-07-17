# Deployment Instructions

This is a static site after `npm run build` (output in `dist/`), so it can be deployed
almost anywhere. Two easy, free options below.

## Option 1: Vercel (recommended, matches the design inspiration)

1. Push this project to a GitHub repository.
2. Go to https://vercel.com and sign in with GitHub.
3. Click **Add New → Project**, select the repository.
4. Vercel auto-detects Vite. Confirm these settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. You'll get a live URL (e.g. `milana-portfolio.vercel.app`) within a
   minute. Every future push to `main` redeploys automatically.
6. Optional: add a custom domain under **Project → Settings → Domains**.

## Option 2: Netlify

1. Push this project to GitHub.
2. Go to https://app.netlify.com → **Add new site → Import an existing project**.
3. Select the repo. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Click **Deploy site**.

## Option 3: GitHub Pages

1. Install the helper package: `npm install --save-dev gh-pages`
2. Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`
3. In `vite.config.js`, set `base: "/your-repo-name/"`.
4. Run `npm run build && npm run deploy`.
5. Enable GitHub Pages in the repo settings, pointing to the `gh-pages` branch.

## Before deploying, double-check

- [ ] `public/resume.pdf` exists and is your real, up-to-date resume.
- [ ] LinkedIn and email links in `src/components/Contact.jsx` are correct.
- [ ] Project screenshots and certificate image are added (see `src/assets/README.md`).
- [ ] Run `npm run build` locally once and confirm it completes with no errors.
