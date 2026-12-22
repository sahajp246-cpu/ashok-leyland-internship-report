# Sahaj’s Ashok Leyland Internship Report

An interactive static website documenting the internship report, Trim Line stages, Shop 1–3 operations, BECC improvements and manufacturing learnings.

## Run locally

Serve this folder with any static HTTP server and open `index.html`. For example:

```powershell
python -m http.server 8000
```

Open `http://localhost:8000/`. The site uses Three.js modules from jsDelivr. Its generic CC0 bus model and Basis decoder files are bundled locally.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` publishes this folder to GitHub Pages when run manually. The repository is public and Pages is configured to use **GitHub Actions**. Open **Actions → Deploy internship report to GitHub Pages → Run workflow** to publish a later revision. The current site is live at [sahajp246-cpu.github.io/ashok-leyland-internship-report](https://sahajp246-cpu.github.io/ashok-leyland-internship-report/).

The repository contains the report and its complete supplied report transcripts. Keep the repository private unless the report owner and mentor approve public sharing. The 3D bus is a generic CC0 city-bus asset, not an Ashok Leyland model. See `10-Third-Party-Notices.md`.

## Project files

- `index.html` — static website and report content
- `scene3d.js` — Three.js bus and scroll-linked assembly animation
- `city-bus-cc0.glb`, `basis/` — local model and texture decoder files
- `00-START-HERE.md` through `10-Third-Party-Notices.md` — PRD, TRD and implementation guides
