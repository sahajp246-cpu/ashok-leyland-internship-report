# Source Coverage and Change Log

## What changed in this revision

The earlier version prioritized the cinematic scroll and left several report lists hidden or missing. This revision makes the narrative and complete source material coexist: summaries stay readable while native disclosures contain the full detail.

## Trim Line coverage

- Stage 1: ESK roof wiring / grommets, Fevicol SP-05 as written in the report and SP5 Fevicol as specified by the user, vinyl, lamps, destination board and related fitments; reported 10–15 minute flash-up and appearance checks; destination-board bracket torque recorded as 25–30 Nm.
- Stage 2: glass, Sika Cleaner 011, Sika Primer 207, Sikaflex 263 Black, uniform 7 mm bead, 40 mm FR-grade NVH, service cover and mirror-related work; source flash-off/check details.
- Stage 3: ABS roof/side panels, domes/profiles, sealant, ORVM visibility and 25 Nm ± 2 Nm board value.
- Stage 4: driver/passenger/emergency doors, IRVM, visor, handle, fan, first-aid box, emergency hammer, toolbox and extinguisher; movement/lock checks. The report notes activity-sheet Stage 4 vs one CTQ board labelled Stage 5.
- Stage 5: hatrack, guard rail, dashboard, nacelle, FDSS, stanchion and partitions. Unknown torque is not invented.
- Stage 6: hatch/butyl, SOS, lamps, windshields, VIN and extinguisher; source bead/flash-off and identity checks.
- Stage 7: seats, belt, lifter, stickers and reflective tape; report values include wheelchair-lifter M10 75–85 Nm, driver-seat 38 Nm, belt 45–50 Nm, 280 mm seat-leg space and minimum 350 mm gangway. Values remain educational observations.
- Stage 8: wiper, headlamp alignment, bezel and under-pit work; report says there was no separate Stage 8 CTQ board.
- Stage 9: final fog/headlamp/electrical/wiper checkpoint after eight physical assembly stages.
- Downstream: Trim Quality Gate → Shower Test → PDI → final handover. Source says detailed checklists were not supplied.

Tools include cordless rivet gun, Cleaner 011, Primer 207, Sikaflex 263 Black, Sika 258 EP Black, torque wrench, applicator gun, lint-free cloth/applicator, measuring tape/scale, stopwatch and visual aids. Product handling is deferred to the approved SDS and plant SOP.

## Other-department coverage

### Shop 1

Machine Shop equipment: CNC plywood cutting, CNC fiber laser, vertical drilling, shearing, CNC cubing fixture, roll forming, CNC press brake, roof/shoulder panel forming, 3-roller bending, tube cutting and single-axis tube bending.

Frame Assembly: flitch matching; cross-members/valves/brackets; remaining cross-members/radiator and engine brackets/L clamps; remaining work/VIN; air tank/torquing.

Structure Line: shell add-on; shell plus wheel hump; shell add-on; shell plus passenger footstep; body alignment/grinding. Repeated generic source labels are retained.

Panel Line: stretch/mudguard; wiring/wiper/skirt; roof centre/flap door; front/rear FRP; bumper/plywood/outer; aluminium beading and FOP head/tail lamp bezel; driver/emergency doors.

### Shop 2

Chassis Assembly: axle; EATS/traction motor; steering box/drag link/battery; engine/CSO cable/radiator; FES/chiller/cowl/UJ; propeller shaft/greasing and reported filling; ECOS and wheels; flashing/troubleshooting. Acronyms retain report spelling and require plant confirmation. Fuel tank is shown only as configuration-dependent visualization wording, not a fixed report station operation.

Paint Line: Preparation 01; Preparation 02; robotic painting booth; Baking Oven 01; Cooling Booth 01; manual top-coat booth. The report board notes EV 55°C / 55 min, diesel 80°C / 30 min, and minimum 15 min cooling. These are observations only; current approved settings govern.

Trim Line routes to My Department’s nine detailed cards.

### Shop 3

VTS: Stage 01 Air Leak and Wheel Alignment; Stage 02 Lock to Lock and Smoke Test; Stage 03 MBT and ABS Calibration; Stage 04 Chassis PDI / Quality Gate. Test thresholds are absent from the source and are not fabricated.

## BECC project mapping

All before/after projects are in About AL’s BECC disclosure, including Trim Line projects (footstep paint cover, seat-rail panel standardization, hatrack pre-drilling jig, seat-layout template, badge template, guard-rail yield) and additional projects (oil tray, harness/hose routing, trolley segregation, tagging trolley, Alwar pedestal pre-fitment, hydraulic AdBlue/EATS tank lifter). Category mappings are editorial proposals and are labelled proposed. Reported yield values are approximate and not independently verified.

## 3D scene and interaction

The scene loads tevy.dev’s pinned v1 generic Low-Floor City Bus GLB, a 34,909-triangle/626 KB CC0 model, as a progressive enhancement. Source/license: [tevy Low-Floor City Bus](https://tevy.dev/models/city-bus). It is not an Ashok Leyland model and does not match a confirmed plant product/configuration. The local procedural Three.js coach, SVG layer art and text labels support fallback. Network/CORS/availability may affect the external asset; production should vendor an approved model locally if available and authorized.

Two separate scroll scenes exist. My Department has nine camera/operation states; Other Departments has nine build beats. Camera yaw targets change at each state. Other Departments changes a visible process HUD with each beat and leaves the shop disclosures open after bus completion. Text remains available if WebGL fails.

## Review checklist

- [ ] Confirm BECC phrase and project categories with mentor.
- [ ] Verify acronyms, station labels, tool/product naming and board figures against current approved plant records.
- [ ] Test direct HTTP route and browser console; confirm external GLB CORS/network behavior and fallback.
- [ ] Scroll forward/back through all nine states on each scene; confirm camera/operation/caption synchronization.
- [ ] Expand every Shop 1/2/3 department and full source transcript using keyboard and touch.
- [ ] Confirm mobile, keyboard navigation, reduced motion and no horizontal overflow.
- [ ] Secure approved Ashok Leyland 3D model and hosting rights if plant-specific fidelity is required.
- [ ] Choose an owner-controlled public hosting destination before making the report live.
### Current model packaging correction

The runtime now loads `city-bus-cc0.glb` from the website folder. It is a locally bundled copy of tevy.dev’s pinned v1 generic low-floor bus, released CC0. This removes cross-origin dependence during normal rendering. It is still a generic city bus, not an Ashok Leyland model; the page links the asset source and license. Keep this binary beside `index.html` and `scene3d.js` in deployment.
### Local binary dependencies

Deployment must include `city-bus-cc0.glb` and the complete `basis/` directory. The Basis transcoder matches Three.js 0.187.0 and decodes the model’s KTX2 textures; Meshopt decoding uses Three.js’s matching addon import. License/source notes are in `10-Third-Party-Notices.md`.

