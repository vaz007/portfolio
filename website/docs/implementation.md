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

Done:

- Sticky bar with progress and current section, skip link, popover menu on phones.
- All homepage sections, the IndyLaw case study (`/work/indylaw`) and the notes page (`/notes`).
- Text and links render without JavaScript.

Visual comparison (Chromium, reduced motion) was by page and section height, plus side-by-side screenshots of selected sections. It was not a pixel diff.

These are static until Phase 4: showcase tabs, case study diagram selection and "Follow a question", ranking slider, skill selection and connectors, journey map selection and camera, goal replay, chess, racing line, note filtering, scroll entrances. Some copy already invites interaction ("Choose a role or a point on the map", "Select any component", "Choose any term"), so Phase 3 must not be published on its own.

The notes page shows the sample article and draft markers in every build. The release gate blocks on both, and on `site.interactions` until Phase 4 is done.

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
| `domMax` kept for Motion                                                   | Revisit with the page transition in Phase 4                                     |

## Known gaps

- Test coverage was about 50% when last measured (Phase 2), below the 80% target.
- The case study and notes browser tests were written alongside the pages and were never seen to fail.
- Browser tests run in Chromium only. Automated axe checks do not establish WCAG compliance.
- No performance measurement yet.
