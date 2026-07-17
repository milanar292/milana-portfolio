# Milana Rose Jose — Portfolio

A personal portfolio built with React, Tailwind CSS, and Framer Motion, positioned for
Product Development Engineer applications (built with Innovin Labs in mind).

Design direction: an engineering identity, not a generic template — copper/PCB-trace
accents, a schematic-style hero waveform, and a "circuit trace" timeline for the learning
journey section, on a graphite/paper base with dark and light modes.

Everything on the page is written to be honest: skills are grouped by actual confidence
level, technologies only touched during a team project are separated into an "Exposure"
bucket instead of being listed as skills, and every project section states what was
actually done (contributed to / hackathon prototype / work in progress) rather than
overselling it.

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom design tokens via CSS variables — see `src/index.css`)
- Framer Motion for scroll and hover animations
- No backend — fully static site

## Project structure

```
portfolio/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   └── (place resume.pdf here)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css              # design tokens (dark + light theme variables)
    ├── context/
    │   └── ThemeContext.jsx   # dark/light mode toggle logic
    ├── data/
    │   ├── skills.js
    │   ├── projects.js
    │   ├── certificates.js
    │   └── timeline.js
    ├── assets/
    │   └── README.md          # notes on where to drop real images
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── ProjectCard.jsx
        ├── Certificates.jsx
        ├── Timeline.jsx
        ├── WhyIBuild.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

The static site is output to `dist/`.

## Before you publish — replace these placeholders

1. **Resume** — drop your actual `resume.pdf` into `public/` (the Contact button already
   links to `/resume.pdf`).
2. **Contact links** — update the LinkedIn and email URLs in `src/components/Contact.jsx`.
3. **Screenshots** — replace the dashed placeholder boxes in `src/components/ProjectCard.jsx`
   with real `<img>` tags once you have SolYield screenshots and the Tink-Her Hack
   certificate image (see `src/assets/README.md`).
4. **GitHub repo link** — the SolYield repository link is already wired up
   (`https://github.com/milanar292/solyield_app`); double-check it's still public before
   sharing this with recruiters.

## SEO

Meta title, description, `theme-color`, and Open Graph tags are set in `index.html`.
Update the description if your focus area shifts.

## Accessibility & motion

- Visible focus rings on all links/buttons (`:focus-visible` in `src/index.css`).
- `prefers-reduced-motion` is respected — animations collapse to near-instant for users
  who've asked for reduced motion at the OS level.
- Color contrast was chosen to hold up in both dark and light themes.

See `DEPLOYMENT.md` for hosting instructions.
