# Product Requirements Document — Sahaj’s Interactive Internship Report

**Version:** 2.0 · **Purpose:** final internship report as a responsive website  
**Author:** Sahaj Pharkya · Winter internship: 7 Dec 2026–6 Jan 2027  
**Content basis:** supplied internship PRD, Trim Line report, additional improvement report, and three plant-board photographs. **Deployment status:** local static prototype; public release awaits mentor and hosting approval.

## 1. Product outcome

Present the internship as a guided, interactive plant visit. Readers should understand the Lucknow plant context, observe the Trim Line’s progression, see how operations add to a bus, explore other departments from Shop 1 through Shop 3, and review before/after improvements. Motion must explain the report and never hide the report.

### Audience and success measures
- Academic evaluator is primary; mentor and classmates are secondary.
- A reader can get the main story within five minutes and open details when useful.
- All core information works on phone and desktop, with keyboard, touch, pointer and reduced-motion use.
- All reported improvement cases appear under About AL’s BECC dropdown; Trim Line cases link conceptually to My Department.
- All figures and process claims carry appropriate source/confirmation context. No guessed outcome or KPI is stated as measured fact.

## 2. Product rules

1. **About AL owns BECC.** BECC is a nested dropdown inside About AL; it is not a separate tab or top-level section. Preserve “BECC” as supplied until the official expansion is confirmed.
2. **Two separate scroll experiences.** My Department is the Trim Line Stage 1–9 story with foreground cards and an evolving pinned 3D bus. Other Departments starts in Shop 1 with component preparation, frame, structure and panels; continues in Shop 2 through Chassis Assembly → Paint Line → Trim Line; then reaches Shop 3 VTS, completion and three shop dropdowns.
3. **Stages are not shops.** My Department has eight physical assembly stages and a Stage 9 final checkpoint according to the supplied report. Stage 9 is not represented as a ninth physical assembly station.
4. **Illustration is not SOP.** Bus actions and exact values are educational visuals, never instructions to perform plant work. The site says to follow current approved SOPs.
5. **Evidence labels.** Distinguish supplied internship observations, official company statements, illustrative/inferred sequence, and mentor confirmation pending.
6. **Public deployment gate.** Confirm mentor approval for public hosting, plant photos, product information and internal figures before deployment.

## 3. Site structure

### Header and landing
Sticky navigation: About AL, My Department, My Learnings, Other Departments; report title/home; motion toggle; progress indicator. Mobile navigation is button-operated. Landing shows blueprint bus drawing, title, student/internship details and Enter the plant CTA. Keep the animation short and skippable.

### About AL
Company and Lucknow context; observed plant technology cards (MPAS, AMR, report-noted IoT-enabled chassis line, CNC plywood/metal cutting, electric heat stretching, robotic paint, AR, CNC cubing fixture); optional material explorer; nested **BECC · Before & After Improvements** dropdown with the reported improvements, filters, category tags and short before/after explanations. Use source labels. Avoid unsupported superlatives and do not publish confidential board details without clearance.

### My Department: Trim Line
Intro and report-derived capacity notes if approved. Main immersive scene: full-viewport pinned bus backdrop across the complete stage story, with foreground stage panels over a high-contrast translucent black grid panel. At each stage, update caption, stage counter, bus rotation, named camera pose, newly visible part and virtual operation state. Camera vocabulary includes overhead, side, three-quarter, interior cutaway, front-facing and under-pit views. Animate each supported component arriving, seating/fastening and checking. Stage selector jumps to stages. The bus changes reversibly with scroll; no independent time playback required. On phone, the bus sits above the text card and uses simpler discrete poses.

| Stage | Supplied report summary | Visual cue |
|---|---|---|
| 1 | Initial fitments, wire routing, vinyl flooring, lamps and related items | Side harness view then top-down floor; illustrated person applies adhesive and lays/presses vinyl |
| 2 | Glass, NVH insulation and floor/service components | Glass/bead appear; camera turns to window area |
| 3 | Interior panels, domes, profiles and mirrors | Cutaway reveals roof/side layers |
| 4 | Doors, driver area and emergency accessories | Doors swing; show driver-area zone |
| 5 | Hatrack, dashboard and partitions | Cabin fixtures assemble inside |
| 6 | Roof hatch, switches, lamps, windshields and VIN plate | Front/rear-facing camera and glass placement |
| 7 | Seats, belts, wheelchair lifter and identification | Overhead view; seats appear row by row |
| 8 | Wiper kit, headlamp alignment, bezel and under-pit work | Front/pit views and alignment beams |
| 9 | Final electrical, lamp and wiper CTQ check | Lamps and wipers function; clearly call it final checkpoint |

Stage 1 detail: top-view camera, roof fades/hides, illustrated worker with appropriate PPE applies Fevicol SP-05/SP-5 as a generic visual, short compressed illustrative timer (label it illustrative), mat unrolls and is pressed, visual bubble check, then return to side view. Do not invent applicator or technique. Report says 10–15 minute flash-up; exact product spelling and current instructions need validation. Do not make the animation duration look like real flash-up time.

Stage detail includes activities, source-derived checks and inspection method when confirmed, “why it matters”, and source note. Present numbers only as report/board-recorded pending approval. Show tools/consumables with function and safe-use caveat. After Stage 9 show Quality Gate → Shower Test → PDI → handover.

### My Learnings
ALPS pillars (Safe Workplace, Quality Culture, Cost Innovation, Agile Delivery, Empowered Teams); Kaizen categories (Q, C, D, M, 5S); visual management; safety/quality; student reflection. Only show internal KPI values if approved. Include the five ALPS pillars and report-listed measures; explain Q/C/D/M Kaizen and all five 5S steps; add an illustrative OEE/OOE/TEEP calculator with no plant data. Include values-board themes Innovation, Agility, Trust, Customer Centricity and Partnership.

### Other Departments
Independent scroll scene. Foreground build cards explain each step while a second pinned 3D bus changes its visible structure and systems. Start with Shop 1 Machine Shop components, Frame Assembly, Structure Line and Panel Line; continue through Shop 2 Chassis Assembly → Paint → Trim; end with Shop 3 VTS tests and the road-ready ending. After completion the build narrative settles and reveals Shop 1, Shop 2 and Shop 3 dropdowns. Each expands to departments and reported stages or machines.

- **Shop 1:** Machine Shop; Frame Assembly; Structure Line; Panel Line. Source report lists these departments here. The opening animation may depict the foundational chassis being established at Shop 1 per the requested story, but this is illustrative.
- **Shop 2:** Chassis Assembly Line (axles, EATS/traction motor, steering, engine, radiator/cooling, driveline, battery, wheels and configuration-dependent fuel tank); Paint Line; Trim Line (link to My Department). Sequence is Chassis Assembly → Paint → Trim.
- **Shop 3:** VTS Shop (air leak/wheel alignment; lock-to-lock/smoke; MBT/ABS calibration; chassis PDI/quality gate).

Machine cards: name, general use and small loop/pose (CNC cut, drill, shear, cubing fixture, roll form, press brake, panel form, bend/cut tube). Treat uses as general draft where the report supplies only the machine name. Cubing fixture details in source report include 7–15 m bus range and setup under 20 min; confirm before publication.

## 4. BECC register and proposed classification

Kaizen categories below are a proposal for sorting, not source-recorded classifications. Primary categories should be displayed first; mark all proposed and mentor-confirm. Do not infer KPI or ALPS pillar links.

| Project | Before → after | Proposed category | Note |
|---|---|---|---|
| Footstep cover | Footstep overspray/rework → reusable cover made from waste material | Q; C | Trim Line |
| Seat-rail GI panel | 12–14 mm manual seat-rail GI trimming → standardized panel/CNC program | C; Q | Trim Line |
| Hatrack jig | Overhead hatrack drilling → external pre-drilling jig | M; Q | Trim Line |
| Seat layout | Carry heavy seats for layout marking → lightweight template | M; D | Trim Line |
| Badge template | Uneven badge placement → in-house template | Q; D | Trim Line |
| Guard rail yield | Window guard tube yield about 77% → about 93% | C; Q | Trim Line; approximate values from report |
| Oil tray | Oil drips after filling → collection tray | C; 5S | Additional report |
| Harness routing | Loose/poorly routed ICE harness and hoses near prop shaft → added clips/clamps/straps | Q; M | Additional report |
| Trolley sorting | Mixed trolley materials → sorted/arranged practice | 5S | Source says 1S/2S; confirm term |
| Tagging trolley | Kneeling for tagging → stool-type trolley | M | Additional report |
| Pedestal pre-fit | Pedestal fitted on chassis with fall risk → pre-fitment | M; D | Alwar example; label cross-plant |
| Tank lifter | Tackle handling AdBlue/EATS tank, pinch risk → hydraulic lifter | M | Acronym/wording to confirm |

Each card includes before, after, category and plant/location qualifier. Do not add savings, cycle time, injury reduction, or KPI benefit unless the source provides it.

## 5. Visual and motion direction

Monochrome blueprint aesthetic: black canvas, white/grey grid, high-contrast bus, translucent black copy panels, off-white type and linework. Pair status text and icons; use no colored status state. Condensed heading font paired with readable body font. Distinct visual states for observed, official, illustrative and pending. Avoid unapproved corporate marks.

Scroll rules: stage cards remain readable; sticky bus changes pose and parts only at stable progress thresholds; updates are reversible; captions announce the stage; selectors offer direct access. Other Departments uses its own full-viewport pinned bus scene. The build progresses through Shop 1 component preparation, frame, structure and panels; Shop 2 chassis assembly, paint and trim; then Shop 3 VTS. After completion the build narrative collapses and Shop 1/2/3 controls appear. Each department expands to its reported operations or machines with purpose-specific motion. Reduced-motion or explicit toggle disables camera rotations/parallax and uses static diagrams with step highlights. Skip controls jump to the final stage/build state; reduced-motion mode switches to static views while retaining the cards. Sound off by default and optional only. Keep effects brief: paint wipe, subtle heat shimmer, VTS alignment cues, cutaway, Kaizen before/after. No effect may block text or control.

## 6. Accessibility, responsiveness and performance

Semantic landmarks; real buttons/details; accessible expanded states; Escape close; visible focus; keyboard stage selection; alt text for meaningful imagery; no colour-only status; useful contrast; 44 px touch targets; 200% zoom. Respect `prefers-reduced-motion`, provide visible motion toggle and skip scene. Animation failure/WebGL failure must preserve equivalent text. Mobile from 360 px; stacked scene; no horizontal page overflow. Animate transforms/opacity; lazy-load below-fold media; no autoplay audio. Target meaningful initial content under 3 seconds on documented mid-range mobile/connection.

## 7. Acceptance criteria

- About AL, My Department, My Learnings, Other Departments navigation works by keyboard/touch/pointer; BECC appears only nested under About AL.
- All reported improvement cases render and all before/after texts match the two supplied reports; categories are marked proposed.
- My Department foreground shows stages 1–9 in sequence while its background bus rotates and accumulates operations; stage 9 is explicitly final checkpoint. Direct stage navigation and reverse scroll work.
- Stage 1 uses requested top-down worker/adhesive/vinyl visual and clear illustrative/process caveat.
- Other Departments has an independent build animation, begins with Shop 1 base structure/chassis, ends at Shop 3 tests then completed bus/road cue, and only after that reveals three shop dropdowns.
- Every reported department and listed machine/stage is present in its proper shop. Overall order and machine uses are labelled where unverified.
- Reduced motion, skip, small-screen layout, keyboard access and animation-independent text are available.
- Mentor/publication gate blocks live public posting until content and hosting are approved.

### Learning and improvement content detail

- **Kaizen:** explain Q (quality), C (cost), D (delivery), M (morale/participation), and 5S. BECC classifications are proposed for learning, not source-recorded plant labels.
- **Engineering learning loop:** observe actual work; define the problem and baseline; analyze causes; propose a countermeasure; trial safely with operators/quality; compare evidence; standardize/train if effective; monitor sustainment; repeat. Each project follows problem → change → outcome/evidence. Where no result is supplied, say that no measured outcome was supplied. This is the website’s iterative learning method, not a claimed company proprietary process.
- **5S:** Seiri (Sort), Seiton (Set in Order), Seiso (Shine), Seiketsu (Standardize), Shitsuke (Sustain), with clear descriptions/examples. Do not expand the report’s “1S/2S” notation without confirmation.
- **OEE:** Availability × Performance × Quality against planned production time; show stop-time, speed and quality loss concepts.
- **OOE:** commonly uses an operating-time base broader than OEE; definitions differ. State the team’s denominator before comparing scores.
- **TEEP:** commonly OEE × Utilization, where Utilization = planned production time / all calendar time. Explain schedule losses alongside equipment losses.
- **ALPS:** Safety (Frequency Severity Index, EHS certification); Quality (DPV chassis/bus, ALVES, pre-sale warranty claims, IATF); Cost (conversion cost and project savings); Delivery (volume adherence, service level, model introduction, capacity); Empowered Teams (ALPS audit, Employee Satisfaction Index, Total Employee Involvement). Do not publish internal targets/results without approval.
- **Values board:** Innovation, Agility, Trust, Customer Centricity and Partnership, described as themes visible on the supplied image.

### Camera and virtual action sequence

Pin one full-screen background bus through the foreground stage sequence. Change camera state with each scroll step: Stage 1 overhead floor action; Stage 2 side/three-quarter glass; Stage 3 interior cutaway; Stage 4 front/door operation; Stage 5 interior assembly; Stage 6 front/rear glass; Stage 7 overhead seating; Stage 8 under-pit then front alignment; Stage 9 front-facing lamps/wiper function. Virtual part layers must appear, seat and receive an evidence-aligned check. Reverse scroll removes them and restores the previous view. Other Departments has a separate full-screen scene and component assembly motion. Reduced motion swaps camera travel for static view cards while preserving all content.
## 8. Open verification items

Mentor: publication and imagery approval; exact BECC expansion; Stage 4 activity vs Stage 5 CTQ discrepancy; Fevicol SP-05/SP-5 and correct animation; material name Sika 258 EP; current CTQ values; 1S/2S, EATS and acronyms; Alwar cross-plant inclusion; other-shop order; paint units/vehicle applicability; campus/institution naming. Keep unresolved claims visibly qualified.






## Revision 3 — reviewed scroll and assembly requirements

The Other Departments path is explicitly nine beats: four Shop 1 beats (Machine Shop, Frame Assembly, Structure Line, Panel Line), three Shop 2 beats (Chassis Assembly, Paint, Trim), a Shop 3 VTS beat and completion. Shop 2 sequence is Chassis Assembly → Paint → Trim. Counters and completion/skip targets must agree with this nine-beat model. Shop dropdowns appear after completion and preserve this order within Shop 2.

The interactive model is a procedural three-dimensional monochrome coach, with rounded body geometry and separate chassis, mechanical, trim, paint and wheel groups. Stage 5 adds the Shop 2 chassis and major assembly content, Stage 6 applies the paint state, Stage 7 reveals trim/cabin, Stage 8 frames VTS, and Stage 9 moves toward the road. The two scroll scenes remain independent. Procedural geometry communicates sequence; it is not an exact vehicle model. Retain HTML captions and SVG fallback.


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

