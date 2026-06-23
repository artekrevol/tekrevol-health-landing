# TekRevol · Health — Home Care AI Automation Landing

Production-ready marketing site for TekRevol's home care AI automation offering, built
**React + Vite + Tailwind** with **React Router**. The visual language (dark navy palette,
TekRevol orange, Sora/Inter, 40px pill buttons, radial-gradient hero glow, pipeline grid,
scroll-reveal, sticky orange-bordered topbar, floating-tag form card) matches the reference
design; the content architecture is organized around three operator problems that route to
dedicated calculator sub-pages.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Architecture

### Content is data-driven
All copy lives in **`src/data/content.js`** — pillars, use-case links (each with a `route`),
stat cards, why-us cards, delivery steps, outcomes, FAQ, trust logos, and inner-page metadata.
Edit content there without touching JSX.

### Routing
`src/App.jsx` wires React Router:

- `/` → `Home`
- Eight calculator routes. `src/pages/InnerPage.jsx` is the route handler: if a **full page
  config** exists for the pathname in `src/data/pages/index.js` (`fullPages`), it renders the
  full `FullInnerPage` template; otherwise it falls through to the generic placeholder.
  - `/denial-prevention`, `/documentation`, `/caregiver-retention` → **full pages**
  - `/eligibility`, `/referral-intake`, `/family-portal`, `/scheduling`,
    `/evv-compliance` → generic placeholder

The three-pillar cards link to these routes via `<Link>` (real routes, not anchors).

### Inner (calculator) pages
A full inner page is **100% config-driven**. To add one of the remaining seven:

1. Write `src/data/pages/<name>.js` exporting a config with: `meta`, `hero`, `problem`,
   `howItWorks`, `calculator` (`{ kicker, h2, sub, config: { inputs, outputs, assumptionsNote }, cta }`),
   `outcomes`, `faq`, `finalCta`. (Use `denialPrevention.js` as the template.)
2. Register it in `src/data/pages/index.js`. That's it — the route automatically upgrades from
   placeholder to full page.

Reusable section components live in `src/components/inner/`:
`InnerHero` · `ProblemSection` · `HowItWorks` · `CalculatorSection` · `OutcomeBand` · `ROICalculator`.
The home page's `FAQ` and `FinalCTA` are reused as-is — both accept an optional `data` prop and
default to the home content.

### `<ROICalculator/>` (the centerpiece)
`src/components/inner/ROICalculator.jsx` — fully config-driven and reused by every calculator page.

```js
config = {
  inputs:  [{ key, label, min, max, step, default, format }],   // format: 'integer'|'currency'|'percent'
  outputs: [{ key, label, format, compute(inputValues, priorOutputs) -> number }],
  assumptionsNote: '...',
}
<ROICalculator config={config} onChange={({ values, outputs }) => ...} />
```

- **Live recalculation** on every slider move (no submit). Outputs compute in declared order; each
  `compute` sees the input values and any prior outputs (so `revenueRecovered` can read `claimsRescued`).
- Rounding per `src/lib/format.js`: integer → `Math.round` + `toLocaleString`; currency → `$` + same;
  percent → `toFixed(1)` when fractional.
- Orange slider thumb + orange track-fill (`.roi-slider` in `index.css`, fill via inline gradient).
- Output cards in the navy-card style with large Sora numbers in orange. The card matching the
  CTA's `headlineKey` gets the orange emphasis (passed as `emphasizeKey`; falls back to the middle card).
- Lifts state up via `onChange` so `CalculatorSection`'s CTA card reads the live headline figure and
  carries it into the lead payload (`console.log` for now — same pattern as the home `AuditForm`).

### Components (`src/components/`)
`TopBar` · `Hero` (+ `AuditForm`) · `TrustStrip` · `ProblemStats` · `PillarGrid` ·
`WhyUs` · `DeliveryRail` · `MidCTA` · `Outcomes` · `FAQ` · `FinalCTA` · `Footer`
plus shared `Logo`, `SectionHead`, `ScrollToTop`, and `icons.jsx`.

### Design tokens
The reference's CSS custom properties are mapped to Tailwind theme tokens in
**`tailwind.config.js`**: `navy`, `navyBand`, `navyCard`, `steel`, `orange`, `orangeHover`,
`ink`, `slate`, `slateMuted`, `mist`, `line`; fonts `display`/`sans`; `rounded-pill` (40px);
`shadow-card`/`shadow-btn`; `pulseRing` keyframe.

## Behavior notes

- **Hero form** captures all fields — including `caregivers` (agency size) and `painArea`
  ("where the time goes") — into a single payload object, `console.log`s it, and shows an inline
  success state. No backend yet; the payload is shaped to POST later.
- **Scroll reveal** re-creates the reference's `IntersectionObserver` via `src/hooks/useReveal.js`,
  and **`prefers-reduced-motion`** is respected (elements render visible, animations disabled).
- **FAQ** accordion is single-open.
- **Responsive**: three-pillar grid → one column on mobile; the 5-step delivery rail → vertical
  stack on narrow screens; the hero two-column collapses with the form card above the copy.
