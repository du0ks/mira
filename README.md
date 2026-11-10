# MIRA landing page

Landing page for MIRA, a METU Stars team project. MIRA is an idea for personalised learning in special education: a teacher sets a target skill, AI generates scenarios that feature the child, and parents repeat them at home. This repo is only the landing page. It does not contain the product.

Live: [du0ks.github.io/mira](https://du0ks.github.io/mira/)

## What's on the page

One page, `src/pages/index.astro`, built from these sections in `src/components/`:

- Navbar and Hero
- ProblemSolution: generic learning tools compared with the MIRA approach
- Features
- HowItWorks: four steps from child profile to practice at home
- SocialProof
- Pricing: three plan cards (Families, Education Centers, Institutions)
- Waitlist
- FAQ: accordion
- Footer and a cookie banner

Scroll animations use GSAP with ScrollTrigger (`src/scripts/animations.ts`) and are turned off when the user prefers reduced motion. Page transitions use Astro's `ClientRouter`.

## Waitlist form

The form checks the email address and the consent checkbox in the browser, then shows a success message. It doesn't send the address anywhere yet: no backend or form service is connected. If a `dataLayer` (Google Tag Manager) exists on the page it pushes a `waitlist_signup` event, but no analytics script is included.

The cookie banner only stores the visitor's accept/decline choice in `localStorage`.

## Not done yet

- The footer links to `/privacy`, `/terms` and `/cookies`, but those pages don't exist.
- Canonical, Open Graph and structured data URLs point to `mira.learning`, not the GitHub Pages address.

## Run locally

Requires Node 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:4321/mira
npm run build     # output in dist/
npm run preview
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with Node 22 and publishes `dist/` to GitHub Pages. `astro.config.mjs` sets `base: '/mira'` for the project-page path.
