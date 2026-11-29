# GYNED Global — Phase 2A design foundation

Official primary colour: #0467B0. Supporting colours are provisional; Tailwind v4 tokens live in src/index.css. Manrope headings and Inter body type. White editorial surfaces, blue calls to action, navy typography, selective green accent. Use accessible focus states, reduced motion, reusable Button and Logo components, and responsive layouts.

## Official branding assets

The three official logo variants are stored in `public/assets/branding/`. See that directory's README for provenance and dimensions. They were imported unchanged from gyned.org after comparison against the supplied artwork. The logo component uses the horizontal logo on desktop, compact emblem on mobile, and a white container in the footer. Text fallback is reserved for failed image loads.

## Design preview restrictions

Firebase and production authentication are deferred. The prototype dashboard and mock datasets are available only in Vite development mode. Production builds use empty data lists pending approved content. The site remains a noindex design preview; this is not access control. Forms and donation flows must not claim successful submission. The current live site and DNS must remain unchanged.

## Verification

Run npm install, npm run lint, npm run build and test desktop/mobile and logo assets before merging. Verify no production admin access, no mock record display and no simulated successful submission. Source inspection alone does not constitute build or browser testing.
