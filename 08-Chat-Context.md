# Conversation Context and Decision Record

This handoff records user requirements and accepted project decisions for the next developer or AI coding agent. It contains no private internal reasoning.

## Intended outcome

Create a polished internship-report website suitable as a final academic submission, plus downloadable detailed Markdown documents explaining what to build and how. The user asked to eventually bring the site live; a public hosting target and access have not been supplied, so this output is a static deployable package, not a claimed public release.

## Visual and interaction requirements

- Black and white grid theme, professional and creative.
- A dimensional bus stays pinned in the background while foreground stage descriptions scroll.
- My Department has a Trim Line sequence with scroll-controlled camera changes: bird’s-eye/top, three-quarter, interior, front and other useful angles. Operations should visibly progress on the bus.
- Stage 1 overhead view shows a person applying SP5 Fevicol and sticking a vinyl mat (educational illustration).
- Other Departments uses a separate scroll story, showing bus construction and then a road-ready completion.
- After completion, reveal three dropdowns for Shop 1, Shop 2 and Shop 3. Expand each to departments, operations and equipment/machine purposes.
- Keep motion clean, readable, keyboard-accessible, mobile-friendly and reduced-motion aware.
- Make project files and detailed Markdown guides downloadable.

## Critical correction

The correct Shop 2 order is:

1. **Chassis Assembly Line**
2. **Paint Line**
3. **Trim Line**

Then **Shop 3 VTS**. The user explicitly asked where Chassis Assembly was and requested the scene show engine, EATS/traction motor, coolant/cooling, fuel tank and other component assemblies. This correction supersedes earlier draft text ordering Trim ahead of Paint or assigning a chassis foundation to Shop 1. The source inventory places Chassis Assembly in Shop 2. Fuel tank presence depends on vehicle configuration; label it “where applicable” until confirmed.

## Source package

- `Additional_Projects_Before_After_Report.docx`
- `Ashok_Leyland_Trim_Line_Detailed_Report.docx`
- `PRD Sahaj’s Report, an interactive internship website.pdf`
- Three supplied plant-board photographs (site highlights, values/purpose, and quality architecture)

Use those as primary evidence. Use web material for general concepts and current software guidance, not to overwrite plant-specific reports. Mark uncertainty and mentor-verification items.

## Content to retain

- Trim Line: eight physical assembly stages plus Stage 9 final electrical/lamp/wiper checkpoint. Do not describe Stage 9 as a ninth physical assembly station.
- Shop 1: Machine Shop, Frame Assembly, Structure Line, Panel Line. Machine list: CNC plywood cutting, CNC fiber laser, vertical drilling, shearing, CNC cubing fixture, roll forming, CNC press brake, roof/shoulder forming, 3-roller bending, tube cutting, single-axis tube bending.
- Shop 2: Chassis Assembly, Paint, Trim. Shop 3: VTS.
- Chassis assembly visuals should include axles/wheels, engine, EATS/traction motor, steering, radiator/coolant, battery, prop shaft and configuration-dependent fuel tank.
- Paint report includes prep steps, robotic booth, bake, cooling and manual top coat. Reported values require current SOP/model confirmation before being framed as current.
- All reported BECC projects remain under About AL; no project-count headline.
- Learning content: Kaizen/PDCA/loop engineering, 5S, OEE, OOE, TEEP and ALPS/quality/safety context.
- Preserve project outcome qualifiers and the cross-plant note for the Alwar pre-fitment case.

## Loop engineering explanation

Use a practical continuous-improvement loop: observe work → define the current condition/baseline → analyze causes → select a countermeasure → trial safely → compare evidence → standardize and train → sustain/measure → repeat. Call this an applied learning model unless the source defines it as a named company method.

## Technical decisions

- Three.js 0.187.0 is pinned using an import map; `scene3d.js` constructs procedural monochrome bus scenes.
- Run on HTTP(S); direct `file://` loading may block modules/import maps.
- Keep underlying SVG illustrations as fallback. The canvas is decorative; text and controls are HTML.
- Include reduced-motion and resize behavior; cap pixel ratio and keep geometry moderate.
- The procedural model is conceptual and should not be described as exact OEM CAD or a photographically accurate model.

## Deliverable map

- `index.html` — website
- `scene3d.js` — procedural Three.js scenes and camera choreography
- `00-START-HERE.md` — handoff index
- `01-PRD.md` — product requirements
- `02-TRD.md` — technical requirements
- `03-Architecture-Content-Guide.md` — structure and content ownership
- `04-Animation-Interaction-Guide.md` — camera, scroll and interaction guide
- `05-CSS-Visual-Guide.md` — visual system and responsive behavior
- `06-Deployment-Review-Guide.md` — serving, review and deployment checks
- `07-Implementation-Blueprint.md` — detailed step-by-step specification
- `08-Chat-Context.md` — this record

## Publishing boundary

The user requested a live website earlier. No owner-controlled host/repository/domain or publishing access was provided. Prepare the static package, but only claim it is live after a target is specified and the production URL is verified.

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
