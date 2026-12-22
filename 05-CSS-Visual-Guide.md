# CSS, Visual and Component Guide

## Visual theme

Strict black and white industrial grid. Use near-black backgrounds, a fine grey/white square grid, white bus geometry, greyscale depth panels, off-white copy, and a single grayscale emphasis hierarchy. Avoid saturated color accents. Status must include text/icon, not color alone. Do not use corporate logos without permission.

```css
:root {
  --bg: #050505;
  --surface: #0a0a0a;
  --surface-raised: #171717;
  --line: #555;
  --text: #f4f4f0;
  --muted: #bcbcbc;
  --signal: #fff;
  --content-max: 72.5rem;
  --page-gutter: clamp(1rem, 2vw, 1.375rem);
}
```

Grid is a static background texture, not a moving effect. Use 24–36 px cells, thin low-opacity lines, and no high-contrast moiré. The bus can use a white line-art shell with dark glazing and subtle grey shading. Keep the stage caption concise and readable.

## Full-screen composition

Both the Trim Line and Other Departments scenes use a full-bleed, full-viewport sticky bus visual. It remains pinned while its foreground cards scroll across the entire sequence. Give the scene visual a clear stacking order: grid/floor, bus shell, operation layer, worker/tools, camera label, foreground card. Cards use a black backing with enough opacity for comfortable reading. Never reduce text contrast to reveal the bus artwork.

At wide widths, foreground stage cards sit to the left/center over the scene while the bus remains legible behind them. At narrow widths, maintain the pinned scene but move cards to a readable lower/central overlay and simplify camera movement. Test the start and release boundaries to prevent a jump or horizontal overflow.

## Typography and controls

Use a condensed display face for large headings only; use a readable system sans for body text. Body 16–18 px, line-height 1.5. Use native `<details>/<summary>` or buttons with `aria-expanded` for dropdowns. Stage controls are real buttons, with visible current state and focus. Target 44×44 px touch targets. Slider labels and outputs must be associated and readable.

## Components

- Sticky header and progress line
- Full-screen scene panel, camera label and stage counter
- Foreground operation card with source/caveat
- Stage jump controls
- Project before/after card and proposed classification badge
- Shop dropdown and department/machine rows
- Evidence and publication notes
- OEE/OOE/TEEP slider group with output and illustrative-data warning

## Accessibility and responsive rules

Use visible focus, semantic headings, correct landmarks, contrast, 200% zoom, forced colors, keyboard operation and reduced motion. Avoid hover-only menus, color-only status and essential text embedded in SVG. Under reduced motion, remove camera travel, parallax and entrance transforms while keeping a static bus, stage selector and all details.

## Performance rules

Animate transforms and opacity, keep grid fixed, avoid animated blur/backdrop filters, use SVG for the current bus, pause work outside the viewport, and keep static fallback frames. No auto-playing audio. Print stylesheet should remove grid, open disclosure copy and retain source notes.

## Revision 2 · Three.js layer and camera composition

The 3D canvas is absolutely inset inside each full-bleed sticky visual, below captions and controls. It must not cover foreground story cards, stage links or worker overlay. Keep the existing SVG underneath at low opacity as a visible fallback until a successfully initialized renderer marks its container `.has-3d`.

Use a single monochrome palette with controlled white rim light, grey metallic parts, dark glazing and black tyres. Make depth through lighting, soft shadow, overlapping mechanical forms and perspective; avoid colored glows. The floor grid is the visual anchor. Keep card backgrounds near-black at high opacity and blur modest. On mobile, preserve the pinned bus but simplify camera framing and avoid small labels baked into 3D.

Respect `prefers-reduced-motion`: do not continuously rotate the bus or interpolate the camera when active. Stage state still changes discretely, and text and labels remain complete. Keep scene text outside canvas for zoom, contrast, assistive technology and fallback.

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

## Revision 4 — phone typography and tool rack

At widths up to 680 px, use 15–17 px fluid body text, 14–22 px page gutters, compact but readable navigation, and stage cards spanning the available width. Keep the sticky visual 250–370 px high, with copy below it; avoid placing essential text over the bus. Stage-number controls should retain at least 38–40 px height. Collapse learning cards and shop panels to a single column, and wrap source transcripts. At widths below 380 px, collapse the learning tool rack to one column and keep controls from colliding with the brand. Use the existing black/white grid and maintain high text contrast.

The learning tool rack uses simple monochrome glyphs, a narrow white edge marker, short plain-language descriptions and no decorative product photography. It names Cleaner 011, Primer 207, Sikaflex 263 Black, Sika 258 EP Black, Fevicol SP-05 / SP-5 (pending label confirmation), rivet gun and torque wrench. Place the safety/SOP note directly below the rack.
