# FFI and Interoperability (`v0.2.1`)

## Status

Meridian supports **C ABI**, **Python (`libpython`)**, and **WebAssembly (`wasm32`)** interoperability out of the box:

1. **C ABI (`dlopen`, `dlsym`, `dlcall`, `--allow-ffi`):** Dynamically load `.dylib` / `.so` / `.dll` libraries and call typed signatures (`->i64`, `i64->i64`, `i64,i64->i64`, `f64->f64`, `f64,f64->f64`, `str->i64`, `str->str`, `i64,str->i64`) in both VM and Cranelift AOT.
2. **Python Bridge (`meridian-py`, `py_eval`, `py_call`, `--allow-ffi`):** Dynamically embeds `libpython` to evaluate Python expressions and call Python modules directly from `.mer`.
3. **WebAssembly (`meridian build --target wasm32`):** Emits spec-compliant `.wasm` modules runnable in browsers and Node.js.

## Principles

- Unsafe boundaries must be explicit (`unsafe { ... }` + `--allow-ffi`).
- Interop is testable and auditable across VM and AOT.
- Interop helps teams adopt Meridian incrementally alongside existing C and Python libraries.
