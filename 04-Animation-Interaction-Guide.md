# Animation and Interaction Guide

## Purpose
Treat scrolling as the timeline for two different manufacturing stories. The camera and installed components follow the reader’s scroll position; they do not play independently. At any scroll position, the active operation, caption and bus state must agree. Scrolling up reverses the sequence cleanly.

## Scene A — My Department: Trim Line

A single full-viewport bus visual stays pinned as the reader moves through foreground stage cards 1–9. The visual spans the page width and fills the view behind each card. Cards use opaque/translucent black backing so copy remains readable over the bus. Release the pinned scene after Stage 9 and its end note.

Each stage has four beats: arrive at station; camera changes to expose the operation; component/virtual action animates onto the bus; check/caption holds for reading. Component layers are cumulative where appropriate. Use easing for arrival and a brief settle. Keep the reading hold independent from animation timing.

| Stage | Camera | Virtual operation cue |
|---|---|---|
| 1 | Side harness route → overhead floor | Roof fades; PPE illustrated worker applies generic adhesive; short illustrative timer; vinyl rolls/presses; visual bubble check |
| 2 | Side/three-quarter window | Insulation appears in body sections; adhesive bead draws; glass seats against opening |
| 3 | Interior cutaway | Roof/side panels, dome and profiles assemble; mirror appears |
| 4 | Front/three-quarter | Door swings; driver and emergency accessories appear in their zones |
| 5 | Interior cabin | Hatrack, guard rail, dashboard and partitions assemble around view |
| 6 | Front then rear | Hatch/switch/lamps appear; windshield lowers into place; VIN label appears |
| 7 | Overhead | Seat rows appear in sequence; belts and wheelchair lifter appear as separate pieces |
| 8 | Under-pit then front | Wiper linkage moves without fouling; headlamp beams align |
| 9 | Front-facing | Lamps illuminate; wipers sweep and park; mark as final checkpoint after eight physical stages |

Stage 1 requires careful wording: source board calls the adhesive Fevicol SP-05; verify if this is Fevicol SP-5 before showing product packaging. The report states 10–15 minute flash-up; a few seconds of animation must carry an “illustrative time compression” label. Do not show a specific spray gun, nozzle, coat thickness or work direction absent from source evidence. This is an educational process visualization, not an operating procedure.

## Scene B — Other Departments

Use its own full-screen pinned bus, camera states, progress caption and cumulative part layers. Foreground copy advances through the story. Opening beats are Shop 1 component preparation, frame assembly, structure and panels; then Shop 2 Chassis Assembly → Paint Line → Trim Line; then Shop 3 VTS and the road-ready ending.

After the completed bus state, the narrative settles/collapses and the Shop 1, Shop 2 and Shop 3 dropdowns appear. Each dropdown opens to departments; each department exposes its supplied stages/machine list. Use purpose-specific micro-scenes where useful: laser/cut path, drill spindle, shear stroke, cubing fixture close, roll forming, press-brake fold, tube cut/bend, frame alignment, panel attachment, paint sweep/oven shimmer, and VTS measurement graphics. Never imply undocumented plant routing or machine control settings.

## Motion implementation

- Observe foreground cards with IntersectionObserver or normalized section progress.
- Map the active item to named camera state and part set; clamp progress and update only on state change.
- Camera classes: `top`, `side`, `threequarter`, `interior`, `front`, `pit`. Keep rotations restrained to avoid disorientation.
- Use CSS/SVG transforms and opacity; avoid layout animation. Pause non-visible decorative loops.
- On resize/orientation change, re-evaluate the active card and scene bounds.
- `prefers-reduced-motion`, visible Motion control and Skip controls are all supported. Skip advances to the final stage/build card while retaining all copy. Reduced mode uses static views and stage highlights.
- Provide captions/text for every visual operation. Do not depend on sound or color alone.

## Review loop

Capture screen recordings/screenshots at the start, midpoint and end of both scenes. Review alignment, scroll direction, reading time, camera clarity, reduced-motion behavior and phone layout. Fix the highest-impact issue, recheck the affected scene, then repeat the loop before handoff.


## Revision 2 — camera choreography and reveal map

The current 3D module creates a rounded coach body, dark panoramic glazing, wheels, chassis rails, cross-members, engine, EATS/traction motor, coolant components, battery, steering, driveline, fuel tank, seats, aisle and trim. The Other Departments state reveals body structure and panels first, then the chassis and mechanical assembly at Shop 2 beat 5, paint at beat 6, cabin trim at beat 7, VTS framing at beat 8 and road framing at beat 9. Review visibility at every threshold so the correct system appears only when its beat is active.

Use a high overhead view for Stage 1 work. Move into an interior view when cabin fitment is discussed, a front view for lamp/electrical checkpoints, and a low underbody view for the final trim/quality inspection where appropriate. Keep movement smooth, not rapid, and stop drift when reduced-motion is active. Controls and copy must remain usable when the 3D module fails.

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

## Revision 4 — visible component installation and phone layout

### Build animation behavior

The Trim Line 3D scene now stages individual glazing panes outside the coach envelope, animates each pane toward its window frame during Stage 2, and settles each pane into its opening with a small alignment rotation. During Stage 7, six seat assemblies descend from above the roof line into the cabin in a staggered sequence and settle upright. These operations are tied to the active scroll stage, so scrolling backward reverses the assembly. The components remain visible after their stage is complete. Camera and body orientation continue to move toward the stage camera pose; rotation is supporting choreography, not the only operation cue.

The same glazing and seat installation cues appear in the Other Departments bus build at its Shop 2 Trim Line beat. Operation labels and written stage details remain the authoritative explanation of each step. The animation compresses installation time and is illustrative; it does not show every fastener, worker action, jig or approved station sequence.

### Phone readability

Below 680 px, navigation controls shrink without reducing tap target height for stage buttons. Foreground cards use the full available width and sit low in the visual viewport, while the sticky scene remains visible above them. Body and card copy use fluid minimum sizes, long transcripts wrap, and grids collapse to one column. Below 380 px, the learning tool rack also becomes one column. Keep horizontal overflow absent and verify keyboard focus remains visible.

### My Learnings tool rack

A compact learning rack names Sika Cleaner 011, Sika Primer 207, Sikaflex 263 Black, Sika 258 EP Black, Fevicol SP-05 / SP-5 (source-board spelling requires confirmation), a rivet gun and a torque wrench. It summarizes each item’s reported purpose and keeps SDS/PPE/current SOP language visible. The rack must not become a chemical handling procedure or claim an unverified exact brand variant.

## Revision 5 — continuous scroll progress and lower-latency motion

Window installation at My Department Stage 2 and the Other Departments Trim Line beat now follows continuous scroll progress inside the active card. Seats retain the original six-seat longitudinal row geometry; at My Department Stage 7 they descend into the cabin with staggered offsets, then settle at their original seat coordinates. The 3D module springs components toward the scroll-derived position; reverse scrolling reverses installation. Camera travel uses eased interpolation with no idle yaw wobble. Each scene pauses rendering while outside the viewport, and compact devices use a lower pixel ratio, disable canvas antialiasing and omit dynamic shadows to reduce load.

Keep the visual inspection loop focused on timing: component motion should start near the beginning of the card, be legible through its middle, and finish before the next stage. Check reverse scrolling, direct stage-button jumps, slow scroll and fast scroll on both scenes. Do not add an independent autoplay clock.
