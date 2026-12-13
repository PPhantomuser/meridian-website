# Tooling, LSP & DAP Reference (`v0.2.2`)

## Official `meridian` CLI Commands

- `meridian new <name>` — scaffold a new `.mer` project with `Meridian.toml`
- `meridian check [--ai-diagnostics] <file.mer>` — type, borrow, and capability check (with compact JSON diagnostics)
- `meridian run [--allow-fs|--allow-net|--allow-run|--allow-ffi|--allow-all] <file.mer>` — run on the Meridian VM
- `meridian build [--target native|wasm32] <file.mer>` — compile to native binary (Cranelift AOT) or WebAssembly
- `meridian test [file.mer]` — run `#[test]` unit tests with instruction coverage
- `meridian fmt <file.mer>` & `meridian lint <file.mer>` — format and lint `.mer` code
- `meridian repl` — interactive playground
- `meridian lsp` — Language Server Protocol (hover, completion, diagnostics)
- `meridian dap` — Debug Adapter Protocol (breakpoints, stack traces, variables, stepping)
- `meridian pkg add|fetch|search|login|publish` — package management and registry publishing
