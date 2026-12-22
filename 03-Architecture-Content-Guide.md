# Architecture and Content Guide

## Information architecture

```text
Landing / Home
├─ About AL
│  ├─ official Lucknow context and observed highlights
│  └─ BECC before/after improvement case file
├─ My Department: Trim Line
│  ├─ full-screen pinned bus + foreground stages 1–9
│  ├─ tools, CTQs, source notes
│  └─ Quality Gate → Shower Test → PDI → handover
├─ My Learnings
│  ├─ ALPS and visual management
│  ├─ Kaizen and 5S
│  └─ OEE / OOE / TEEP teaching model
└─ Other Departments
   ├─ independent full-screen pinned build scene
   └─ after completion: Shop 1 / Shop 2 / Shop 3 disclosures
```

## Rendering architecture

```text
Semantic shell and persistent navigation
 ├─ Report content data + source/provenance ledger
 ├─ About AL/BECC card renderer
 ├─ Trim controller: scroll → active stage → camera + operation layers
 │    └─ foreground stage cards and jump controls
 ├─ Other-department controller: scroll → shop build → camera/layers
 │    └─ foreground build cards → completed-bus state → shop disclosures
 ├─ Learning components and illustrative calculations
 └─ Motion/accessibility adapter and static fallback
```

The two scroll scenes keep separate state, camera mapping and layer sets. The bus visual pins behind every card in the relevant scene and releases after that scene ends. User-facing copy and source labels remain outside the vector artwork so the full story remains readable without animation.

## Department and machine content

- Shop 1: Machine Shop, Frame Assembly, Structure Line, Panel Line.
- Shop 2: Chassis Assembly Line → Paint Line → Trim Line.
- Shop 3: VTS Shop.
- Machine Shop: CNC plywood cutting, CNC fiber laser, vertical drilling, shearing, CNC cubing fixture, roll forming, CNC press brake, roof/shoulder panel forming, 3-roller bending, tube cutting, single-axis tube bending.
- Frame Assembly: flitch matching; cross members/valves/brackets; remaining cross members/radiator and engine brackets/L clamps; remaining work/VIN; air tank/torquing.
- Panel Line: stretch/mudguard; wiring/wiper/skirt; roof-centre/flap door; front/rear FRP; bumper/plywood/outer; beading/bezels/driver/emergency doors.
- Structure Line: shell add-ons, wheel hump, passenger footstep, alignment/grinding.
- Chassis: axle; EATS/traction motor; steering/drag link/battery; engine/CSO/radiator; FES/chiller/cowl/UJ; prop shaft/greasing/fluids; ECOS/wheels; flashing/troubleshooting; offtrack.
- Paint: two prep stages, robotic paint, bake, cooling, manual top coat. Reported temperatures/times are pending mentor validation.
- Trim: Stage 1–9 detail is in the PRD.
- VTS: air leak/alignment; lock-to-lock/smoke; MBT/ABS; chassis PDI/quality gate.

The supplied inventory places Chassis Assembly under Shop 2. Preserve that classification and route through chassis assembly before paint, trim and Shop 3 VTS. Shop 1 has machine, frame, structure and panel processes.

## BECC content model

All before/after cases from both reports appear under About AL. Do not show a project-count badge. Each case states problem, change, source-backed result or “no measured outcome supplied”, proposed category and location. Trim Line cases also connect to My Department. The Alwar pedestal case is a cross-plant example. Kaizen categories are proposed mappings, not source-recorded labels.

## My Learnings content model

ALPS five pillars and indicator families; Q/C/D/M Kaizen; each of the five S; continuous improvement engineering loop; OEE/OOE/TEEP denominator explanations; hypothetical calculator; values-board themes. Internal values/targets stay hidden pending approval.

## Source and review ledger

1. Supplied PRD PDF: desired product structure and interactions.
2. Supplied Trim Line report: station sequence, board-derived checks, tools, Trim Line cases, ALPS/department lists.
3. Supplied additional-project report: additional improvement cases/categories.
4. Three supplied plant-board photographs: displayed context, values and quality-architecture information; not independent proof of every printed claim.
5. Ashok Leyland official plant announcement and manufacturing page for public company context.
6. OEE.com FAQ and TEEP page for OEE/TEEP definitions; OEE Academy OOE terminology note. OOE definitions vary by organization; show the denominator.

## Iterative content/engineering loop

Observe → define → baseline → analyze → countermeasure → safe trial → compare evidence → standardize/train → sustain → repeat. Keep outcome claims tied to source evidence. For website engineering: build → preview → compare with source/PRD → refine → review again.

Metric references: OEE.com FAQ (https://www.oee.com/faq/), OEE.com TEEP (https://www.oee.com/teep/), and OEE Academy OOE time-base note (https://oee.academy/oee-standard/effectiveness-definition/oee-effectiveness-issues/). OOE definitions vary; state the denominator. Public plant context: Ashok Leyland Lucknow release (https://www.ashokleyland.com/in/pressrelease/ashok-leyland-inaugurates-greenfield-factory-in-lucknow-focused-on-clean-mobility) and manufacturing overview (https://www.ashokleyland.com/in/manufacturing).


## Revision 2 — stage-to-model mapping

Trim story: overhead Stage 1; three-quarter Stage 2; interior Stage 3; front Stage 4; interior Stage 5; front Stage 6; overhead Stage 7; underbody Stage 8; front Stage 9. The scene canvas is decorative, while stage text, source notes, links and buttons are semantic HTML.

Other Departments: Shop 1 beats 1–4; Shop 2 beats 5–7 in the corrected order (Chassis Assembly, Paint, Trim); Shop 3 beat 8 (VTS); beat 9 completes and presents the menus. Model groups are toggled by scroll state. The page’s old SVG bus remains a fallback beneath each canvas. Fuel tank display is marked configuration-dependent pending mentor confirmation.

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

