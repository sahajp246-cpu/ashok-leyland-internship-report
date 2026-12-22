# Implementation Blueprint — Ashok Leyland Internship Experience

**Purpose:** an end-to-end handoff so a front-end developer or coding agent can build, review and deploy the report website without guessing. The site is an educational presentation, not an official product or shop-floor work instruction.

## 1. Information architecture

1. Landing page with report title and internship context.
2. About AL: plant context, values and purpose from supplied photos. Nest BECC, all projects and My Learnings under this section, as requested.
3. My Department / Trim Line: pinned full-screen 3D bus, foreground Stage 1–9 cards, camera changes and operation reveal.
4. Other Departments: separate pinned bus story through Shop 1, Shop 2, Shop 3 and a road-ready ending.
5. After the bus completes, settle/collapse the story and show three shop dropdowns. Each expands to departments and then reported stages or machines.
6. BECC: before/after cases with problem, countermeasure and evidence-bound result. Do not show a project-count headline.
7. My Learnings: Kaizen/PDCA, 5S, OEE, OOE, TEEP, ALPS/quality/safety.
8. Sources and closing notes.

## 2. Required process sequence

### My Department — Trim Line

Stages 1–8 are the physical assembly stages in the supplied Trim Line report. Stage 9 is a final electrical/lamp/wiper checkpoint, not a ninth physical assembly stage. Start Stage 1 with overhead camera framing and an illustrative worker applying SP5 adhesive and positioning the vinyl mat. Continue source-backed operations through changes in camera and cumulative bus state. Make card text and stage controls readable with motion disabled.

### Other Departments — independent build story

| Beat | Department | Dimensional scene change |
|---|---|---|
| 1 | Shop 1 Machine Shop | Prepared sheet, tube and plywood components; initial frame members |
| 2 | Shop 1 Frame Assembly | Cross-members and brackets form rolling foundation |
| 3 | Shop 1 Structure Line | Shell members, wheel humps and footsteps form body structure |
| 4 | Shop 1 Panel Line | Roof and panels enclose the structure |
| 5 | Shop 2 Chassis Assembly | Chassis, axles/wheels, engine, EATS/traction motor, cooling, steering, battery, tank and driveline reveal |
| 6 | Shop 2 Paint Line | Prep, robotic booth, bake/cool and top coat change the body finish |
| 7 | Shop 2 Trim Line | Glazing, cabin and interior trim appear |
| 8 | Shop 3 VTS | Front/measurement camera; tests and release gate |
| 9 | Completion | Bus exits toward road; story settles and shop menus appear |

**Sequence correction:** Shop 2 is Chassis Assembly → Paint Line → Trim Line. Shop 3 VTS follows. The supplied inventory assigns Chassis Assembly to Shop 2. A fuel tank is configuration-dependent; label “where applicable” until the mentor confirms the vehicle model.

## 3. Three.js runtime and scene contract

`index.html` contains the content, import map, scroll cards and fallback illustrations. `scene3d.js` creates two scenes. The import map pins Three.js 0.187.0 on jsDelivr. Serve the site on HTTP(S), because module imports/import maps may not work from `file://`. An offline deployment can vendor the pinned module after checking its license, then point the import map to the local file.

Build a procedural coach with a long body, panoramic glazing, front fascia, door, roof/skylight, mirrors, bumpers, lamps, tyres/hubs, seats and aisle. Make chassis rails/cross-members, axles, engine, EATS/traction motor, radiator and coolant reservoir, battery, steering, prop shaft and fuel tank distinct meshes/groups. Use monochrome physical/standard materials, key/fill/rim lighting, moderate soft shadows and a gridded floor. Do not use invented logo or claim CAD accuracy.

Group state: `body`, `chassis`, `mechanical`, `trim`, `wheels`, `paint finish`. Scroll functions `window.updateThreeTrim(stage)` and `window.updateThreeBuild(step)` toggle states and camera. Build step 5 reveals assembled chassis and major mechanical groups; step 6 changes finish; step 7 reveals trim; step 8 frames VTS; step 9 moves toward road view. Camera poses: overhead, three-quarter, side, interior, front, underbody and road. Smoothly interpolate camera and target; do not cover foreground text.

Cap device pixel ratio around 1.5–1.6; use `ResizeObserver`, moderate shadow-map size and no costly postprocessing. Respect reduced-motion. Decorative canvas gets `aria-hidden=true`; all content and controls remain in HTML. If WebGL or CDN fails, leave the SVG fallback and readable captions visible. Include a short fallback note if practical.

## 4. Content evidence rules

Supplied reports/photos are primary. Web research may clarify general ideas but must not silently replace plant evidence. Separate “report states”, “illustration”, and “mentor verify”. Do not invent savings, times, rates, or causes. Keep EATS, CSO, FES, UJ and ECOS terms as sourced; expand only when the report or mentor confirms. Reported paint settings and cooling dwell require current SOP validation. Keep Alwar pedestal pre-fitment tagged as a cross-plant example.

Shop 1: Machine Shop, Frame Assembly, Structure Line, Panel Line. Machine inventory: CNC plywood, CNC fiber laser, vertical drilling, shearing, CNC cubing fixture, roll forming, CNC press brake, roof/shoulder forming, 3-roller bending, tube cutting and single-axis tube bending. Shop 2: Chassis Assembly, Paint, Trim. Shop 3: VTS.

## 5. Learnings

- Kaizen loop: observe → define current condition/baseline → analyze cause → choose countermeasure → trial safely → compare evidence → standardize/train → sustain/measure → repeat.
- 5S: Sort, Set in order, Shine, Standardize, Sustain.
- OEE: Availability × Performance × Quality.
- OOE: identify the chosen time denominator; definitions vary, so do not present a single equation as universal.
- TEEP: OEE × utilization/loading factor across calendar time.
- KPI widget values are examples only and must say they are illustrative, not plant figures.
- Relate cases to quality, cost, delivery, morale, safety or 5S only when the supplied evidence supports the mapping.

## 6. Visual and interaction rules

Black and white industrial grid, restrained type, high contrast, full-bleed pinned canvas, dark translucent foreground cards, concise captions. Motion follows scroll stage. Add skip-scene links, keyboard stage buttons, visible focus, semantic `<details>`, accessible mobile layout and reduced-motion. Do not hide essential details behind hover. The two scroll experiences are separate, not one continuous set of controls.

## 7. Build and deployment

1. Keep `index.html` and `scene3d.js` together.
2. Serve outputs over HTTP(S); ensure the CDN is reachable or vendor the pinned module for offline hosting.
3. Inspect desktop and phone: both scroll scenes, every camera, each reveal, all dropdowns, keyboard controls, reduced motion and SVG fallback.
4. Publish to an owner-specified static host, then inspect the production URL. No hosting destination or credentials are in this package, so do not claim public deployment yet.

## 8. Completion checklist

- [ ] BECC and all reported improvement cases are nested under About AL.
- [ ] Trim stages 1–9 are present; 9 is a checkpoint.
- [ ] Stage 1 overhead scene includes worker, SP5 and vinyl mat.
- [ ] Both pages have independent pinned 3D scenes.
- [ ] Shop 2 sequence is chassis assembly → paint → trim; Shop 3 VTS follows.
- [ ] The Shop 2 chassis scene visibly shows engine/EATS, cooling, steering, tank where applicable, battery and driveline.
- [ ] Machine inventory and uses are present.
- [ ] Shop dropdowns appear after the completed bus.
- [ ] Source uncertainty is labelled; no unsupported outcomes are invented.
- [ ] Mobile, keyboard, reduced-motion and failed-WebGL fallback are usable.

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
