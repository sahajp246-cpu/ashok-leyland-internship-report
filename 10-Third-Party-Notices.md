# Third-Party Asset and License Notes

## Generic bus model

`city-bus-cc0.glb` is the pinned v1 Low-Floor City Bus by tevy. The creator dedicates it under CC0 1.0. It is a generic unbranded city bus and is not an Ashok Leyland vehicle model. Source and license: [tevy model page](https://tevy.dev/models/city-bus).

## Three.js runtime

The website pins Three.js 0.187.0 through its import map and uses its addons for rounded geometry, GLTF/KTX2 loading and Meshopt decoding. Three.js is distributed under the MIT license: [official license](https://threejs.org/license/). Runtime installation/import-map guidance: [Three.js installation manual](https://threejs.org/manual/pages/installation.html).

## Basis Universal transcoder files

`basis/basis_transcoder.js` and `basis/basis_transcoder.wasm` are copied from the Three.js 0.187.0 examples Basis directory to decode the model’s KTX2 textures. Basis Universal is distributed under Apache License 2.0; review the [Basis Universal source project](https://github.com/BinomialLLC/basis_universal) and its license for full terms before redistributing outside this educational submission. The official Three.js [KTX2Loader documentation](https://threejs.org/docs/pages/KTX2Loader.html) explains why the decoder is required.

Keep the model and decoder files with `index.html` and `scene3d.js`; the scene has fallback meshes if any asset fails to load.
