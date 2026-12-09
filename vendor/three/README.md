# Pinned Three.js runtime

Vendored ESM files from https://github.com/mrdoob/three.js/tree/r170 (Three.js 0.170.0):

- build/three.module.js
- examples/jsm/controls/OrbitControls.js
- examples/jsm/utils/BufferGeometryUtils.js
- LICENSE

The upstream JavaScript files are unmodified. The package manifest and `.d.ts` files are local, limited to the APIs this project uses. This is intentionally a small runtime distribution, not the entire Three.js npm package. All 3D assets run locally without CDN requests.

Install with `npm install --install-links` on Windows if symlink privileges are unavailable.
