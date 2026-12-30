# Hallway Digital site

Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger and Framer Motion.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

The site is a single page. Menu links scroll to its sections.

## Where things are

- `src/lib/content.ts`: all copy, links and brand details
- `src/app/globals.css`: colors, type scale, spacing and breakpoints
- `src/components/sections`: page sections
- `src/components/art`: animated card scenes, service icons, client marks
- `src/components/layout`: navigation, footer, scroll reveals
- `scripts/generate-glows.mjs`: renders the hero and footer glow images

## Before launch

1. Copy `.env.example` to `.env.local` and set both values. Forms return an error until `FORM_WEBHOOK_URL` is set.
2. Replace the placeholder testimonials, results, client marks, address and social links.

## Credits

Photos are from Unsplash: H&CO, Voicu Apostol, The Prototype, Alex Shadowz, eowynring, Christina @ wocintechchat.com, Joel Danielson, LinkedIn Sales Solutions, Wes Hicks, Pouya Hajiebrahimi, Jan Tinneberg, Anirudh, Norbert Buduczki. Fonts (Inter, Outfit, Instrument Serif) use the SIL Open Font License. Icons are from Lucide.
