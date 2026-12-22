# Sahaj’s Interactive Internship Report

This folder contains the website and complete build handoff.

## Read first

- [Implementation Blueprint](07-Implementation-Blueprint.md)
- [PRD](01-PRD.md)
- [TRD](02-TRD.md)
- [Architecture and Content Guide](03-Architecture-Content-Guide.md)
- [Animation and Interaction Guide](04-Animation-Interaction-Guide.md)
- [CSS and Visual Guide](05-CSS-Visual-Guide.md)
- [Deployment and Review Guide](06-Deployment-Review-Guide.md)
- [Conversation Context and Decisions](08-Chat-Context.md)

## Website files

Keep `index.html` and `scene3d.js` together. Serve on HTTP(S) to load the pinned Three.js module. Direct `file://` opening may block the module; the SVG fallback remains underneath. Public deployment requires an owner-controlled destination and authorized access.

Source-sensitive items such as paint settings, acronyms and fuel-tank applicability are marked for mentor confirmation. Animation is an educational illustration, not a work instruction.


## Updated source coverage

The site now includes full expandable transcripts of the supplied Trim Line and additional-project reports, detailed cards for every listed Trim Line stage, an equipment guide, complete expandable shop/department inventories, and live process captions. See [Source Coverage and Change Log](09-Source-Coverage-and-Change-Log.md) for the coverage map and corrections.
### Current model packaging correction

The runtime now loads `city-bus-cc0.glb` from the website folder. It is a locally bundled copy of tevy.dev’s pinned v1 generic low-floor bus, released CC0. This removes cross-origin dependence during normal rendering. It is still a generic city bus, not an Ashok Leyland model; the page links the asset source and license. Keep this binary beside `index.html` and `scene3d.js` in deployment.

- [Third-party assets and licenses](10-Third-Party-Notices.md)
