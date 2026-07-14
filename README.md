# Avenix Technology — Corporate Website

A modern, premium marketing site for Avenix Technology, built with React, Vite, Tailwind CSS, Framer Motion and GSAP.

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project Structure

```
src/
  components/
    ui/         Reusable primitives (Button, GlassCard, SectionHeading)
    layout/     Navbar, Footer, Loader, floating buttons, cursor glow
  sections/     One file per homepage section (Hero, Services, Portfolio, ...)
  data/         All editable content lives here — no copy is hardcoded in JSX
  hooks/        useTheme, useScrollSpy, useCountUp
  utils/        Small helpers (cn.js)
```

## Editing Content

Almost everything you'll want to change lives in two files:

- `src/data/siteData.js` — company info, services, why-choose-us, process steps,
  technologies, stats, testimonials, FAQ, trusted-by logos.
- `src/data/projects.js` — portfolio case studies (currently placeholders — swap in
  your real project names, descriptions, tech stacks, screenshots, and live/GitHub links).

## Things to finish before launch

1. **Portfolio projects & images** — `src/data/projects.js` currently uses placeholder
   copy and a generic folder icon in place of screenshots. Add real project images to
   `src/assets/` and reference them in each project's `image` field.
2. **Testimonials & trusted-by logos** — replace placeholder quotes/company names in
   `siteData.js` with real client testimonials and logo files once available.
3. **Contact form backend** — `src/sections/Contact.jsx` currently only sets local
   state on submit. Wire it to a form service (Formspree, Resend, or your own API route).
4. **Domain-specific SEO** — update the canonical URL, Open Graph image, and
   `sitemap.xml` / `robots.txt` in `public/` once the site has its final domain.
5. **Google Map embed** — currently points to a generic Bhubaneswar query string in
   `Contact.jsx`; replace with your exact address/place ID once confirmed.

## Design System

- **Brand colors**: `brand-blue` (#2563EB, primary) blended with `brand-violet`
  (#7c3aed, secondary) via `bg-brand-gradient` — defined in `tailwind.config.js`.
- **Dark/light mode**: toggled via the navbar button; defaults to dark. Managed by
  `useTheme` (adds/removes the `dark` class on `<html>`).
- **Glassmorphism**: the `.glass` / `.glass-card` utility classes in `src/index.css`.

## Performance & SEO notes

- Fonts are loaded via `<link>` with `preconnect` for faster first paint.
- Route-level code isn't needed (single page), but vendor/animation libraries are
  split into separate chunks in `vite.config.js` for better caching.
- `index.html` includes Open Graph tags, Twitter card tags, and a JSON-LD
  `ProfessionalService` schema block — update the placeholder URLs once live.
- Images should be served as optimized WebP/AVIF where possible once real project
  screenshots are added (not required for the current icon-based placeholders).
