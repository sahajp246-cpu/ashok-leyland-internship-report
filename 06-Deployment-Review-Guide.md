# Deployment and Review Guide

## Current handoff state
The deliverable is a static website prototype. Serve the `outputs` folder on HTTP(S) and open the served `index.html` in a modern browser. The Three.js module is loaded through an import map from jsDelivr; a direct `file://` open may block it. The current browser preview was not inspected through the in-app browser because that browser blocks local-file navigation. JavaScript syntax was checked with the bundled Node runtime. Do not describe the site as production-tested or public/live.

## Iterative review loop
1. Build the requested change.
2. Preview the page at desktop and phone widths.
3. Compare it with the PRD and supplied reports/photos.
4. List mismatches and fix the highest-impact one.
5. Recheck that scene and one adjacent state.
6. Repeat until the scene, copy, fallback and source notes agree.

## Publication gate
The user asked for a live website, but no hosting provider/repository/domain or deployment access was supplied. Do not publish to an assumed account. Before a public URL: choose the owner-controlled static host, approve the final report/plant content with the mentor, clear board photos and internal metrics, validate all links and accessibility, and confirm the audience. Then deploy the static files, open the resulting production URL on desktop/mobile, and verify the deployment matches the local artifact.

## Pre-release checks
- Confirm BECC expansion, plant-photo use, report-derived metrics and internal board disclosures.
- Confirm Fevicol product spelling and exact process illustration; validate CTQ values with current station SOP.
- Confirm Stage 4/5 CTQ discrepancy, 1S/2S term, EATS wording, Alwar example, shop sequence and paint settings.
- Keyboard, reduced motion, 360 px, 200% zoom, reverse scroll, all camera states and all department dropdowns.
- Check OEE/OOE/TEEP demo calculations; keep hypothetical labels visible.
- Save offline copy and screen recording for final presentation.


## Revision 2 · 3D and sequence-specific review

- Confirm Shop 2 order everywhere: Chassis Assembly → Paint Line → Trim Line. Shop 3 VTS follows.
- At build beat 5, verify chassis and wheels appear before engine/EATS, coolant/radiator, battery, steering, tank and driveline groups. Tank is labelled model-dependent.
- Verify beat 6 reveals paint finish, beat 7 reveals glazing/cabin trim, beat 8 is VTS, and beat 9 is completion/road exit.
- Verify Trim Line’s separate pinned scene starts overhead and advances to front, interior and underbody camera states.
- Test with CDN blocked and with WebGL unavailable; fallback remains visible and all content is readable.
- Serve at HTTP(S), check console for module/runtime errors, and check each scene at 360 px and desktop widths.
- Public host remains unspecified. Do not claim publication until an owner-controlled destination is supplied and production URL is verified.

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
