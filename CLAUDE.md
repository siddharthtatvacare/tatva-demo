# TatvaCare Demo App — Project Context

## What This Is
A React demo app for TatvaCare (AI-enabled EMR product) used for sales/demo presentations. It walks an audience through a patient journey across OPD → Pre-Auth → IPD → EMPI phases, with videos playing for each step.

## Tech Stack
- React 18 + Vite
- Vitest + @testing-library/react (18 tests, all passing)
- Plain CSS (no Tailwind, no CSS-in-JS)
- Native HTML5 `<video>` tag
- Videos served as static files from `public/videos/`

## Running the App
```bash
npm run dev      # dev server at http://localhost:5173
npm test         # vitest run (18 tests)
npm run build    # production build
```

## File Structure
```
src/
  App.jsx                        # Root: tab state, demo step/variant state
  App.css                        # Root layout, tab bar styles
  journeyConfig.js               # Single source of truth for all demo content
  main.jsx
  index.css                      # Global resets
  components/
    JourneyOverview.jsx          # Tab 1 container — holds 2-slide nav state
    JourneyOverview.css
    JourneyFlowchart.jsx         # Slide 1: horizontal swimlane flowchart
    JourneyFlowchart.css
    Sidebar.jsx                  # Step list (left panel in Demo tab)
    Sidebar.css
    VideoPlayer.jsx              # Video area (right panel in Demo tab)
    VideoPlayer.css
  test/
    journeyConfig.test.js
    Sidebar.test.jsx
    VideoPlayer.test.jsx
    setup.js
public/
  videos/                        # Drop .mp4 files here — referenced by journeyConfig.js
  tatvacare-logo.png             # Brand logo (not currently in use in UI)
  tatvacare-favicon.jpg          # Brand favicon (not currently in use — reverted)
  favicon.svg                    # Active favicon
```

## App Structure — Two Tabs

### Top-level layout (`App.jsx`)
```
[Tab Bar: "TatvaCare" brand | "Journey Overview" btn | "Interactive Demo" btn]
[Tab Content — full height below tab bar]
```
Tab state: `activeTab = 'overview' | 'demo'`

---

### Tab 1: Journey Overview (`JourneyOverview.jsx`)
Two slides navigated by pill buttons at the top:

**Slide 1 — Journey Flowchart** (`JourneyFlowchart.jsx`)
- Full-screen, no scroll
- CSS Grid layout: `grid-template-rows: 1fr 42px 1fr 42px 1fr 42px 1fr`
  - 4 equal-height phase lanes + 3 fixed-height connector rows
- Each lane: colored phase badge (100px col) + steps row
- Step boxes: fixed `220px × 105px`, dark gradient background, colored top accent line per phase
- CSS arrows between steps (::before line + ::after triangle), colored per phase
- Vertical connectors (gradient line + ↓) between phases
- Phase data is hardcoded inside `JourneyFlowchart.jsx` (separate from journeyConfig)

**Slide 2 — Agent Overview** (`OverviewGrid` inside `JourneyOverview.jsx`)
- Default slide (opens here)
- 4-column horizontal layout, one column per phase
- Each column is a glass panel with colored top border accent
- Step cards inside each column with agent tags
- Phase data is hardcoded inside `JourneyOverview.jsx` (separate from journeyConfig)

> **Note:** The Journey Overview slides have their own hardcoded phase/step data optimised for presentation. They are NOT driven by `journeyConfig.js`. If you add steps to `journeyConfig.js`, also update the data arrays inside `JourneyOverview.jsx` and `JourneyFlowchart.jsx`.

---

### Tab 2: Interactive Demo
```
[Sidebar — 240px fixed]  [VideoPlayer — flex: 1]
```

**Sidebar** (`Sidebar.jsx`)
- Reads from `journeyConfig.js`
- Renders phases with colored phase-label pills and sequentially numbered step rows
- Active step highlighted in purple

**VideoPlayer** (`VideoPlayer.jsx`)
- 46px topbar: step title + variant chips (if step has variants)
- Full-height video area below topbar
- `<video key={videoSrc} src={videoSrc} controls autoPlay muted />`
- `key={videoSrc}` forces remount on src change (stops previous video)
- `position: absolute; inset: 0` on video inside `position: relative` container — required to fill flex children correctly

## journeyConfig.js — The Only File to Edit for Demo Content

```js
export const journey = [
  {
    phase: 'OPD',         // Phase label shown in sidebar
    color: 'blue',        // 'blue' | 'orange' | 'green' | 'purple'
    steps: [
      // Simple step (single video):
      { id: 'opd-1', title: 'Appointment Booking', video: 'appointment-booking.mp4' },

      // Step with variants (shows chips in topbar):
      {
        id: 'opd-4',
        title: 'Doctor Consultation & Rx Generation',
        variants: [
          { id: 'rx-voice', label: 'Voice',         video: 'rx-voice.mp4' },
          { id: 'rx-click', label: 'Point & Click', video: 'rx-click.mp4' },
          { id: 'rx-snap',  label: 'Snap Rx',       video: 'snap-rx.mp4' },
          { id: 'rx-sync',  label: 'Smart Sync',    video: 'smart-sync.mp4' },
        ],
      },
    ],
  },
]
```

**Rules:**
- Every step must have either `video` (string) OR `variants` (array) — never both, never neither
- All video filenames are relative to `public/videos/`
- Step `id` must be unique across the entire config
- Filenames with spaces are fine (e.g. `'IPD Journey.mp4'`)

## Current journeyConfig.js Steps
| Phase | Steps |
|-------|-------|
| OPD (blue) | Appointment Booking, MIRA Symptom Collection, Patient Check-In, Doctor Consultation & Rx Generation (4 variants), Booking Lab Tests |
| Pre-Auth (orange) | Surgery booking and Pre-Auth |
| IPD (green) | Admission, Admission Assessment, IPD Journey, Discharge Summary Generation, CPOE, Discharge claims, Appendix - Nurse Rostering, Appendix - Pre-Auth New |
| EMPI (purple) | Analytics Dashboard |

## Design System
All dark theme. Key color tokens (used in CSS):

| Token | Value | Usage |
|-------|-------|-------|
| Brand purple | `#7c5ce8` | Active states, accents |
| Blue phase | `#7ec4ff` | OPD |
| Orange phase | `#ffc06a` | Pre-Auth |
| Green phase | `#72dea0` | IPD |
| Purple phase | `#c4b0ff` | EMPI |
| Dark base | `#18103e → #1c1458` | Background gradient |
| Card dark | `rgba(18,9,48,0.92)` | Step card backgrounds |

Background gradient pattern (used in Overview, Flowchart):
```css
background:
  radial-gradient(ellipse at 15% 0%,  rgba(110,60,240,0.30) 0%, transparent 52%),
  radial-gradient(ellipse at 85% 95%, rgba(30,70,200,0.24)  0%, transparent 52%),
  linear-gradient(155deg, #18103e 0%, #1c1458 35%, #111840 65%, #1e1248 100%);
```

Phase color CSS classes (used everywhere):
- `.blue` / `.ph-blue` / `.fc-badge-blue` / `.col-blue` / `.at-blue`
- Same pattern for `orange`, `green`, `purple`

## Key Implementation Notes

### Video rendering
`height: 100%` on a flex child doesn't resolve reliably. The fix is:
```css
.video-frame { position: relative; flex: 1; min-height: 0; }
.video-frame video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: contain; }
```

### Variant chips
Embedded inside the 46px topbar — no extra height, no overlay on video. Chips use `flex-shrink: 1; overflow: hidden` to handle narrow viewports.

### autoPlay
`muted` attribute is required alongside `autoPlay` for browser autoplay policy compliance.

### Flowchart full-screen layout
Uses CSS Grid (`grid-template-rows: 1fr 42px ...`) so 4 phase lanes share all available height equally without scroll, regardless of viewport height.

## Tests
18 tests across 3 files. Test counts are pinned to the current config — if you change step counts in `journeyConfig.js`, update the expected counts in `src/test/journeyConfig.test.js`.

```
src/test/journeyConfig.test.js   — structure/shape of journeyConfig
src/test/Sidebar.test.jsx        — rendering, active state, click handler
src/test/VideoPlayer.test.jsx    — video src resolution, variant selection
```

## What Has NOT Been Done (Future Work)
- No routing — everything is single-page state-driven
- No backend — fully static
- No video preloading or lazy loading
- Journey Overview slides data is NOT synced with `journeyConfig.js` — manual update needed
- Favicon/logo: brand assets saved to `public/` but not wired into UI (reverted — PNG had solid white background incompatible with dark theme)
- No keyboard navigation between steps
