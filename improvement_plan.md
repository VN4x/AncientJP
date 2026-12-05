# Improvement plan — KŪKAN & KAEN

Reviewed live on 5 Dec 2026 against `http://127.0.0.1:4321` (Astro 5.18.2). Desktop viewport 1440×900 and phone viewport 390×844. Pages walked: `/`, `/nutrition`, `/hydropathy`, `/composition`, `/practice`, `/planner`.

Status (5 Dec 2026): the listed site work is done. Hydration, Hancock sleep wording, the near-boiling soak, drill 06’s training limit, meals, roadmap, labels, the component split, print, the 404, social meta, and self-hosted fonts are in place. Vibecode stays, by request. The Astro 7.4 upgrade stays deferred. Sections below keep the original findings so the fixes can be checked against them.

Logging +16 oz on the planner updated the header to `16/128 oz` and the hydropathy vessel to 16 oz / 13%. That shared `localStorage` path works. The gaps below are where the same state, the same historical claims, or the same controls disagree with each other.

## What already holds

- Six-page editorial system with four theme tokens (`obsidian`, `kaen`, `mizu`, `synthesis`) in `src/styles/global.css`.
- Typed content module `src/data/vitalityData.ts` (hero stats, pillars, exclusions, seasons, composition table, 13 roadmap tasks, 7 drills).
- Persistent profile in `window.KukanState` (`src/layouts/BaseLayout.astro`): daily water, checks, and oil doses reset on a new calendar day; the 7-week `phaseChecks` survive.
- Home pillar switcher, nutrition exclusion cards, seasonal menu, hydropathy timer, composition compare modes, practice filters, and the planner calculators all run.
- Phone layout on `/practice` at 390px does not overflow horizontally, and the hamburger is present.
- Nutrition images load. Google fonts report `loaded`.
- Composition already carries the best safety copy on the site (olive oil over cottonseed, sleep-restriction caution, cold-immersion caution).

## Priority 0 — One hydration number

The planner computes a weight-calibrated target and then ignores it everywhere the user acts.

Observed at 72 kg, moderate activity:

| Surface | What it shows |
| --- | --- |
| Calibrated figure | 103 oz (3.05 L) |
| Schedule | 8 slots × 16 oz = 128 oz |
| Progress bar and header | `waterOz / 128` |
| Hydropathy vessel | hard-coded `targetOz: 128` |

Files: `src/pages/planner.astro` (`calibratedWaterOz`, `waterPct`, `hydrationSchedule`), `src/pages/hydropathy.astro`, `src/layouts/BaseLayout.astro` (the `0/128 oz` pill).

Do this:

1. Store `targetOz` on the profile (historical 128 and calibrated value kept as two named fields).
2. Build the sip schedule from the active target, not from eight fixed 16 oz doses.
3. Drive the header pill, planner bar, and hydropathy vessel from that same target.
4. Label the two numbers in the UI as **Historical gallon** and **Today’s target**, and let the user pick which one the log fills.

Acceptance: at 72 kg moderate, the schedule sums to the chosen target, and the header percentage matches the hydropathy vessel after a +16 oz log.

Related calculator bugs in the same pass:

- Marching pace `min="4.0" step="0.2"` cannot represent the default `5.5`. Live slider value was `5.6` while the label still read `5.5 km/h`. Snap the default onto the step, or use `step="0.1"`.
- Weight `min`/`max` stay `35`–`440` after switching KG/LB (`src/pages/planner.astro`). In kilograms that cap is meaningless; in pounds the floor of 35 is too low. Bind limits to the active unit. Persist kilograms only.
- `src/pages/composition.astro` defaults `selectedGoal` to `leanness` whenever the profile goal is `maintain`. The compare view can read BOTH while the apply dropdown reads Leanness Correction. Initialize `selectedGoal` from `profile.goal`, including `maintain`. Composition weight is kilograms only; say so, and do not let a pounds habit on the planner be re-typed as kilograms.

## Priority 0 — Historical extremes stay labeled at the control

The footer disclaimer is real. The controls that schedule the extremes do not repeat it.

- Hancock, page 129, says weight reduction allows **not more than five or six hours** of sleep. Page 128 says the average Japanese sleeps **seven or eight hours**. Page 121 says under-weight rest is **at least ten hours**. The planner labels 5.5–6.0 and 7.5–8.0 narrowed those pairs. The markdown kept 5 to 6 and 10, and dropped the seven-or-eight average. Restore Hancock’s wording. Do not delete the maintenance figure.
- The source says the hot soak is **near-boiling**, about twenty minutes, then a cold application. **42–45 °C** is not in the markdown. Do not replace the book’s temperature language with that gloss. A short “stop if dizzy” line can sit beside the book’s words; it should not overwrite them.
- The Daimio account in the markdown ends “leaped to his death.” The practice page drops “to his death.”
- Practice task `p2-3` and drill 06 (throat / jaw counter, “Back-Breaker”) read as instructions. Add a one-line training limit on those cards: no neck compression, no partner drills without a cooperative partner, hand-edge strikes stay light. The cottonseed-oil note on composition is the pattern to copy.
- Remove **Vibecode Block / Antigravity Mode** from the calibration strip (`includeDevBlock` in `planner.astro` and `BaseLayout.astro`), or hide it behind a dev flag. It is not part of the protocol.

Acceptance: a reader can start the timer, pick Obesity Reduction, or open drill 06 and see the limit in that same component. The footer is no longer the only warning.

## Priority 1 — One content source, one numbering scheme

Nav order and section numbers diverge:

| Nav | Page eyebrow |
| --- | --- |
| 03 Hydropathy | Section 4.0 |
| 04 Composition | Section 5.0 |
| 05 Practice | Section 6.0 |
| 02 Nutrition | Sections 2.0 and 3.0 |

Number chapters by the nav index, or drop the second numbering system.

Meal copy is written twice. `SEASONAL_MENUS` in `vitalityData.ts` feeds nutrition. The planner rebuilds breakfast, lunch, and dinner as inline strings in `timelineItems` and the portion builder. When one side changes, the other will drift (they already differ in detail). Export one `mealsFor(season, goal)` helper and render it in both pages.

The roadmap length `13` is a literal in `BaseLayout.astro` (`done / 13`) and `practice.astro` (`totalTasks: 13`). Derive it from `INTEGRATION_PHASES`. Count only known task ids so stray keys cannot push the header past 100%.

`drillIndex` on the planner resets on reload. Persist it with the profile.

The 7-week board has no start date, so “Weeks 1–2” never becomes a calendar. Store `roadmapStartedOn` and show the current week next to the existing 0/13 count. The header pill can then read `7W 2` as week 2, not only as a percentage.

## Priority 1 — Name every control

Confirmed in the accessibility tree on the planner:

- Weight spinbutton, season, goal, wake time, activity, and both sliders have visible text and an empty accessible name. The labels are not tied with `for` / `id`.
- Exclusion cards on nutrition are clickable `div`s (`generic` in the tree), so they are not keyboard controls. Use `button` and `aria-expanded`.
- Pillar tabs, drill accordions, and season toggles need `aria-pressed` or `aria-expanded`.
- Progress bars (water, roadmap, protocol %) need `role="progressbar"` plus value text.
- Add a skip link as the first focusable element in `BaseLayout.astro`. Close the mobile drawer on Escape.

`prefers-reduced-motion` already pauses the hero video in `AmbientHeroBg.astro`. Extend that to `.reveal-up`, the header pulse dot, and Alpine opacity transitions.

## Priority 1 — Split the page scripts

`src/pages/planner.astro` is 678 lines, about 340 of them one inline `kukanPlanner` function. Hydropathy’s timer and the layout store are separate copies of “add water” and “play tone”.

Move, without changing behavior:

- `src/scripts/kukanState.ts` — load, save, day rollover, tone (done 5 Dec 2026). The head script calls `installKukanState()` before the rules script. Alpine still starts on `DOMContentLoaded`, so the store is in place before any `x-init`.
- `src/scripts/plannerModel.ts` — schedule, portions, breath sequence, markdown export (done 5 Dec 2026). The planner page calls those functions. Hancock sleep wording and the Vibecode block stay.
- `src/components/` — `SiteHeader`, `SiteFooter`, `PillarExplorer`, `WaterVessel`, `ThermalTimer`, and `ProtocolTimeline` (done 5 Dec 2026). The timeline still reads the planner’s checks, meals, and sleep target.

Pages should compose those pieces. Calculators stay pure functions in `src/scripts/plannerRules.ts`. `npm test` covers: schedule sum equals target, day rollover clears water and keeps `phaseChecks`, pace step matches the label, composition apply does not rewrite `maintain` into `leanness`. The page scripts call those functions. Header, footer, pillar, vessel, timer, and timeline components are extracted. The planner schedule, portions, breath sequence, and markdown export now live in `plannerModel.ts`.

## Priority 2 — Assets, print, and the missing page

- Image weight (done 5 Dec 2026): home atlas practice and planner cards use `hero-pyromancer-poster.webp` (117 KB, 1536×1024) with `width` and `height`. The 1,852 KB PNG is no longer requested by those cards.
- Atlas distinction (done 5 Dec 2026): composition and practice use typographic panels (04 Balance, 05 Dojo). Nutrition keeps the fire still, hydropathy the glacial still, and planner the poster. No extra photographs were added.
- Print CSS (done 5 Dec 2026): `.daily-sheet` forces dark ink and a white ground in print, including Tailwind `text-white` and `bg-black/*`. Calibration controls stay `.no-print`.
- 404 (done 5 Dec 2026): `src/pages/404.astro` uses the obsidian theme and links to sections 01–06. No nav item is marked active.
- Social meta (done 5 Dec 2026): `BaseLayout` emits a canonical URL, Open Graph and Twitter card tags, and the poster image. `/sitemap.xml` lists the six sections. The 404 page is `noindex`. No public domain is configured, so the origin is the current host.
- Fonts (done 5 Dec 2026): Cinzel 500–700, Plus Jakarta Sans 400–700, and JetBrains Mono 400–600 are self-hosted as Latin and Latin-extended woff2 files with `font-display: swap`. The Google Fonts stylesheet and preconnect are gone. The typefaces are unchanged.

Build (done 5 Dec 2026): `astro build` completed on Astro 5.18.2, seven pages, no errors. Upgrade to 7.4.14 stays deferred. It crosses the Astro 6 and 7 majors, the live preview is still the Astro 5 dev server, and Alpine plus the Tailwind Vite plugin would have to be re-proven against the new script pipeline. Node v25.2.1 already meets Astro 7.4’s Node requirement, so the hold is that major jump.

## Sequence

1. **Hydration truth and the three calculator bugs** (target, pace step, weight units, composition default goal). This is the daily tool; it should be trustworthy first.
2. **Safety copy on the timer, the obesity sleep row, and drill 06.** Remove the Vibecode control.
3. **Single meal helper, single task count, persisted drill, roadmap start date, nav numbers.**
4. **Labels, buttons, progressbar roles, reduced motion, component split, four node tests.**
5. **Image weight, print sheet, 404, social meta.**

## Leave in place

The Hancock / Inouye voice, the four themes, the local-only profile, and the educational framing. This plan does not add accounts, a backend, or a rewrite of the historical text into generic wellness copy.
