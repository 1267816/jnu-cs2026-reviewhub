# Third-party notices

## tinyc-web (TinyCC compiled to WebAssembly)

- Source: [xnetsc/tinyc-in-one](https://github.com/xnetsc/tinyc-in-one), package `tinyc-web@0.5.25` (`https://www.npmjs.com/package/tinyc-web`)
- License: **LGPL-2.1-or-later** (TinyCC / tinyc-web); upstream license text: `https://github.com/xnetsc/tinyc-in-one/blob/main/LICENSE`
- Files used in this directory:
  - `tcc-wasm32-wasi.tinyc.js` — TCC wasm32-wasi compiler module (asset envelope)
  - `index.mjs`, `runtime-core.mjs`, `runtime-shims.mjs`, `runtime-shims-files.mjs`, `wasi-fd-layer.mjs`, `vfs-store.mjs`, `threads.mjs`, `sysroot-manifests.mjs`, `sysroot-manifests/*.json` — JS glue, WASI libc shims, virtual filesystem
  - `include/*.h` — C standard headers from `tinyc-sysroot-wasm32-wasi-0.5.25.tar.gz` (GitHub release of the same project); `include-bundle.json` is a JSON concatenation of those headers for a single fetch

### Local modifications to `runtime-shims.mjs`

Two compatibility fixes were applied so browser-side results match local `gcc` on this problem bank:

1. `padSpaces()` measures string width in UTF-8 bytes instead of JS code units (`printf("%-10s", 中文)` alignment).
2. `convert()` default branch returns an unrecognized conversion character directly instead of prefixing `%` (`printf("%=%d", 1)` → `=1`).

Both files remain under the upstream LGPL-2.1-or-later license; the modified source is included here.

## Notes

The browser judge runs entirely in a Web Worker with no external CDN, no filesystem access beyond the virtual FS, and no network access. It cannot enforce a real memory limit; wall-clock timeout is enforced by terminating the Worker.
