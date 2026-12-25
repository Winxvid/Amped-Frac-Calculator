# AmpdFrac Field Calculator

Hydraulic fracturing field calculator — **React + Vite** app with a full suite of Math, Sand, Chem, Hydration, Blender, LIME, Wellbore, and Horsepower tools.

## Stack

| Layer | Tech |
|--------|------|
| UI framework | **React 19** |
| Build | **Vite 6** |
| Language | **TypeScript** |
| Motion | **motion** |
| Tests / lint | **Vitest**, **ESLint** + typescript-eslint |
| Offline | **vite-plugin-pwa** (Workbox service worker) |
| Deploy | Vercel (`npm run build` → `dist/`) |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm test           # Vitest (unit + UI tests)
npm run build
npm run preview
```

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests and `vite build` on pushes to `main` and on pull requests.

Workbox currently uses a scoped npm override for `glob` to avoid vulnerable
versions. Remove the override when Workbox supports a patched version directly.

## Project layout

```
src/
  main.tsx                 # React entry
  App.tsx                  # Shell + all calculator sections
  styles/                  # Global CSS
  lib/formulas.ts          # Pure field-math helpers (+ strap-chart interpolation)
  lib/numeric.ts           # Empty/invalid input handling, "—" display helpers
  lib/stage.ts             # Active Stage keys, persistence helpers
  context/                 # Theme, Favorites, Navigation, ToolUi, CalcState (Active Stage)
  hooks/                   # useNum, useStageField, useExample
  components/              # Shell UI, ToolCard (accordion), ToolSection, NumField
  features/
    math/                  # Fundamental Math
    sand/                  # Sand
    chem/                  # Chemicals
    hydration/             # Hydration / gel
    blender/               # Blender
    lime/                  # LIME calibration
    wellbore/              # Wellbore
    hp/                    # Horsepower / pumps
    bulletins/             # Offline field bulletins (section handbooks + 3-level training)
    <section>/tools.ts     # Tool titles, subtitles, categories, search keywords
    toolCatalog.ts         # All tools (Home search, section empty states)
    shared/fieldData.ts    # Shared tables (proppant, totes, tubulars…) + strap chart schema
public/                    # Manifest, PWA icons & logos
```

## Architecture

1. **Done — React host** — React owns the app root.
2. **Done — shell (Phase 2)** — Header, Sidebar, Settings, Dashboard + favorites.
3. **Done — section rewrites (Phase 3)** — All calculator tabs are pure React pages.
4. **Done — PWA** — installable and works offline (service worker precaches the app shell, icons and logos).
5. **Next — mobile**
   - **Capacitor** (native store): wrap this Vite build for iOS/Android
   - **React Native** (later): reuse formula modules and design tokens

## Home-screen icons

The square artwork is saved in `public/app-icon-source.png`. To change it, replace
the Apple touch icon, the 192px and 512px manifest icons, and the favicons with
appropriately sized versions, then increment the icon and manifest `v` parameters
in `index.html` and `public/manifest.webmanifest` before deploying.

Devices control when installed icons refresh. Android browsers may update them
after a delay; iOS home-screen icons may require removing and re-adding the app.
The app's service worker updates cached assets, but cannot force the home screen
to refresh an existing icon.

## Using the calculators

- **Collapsible cards** — every tool starts collapsed (title, one-line subtitle, ♡). Tap the header to open it.
- **Search & filters** — each section has a sticky search box and category pills. Search matches tool names, subtitles and field keywords/acronyms (`strap`, `HCl`, `GPT`, `PPA`, `BHP`, `auger`…). The Home page has a global search that jumps to (and opens) the matching calculator.
- **Favorites** — favorited tools float to the top of their section. Opening or closing a tool does not change its position.
- **Empty inputs** — fields start empty with grey `e.g.` hints and results show `—` until required inputs are valid. Negative / non-numeric entries show an inline message. A subtle **Load example** button fills a card with sample values and badges the output as sample data (sample values never touch the shared stage).
- **Active Stage** — Clean Rate, Slurry Rate, Treating Pressure, PPA, Proppant SG/type, Stage Clean Volume, pump counts / HP / efficiency, GPT and tote type are shared across calculators and saved in `localStorage`. Fields fed by it show a **Linked** pill; tap it to unlink that one field for a what-if (tap **Unlinked** to re-link). **Clear / New Stage** (side menu, or the Active Stage bar under the header) wipes everything between stages or pads.

## Tank strap charts

The Chem **Tank Strap Lookup** card uses the built-in inch-by-inch charts in `STRAP_CHARTS` (`src/features/shared/fieldData.ts`): DAST acid tank, National Tank 500 bbl, T&C 500 bbl frac, and Tankspan 25000 L. Lookup barrels are gallons ÷ 42. Between marks the strap is a straight line (`strapToGallons` / `gallonsToStrap`). Crews can also paste a custom inch/gallon chart; those charts stay in `localStorage` on the device.

Flat tote multipliers (`TOTE_TYPES`) still drive the tote cards. `strapToGallons` returns `null` outside a chart unless `extrapolate` is set; the Tank Strap Lookup clamps to the first or last chart mark the same way the field workbook does, and warns when a strap is off the printed table.

## Company profiles & favorites

Available in **Settings (⚙)** and **Home → Favorites**. Preferences stay in `localStorage` on the device.

Profiles: **Default**, **Amped**, **Liberty** (A/B color variants).

## Field Bulletins

Home, the side menu, and each calculator section open **Field Bulletins** — 38 offline pocket handbooks with TL;DR notes, worked field math, deck troubleshooting, and safety callouts. Nine handbooks still match the calculator sections, including a dedicated Suction & Discharge Hoses handbook for 4", 6", and 8" sizing. Nine training topics each have a Green Hat, Experienced Hand, and Seasoned Hand bulletin, including Running the Job. Two seasoned-only topics cover fracture pressure diagnostics and perforating, completions, and sand control. The index can filter by level or section, or search across the library. The chosen level is saved on the device. Each article links back to the matching calculators. Training articles link to the other levels of the same topic; seasoned-only articles link to the closest related bulletins.

## Suction / Discharge Hose Count

The HP **Suction / Discharge Hose Count** card matches real blender manifolds: pick the available 6" and 8" ports, then auto-fill the remaining rate with 4" hoses. Standards stay anchored to fluid velocity (~10.7 ft/s suction, ~16.0 ft/s discharge): 4" at 10 / 15 BPM, 6" at 22 / 30 BPM, and 8" at 40 / 55 BPM. The blender port layout is saved on the device. An optional −18% suction derate covers long runs, tight bends, and low tank head.

## Rod Load & Max PSI Checker

The HP section includes a live rod-load and pump-curve calculator. Pick a fluid end (or Custom), set plunger bore, stroke, plungers, treating pressure, transmission, gear, and engine RPM. The card shows rod load, governing max PSI, gear rate, and a rate–pressure curve with the operating point. Fluid-end pressures, rod-load ratings, gear ratios, and the engine dyno curve follow the field pump workbook and stay editable. Verify every rating against the OEM datasheet for the pump on location.

The High-Rate Gear Optimizer is shown only when the Amped company profile is selected.
Profiles are locally selected appearance settings, not employee authentication.
The optimizer can optionally exclude 5th gear, with or without Extreme Mode.

## Blender bucket test adjustments

Enter the current efficiency on the 100-baseline scale in Bucket Test
Configuration. It scales that card's theoretical GPM and is also used by
Bucket Test Time & Adjustments. New efficiency is the current efficiency
multiplied by estimated bucket test time divided by actual bucket test time.
The estimated time is based on the entered rate, setpoint, and gallons filled;
percentage error is unchanged.

## Multi-section wellbore capacity

Enter top and bottom measured depths for each section to calculate its length, or enter
the length directly (this clears the MD fields). Optional overflush is entered in barrels
and included in both the barrel and gallon totals.

## Vercel

| Setting | Value |
|--------|--------|
| Framework | **Vite** |
| Build | `npm run build` |
| Output | `dist` |
| Install | `npm install` |
