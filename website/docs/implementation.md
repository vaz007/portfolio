# Implementation log

The plan is in `../PHASE-1-AUDIT.md`. The design handoff in `../ankur-vazirani-handoff/` is read-only.

## Commands

| Command                                                     | Does                                                  |
| ----------------------------------------------------------- | ----------------------------------------------------- |
| `npm run dev`                                               | Development server                                    |
| `npm run lint`, `npm run format:check`, `npm run typecheck` | Static checks                                         |
| `npm test`, `npm run test:coverage`                         | Unit, component and parity tests                      |
| `npm run build`, then `npm run test:e2e`                    | Browser tests run against the production build        |
| `npm run build:release`                                     | Build with the content release gate                   |
| `npm run verify`                                            | Lint, format, types, unit tests, build, browser tests |

Behind a TLS-inspecting proxy, install the test browser with `NODE_USE_SYSTEM_CA=1 npx playwright install chromium`. Do not disable certificate checks.

## Release gate

`content/register.ts` lists what is missing or unconfirmed. The build fails on any required item that is not `ready` when `CONTENT_GATE=enforce` or `VERCEL_ENV=production`. On another host, use `npm run build:release` for production.

The register is maintained by hand. A test checks that unfinished timeline stops and every architecture component are listed; other placeholders are not detected automatically.

## Phase 2: workspace and design system

Baseline on the unmodified starter copy: install, typecheck, 10 parity tests and build passed.

Done:

- Test, lint and format tooling.
- Missing colour, easing, duration and type-size tokens; no existing value changed.
- Fonts moved to `app/fonts`; unused subsets removed. Licences stay in `public/fonts`.
- Hero: early pause press is kept; start-up errors are caught and logged; labels redraw after the font loads; the pause button is hidden by CSS under reduced motion.
- Content status register and release gate.
- Puzzles validated against `chess.js`.

## Phase 3: homepage and static layouts

Sticky bar, progress and section tracking, all homepage sections, the IndyLaw case study and the notes page. Compared with the reference screenshots by page and section height, not by pixel diff.

## Phase 4 and content integration

- Content comes from the owner's brief; sources, approvals and gaps are in `content-record.md`.
- New routes: `/work`, `/work/{flexiloans,moneycontrol,datafree,adapt}`, sitemap and robots.
- Interactions: showcase tabs and retrieval walkthrough, diagram selection, rank slider, skill connectors, map camera, chess, goal replay, racing lap, note filter, scroll entrances (CSS) and the homepage-to-case-study view transition.
- `NEXT_PUBLIC_SITE_URL` must be set at build time, or the sitemap is empty and share links point to localhost.

## Decisions and deviations

| Item                                                                       | Reason                                                                          |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| TypeScript 6.0 instead of the starter's 7.1                                | `typescript-eslint` supports only `<6.1.0`                                      |
| ESLint 9 (npm marks it deprecated)                                         | `eslint-plugin-react`, used by `eslint-config-next`, does not support ESLint 10 |
| Node range narrowed to `^22.12.0 \|\| ^24.0.0 \|\| >=26.0.0`               | Required by Vitest 5                                                            |
| `lib/hero/renderer.ts`: one `let` became `const`                           | Lint; same behaviour                                                            |
| `postcss.config.mjs`: export is named                                      | Lint                                                                            |
| `turbopack.root` set                                                       | Next was reading a lockfile above the project                                   |
| Central content register instead of status fields inside each content file | Supplied content modules stay unchanged                                         |
| Hero stacked from 901px to 1199px                                          | Approved decision 1                                                             |
| Note subjects shown as a list, not buttons                                 | No control is offered until filtering works                                     |
| Parity test looks map positions up by organisation, not list index         | Confirmed dates put Datafree above Adapt                                        |
| Canberra pin is not a button in the wide map                               | It overlaps Sydney: fails WCAG target size                                      |
| Entrances and the transition use CSS and React, not Motion                 | Simpler; content is never hidden without JavaScript                             |
| `domMax` kept for Motion                                                   | Revisit with the page transition in Phase 4                                     |

## Known gaps

- Test coverage was about 50% when last measured (Phase 2), below the 80% target.
- Browser tests run in Chromium, Firefox and WebKit. Automated axe checks do not establish WCAG compliance.
- No performance measurement (LCP, INP, CLS) yet.
- The pages with new content no longer match the handoff reference screenshots, which show the placeholder copy.
- IndyLaw screenshots are about 1300px wide and look soft on high-density screens; they need recapturing at 2600px.

## Performance (Phase 0, December 2026)

The IndyLaw screenshots were sent as full PNGs to every screen size. They now go through the Next.js image
optimiser at quality 90 with real `sizes`; the case study hero loads eagerly at high priority.
`tests/e2e/performance.spec.ts` guards this.

Lighthouse 12 mobile, median of three, release build behind a local HTTP/2 proxy:

| Page            | Score before → after | LCP before → after | Transfer before → after |
| --------------- | -------------------- | ------------------ | ----------------------- |
| `/`             | 99 → 99              | 2.26 s → 2.26 s    | 826 KB → 422 KB         |
| `/work/indylaw` | 92 → 98              | 3.43 s → 2.41 s    | 812 KB → 354 KB         |
| `/work`         | 99 → 99              | 2.18 s → 2.18 s    | 316 KB → 316 KB         |
| `/notes`        | 99 → 99              | 2.18 s → 2.19 s    | 306 KB → 306 KB         |

CLS is 0 and JavaScript size is unchanged. Production `/work/indylaw` measured 5.7 s before this change, higher
than the local figure, so confirm on a deployment.
