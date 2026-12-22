# Technical Requirements Document

## Product form
Static client-side report website. Current build is standalone `index.html` with CSS, SVG and JavaScript. No backend, accounts, database, external scripts, analytics, camera, microphone or build install is required. Upgrade to WebGL only if a real bus model is approved and the static fallback remains complete.

## Runtime modules

1. **Shell:** responsive navigation, progress line, page sections, motion setting.
2. **Content:** report copy, shop data, BECC records, source/evidence/approval statuses.
3. **Trim Line scene:** full-viewport pinned background bus; foreground Stage 1–9 cards; current stage observer; camera-state mapper; operation layer renderer; direct stage jumps; reverse scroll.
4. **Other Departments scene:** independent pinned bus and independent stage observer; build layer mapper; camera poses; ending state; release into post-build Shop 1/2/3 disclosures.
5. **Learning components:** Kaizen/5S/ALPS content; OEE/OOE/TEEP definitions; four/five-factor illustrative sliders and output calculation.
6. **Accessibility adapter:** reduced motion, Skip links, keyboard/focus handling, text-first fallback.

## Scene state contract

Scene state = `{ sceneId, activeStep, camera, visibleParts[], actionCue, caption, motionMode }`. State is a pure result of active scroll step, not a free-running timer. On reverse scroll, earlier state is restored. Trim camera states: overhead, side, three-quarter, interior, front, pit. Other scene has its own camera/part mapping. Keep stage 9 labelled final checkpoint after eight physical assembly stages.

## Content model and provenance

Every content record should include: `id`, `title`, `text`, `sourceIds[]`, `evidenceStatus` (company-published, report-observed, illustrative, pending-confirmation), `approvalStatus`, `updatedAt`. Project: `before`, `countermeasure`, `reportedOutcome|null`, `location`, `kaizenPrimary`, `kaizenSecondary`, `classificationStatus`. Stage check: parameter, criterion, inspection method, source, confirmation status. Department: shop, department, listed stages, listed machines, general-use text, operation cue, source.

Never store unsupported KPI mappings, savings, safety reductions or causal outcomes as fact. Keep the Alwar pedestal pre-fitment case marked cross-plant. Shop classification is Shop 1 Machine Shop, Frame Assembly, Structure Line and Panel Line; Shop 2 Chassis Assembly → Paint → Trim; Shop 3 VTS.

## Learning calculations

- OEE = Availability × Performance × Quality. Inputs are percentages; divide the product by 10,000 to output percentage.
- Illustrative OOE = operating-time availability × Performance × Quality. Explain the operating-time boundary and that definitions vary by organization.
- TEEP = OEE × Utilization. Utilization is planned production time / all calendar time in the described common convention.
- Demo sliders must be labelled hypothetical, with no plant data. Update outputs accessibly through `<output>`/live text.

## Responsive and performance requirements

Baseline viewport 360 px. At desktop, full-bleed sticky scene with foreground card overlay. At phone size, retain stable pinned background where practical and reduce camera angle travel. No horizontal overflow. Current Chrome, Edge, Safari and Firefox. Target first useful content within three seconds on a documented representative mobile connection. Use SVG/vector, lazy-load only approved media, animate transforms/opacity, pause hidden effects, avoid layout reads per frame and dispose of future WebGL resources.

## Accessibility and privacy

WCAG 2.2 AA target; semantic regions/headings; keyboard menu and disclosures; focus visibility; screen reader current-step announcement; alt text; no color-only state; reduced motion; visible skip; 200% zoom; forced-colors support. No tracking or data collection. Sound off by default. Do not expose internal plant board values or photos without mentor permission.

## Review protocol

Review loop: build → observe in browser/screen recording → compare to PRD and source → fix one highest-impact mismatch → re-check the affected area → repeat. Verify at 360 px and desktop, all camera states, scroll reversals, shop menu transition, project cases, widget math and disclosure labels. This document defines checks; it does not claim browser testing was completed.



## Revision 2 — rendering and resource behavior

The import map pins `three` and the `three/addons/` prefix to Three.js 0.187.0 on jsDelivr. The scene module uses `RoundedBoxGeometry` for coach body edge treatment and standard Three.js meshes for glazing, mechanical details, wheels and trim. Both canvases size to their containers via `ResizeObserver`; pixel ratio is capped. Camera and bus drift stop when the page’s reduced-motion control is active, and system preference is honoured.

Runtime fallback: if the module import or WebGL context fails, the HTML and SVG illustration remain. For offline hosting, vendor the exact release and its required addon file locally, retain the license, and change the import map. Run on HTTPS or localhost and inspect browser console. Keep the renderer and geometry moderate for phones.



Three.js runtime guidance follows the [official installation manual](https://threejs.org/manual/pages/installation.html); the pinned package version is referenced in the import map and handoff notes. The [npm package page](https://www.npmjs.com/package/three) is the version reference.
## Revision 3 — comprehensive report coverage and corrected shop flow

This revision supersedes older notes that described the bus as entirely procedural or the shop menus as incomplete.

- About AL BECC is defined as **Business Excellence Communication Centre** and all before/after cases remain under About AL.
- Both supplied Word reports are represented in the website: summaries and structured panels plus expandable full text transcripts. Trim Line Stage 1–9 cards have activity and CTQ details; Tools has equipment and consumables.
- Shop 1 exposes Machine Shop equipment, Frame Assembly’s five stages, Structure Line’s five reported beats, and Panel Line’s seven reported beats.
- Shop 2 is **Chassis Assembly → Paint Line → Trim Line**. Chassis has eight listed beats; Paint has preparation 01/02, robotic booth, baking oven, cooling booth and manual top-coat booth; Trim links to all nine report cards.
- Shop 3 exposes VTS’s four listed stages.
- The separate Shop 1→Shop 2→Shop 3 scroll narrative retains its pinned bus and calls out each live operation while stage cards, camera positions and scan cues change.
- The runtime attempts a pinned generic CC0 low-floor bus from tevy.dev. It is not an Ashok Leyland model and makes no OEM representation. A procedural Three.js model and HTML/SVG illustrations remain fallbacks. External model loading needs network access and may be blocked by a hosting policy.
- The provided `http://127.0.0.1:8765/index.html#department` URL is the current local website route; it did not point to a separate downloadable model file. For a plant-specific faithful bus, replace the generic model only after obtaining an approved Ashok Leyland 3D asset.
- Source-board figures and product names remain observations pending mentor/current-SOP validation. The site is not an operating manual.
### Current model packaging correction

The runtime now loads `city-bus-cc0.glb` from the website folder. It is a locally bundled copy of tevy.dev’s pinned v1 generic low-floor bus, released CC0. This removes cross-origin dependence during normal rendering. It is still a generic city bus, not an Ashok Leyland model; the page links the asset source and license. Keep this binary beside `index.html` and `scene3d.js` in deployment.
### Local binary dependencies

Deployment must include `city-bus-cc0.glb` and the complete `basis/` directory. The Basis transcoder matches Three.js 0.187.0 and decodes the model’s KTX2 textures; Meshopt decoding uses Three.js’s matching addon import. License/source notes are in `10-Third-Party-Notices.md`.

## Revision 4 — scroll-driven installed parts

The procedural Three.js coach includes separately animated window panes and six seat assemblies. In My Department Stage 2, the panes begin outside their openings and travel into the glazing frames in a staggered sequence. At Stage 7, the seats descend from above the roof line into the cabin and settle upright. Component positions are derived from the active stage, preserving correct reverse-scroll behavior. In Other Departments, glazing and seating appear with the Shop 2 Trim Line beat. Keep animation frame work proportional to visible scenes and honor reduced-motion mode. The existing mobile CSS targets compact navigation, readable foreground cards, single-column details and small-phone rack layout.

The scene remains an educational approximation built from simple geometry and a generic CC0 city-bus asset. It is not a photorealistic Ashok Leyland bus or a validated assembly simulation. For a realistic plant-specific visualization, supply an approved high-detail bus asset and station-approved component geometry; retain the same stage data contract and safety caveats.

## Revision 5 — progressive animation and rendering cost

The My Department scene derives window position from the active Stage 2 card’s normalized scroll progress and seat position from Stage 7 progress. Other Departments installs those parts at its Trim Line beat. Component motion uses an exponential spring with a short settle, so scroll reversals remain deterministic. The six seat target positions preserve the previous longitudinal arrangement. Camera yaw and position use exponential easing without idle oscillation.

Both Three.js render loops now skip rendering while their visual is outside a small intersection margin. At widths up to 680 px, renderer antialiasing is off, pixel ratio is capped at 1.1 and dynamic shadows are disabled. Wider screens cap pixel ratio at 1.4. Reduced motion skips component and camera interpolation while preserving stage-specific final positions. These are rendering optimizations, not guarantees of performance on every device; verify on representative phones and throttle network/device conditions before final deployment.
