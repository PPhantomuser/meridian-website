---
name: meridian-lang
description: Write, check, test, format, and compile Meridian (.mer) programs accurately using the Meridian compiler, Cranelift AOT backend, capability sandbox, and AI diagnostics. Use for any task involving .mer files, Meridian.toml packages, or building CLIs, web services, AI/MCP tools, and FFI bindings in Meridian.
---

# Meridian Coding Agent Skill

Use this skill whenever you write, edit, test, or review **Meridian** (`.mer`) code. Meridian is a statically-typed, capability-sandboxed language with a fast bytecode VM (`meridian run`) and native Cranelift AOT compiler (`meridian build`).

## 1. Fast AI Verification Loop

Always validate every `.mer` file with structured JSON diagnostics before running or building:

```bash
meridian check --ai-diagnostics path/to/file.mer
meridian fmt path/to/file.mer
meridian lint path/to/file.mer
meridian run path/to/file.mer
meridian test --allow-ffi path/to/file.mer
meridian build path/to/file.mer
meridian build --target wasm32 path/to/file.mer
meridian dap
```

If developing inside the Meridian compiler repository itself, invoke via Cargo:

```bash
cargo run -q --bin meridian -- check --ai-diagnostics path/to/file.mer
cargo run -q --bin meridian -- run path/to/file.mer
```

## 2. Strict Language Rules (Never Hallucinate Rust/Python/JS Syntax)

1. **File Extension & Manifest:** Always use `.mer` for source files and `Meridian.toml` for packages.
2. **`Int` vs `Number` Are Strictly Distinct:**
   - `Int` (`i64`) is used for integer math and array indexing (`arr[i]`).
   - `Number` (`f64`) is used for floating-point math (`3.14`, `1.0`) and `for i in 0.0..10.0` ranges.
   - Never mix `1` and `1.0` without explicit conversion.
3. **Loops & Numeric Casts:**
   - `for i in 0..arr.len()` works natively with `Int` indices, as well as `while i < arr.len()`.
   - `for i in 0.0..10.0` iterates over `Number` ranges.
   - Explicit numeric casts are supported: `3.9 as Int`, `4 as Number`, `true as Int`.
4. **Closures, Tuples, F-Strings & Methods:**
   - First-class closures are supported in both VM and Cranelift AOT: `|x: Int| -> Int { x + offset }` and `fn(Int) -> Int` parameter types.
   - Tuples: `(1, "ok")`, `t.0`, `let (a, b) = pair;`.
   - Interpolated f-strings: `f"Hello {name} ({count.to_string()})"`.
   - Core ergonomics methods: `x.to_string()`, `arr.len()`, `arr.push(v)`, `arr.pop()`, `arr.map(|x| ...)`, `arr.filter(|x| ...)`, `str.len()`, `str.trim()`, `str.contains(sub)`, `opt.is_some()`, `opt.is_none()`, `opt.unwrap_or(d)`, `res.is_ok()`, `res.is_err()`, `res.unwrap_or(d)`.
5. **Types & Enums:**
   - Primitives: `Int`, `Number`, `String`, `Bool`, `Unit`
   - Generics & Containers: `[T]`, `(A, B)`, `Option<T>` (`Option::Some(v)`, `Option::None`), `Result<T, E>` (`Result::Ok(v)`, `Result::Err(e)`), `HashMap`, `HashSet`, `VecDeque`, `Library`, `Future<T>`
   - Declarations: `struct`, `enum`, `trait`, `impl`, `fn`, `let`, `let mut`, `match`, `if` / `else`, `return`, `import`
6. **Capabilities & `unsafe { ... }`:**
   - Any filesystem, network, process, or FFI call **must** be inside `unsafe { ... }` AND the binary/script must be run with the matching capability flag:
     - `--allow-fs`: `read_file`, `file_write`, `file_append`, `file_delete`, `file_exists`, `read_dir`, `sqlite_open`, `sqlite_exec`, `sqlite_query`
     - `--allow-net`: `tcp_bind`, `tcp_accept`, `tcp_read`, `tcp_write`, `http_get`, `http_post`
     - `--allow-run`: `process_output`
     - `--allow-ffi`: `dlopen`, `dlsym`, `dlcall`, `py_eval`, `py_call`
     - `--allow-all`: grants all capabilities above.

## 3. Builtin Functions Reference

| Category | Functions |
| --- | --- |
| **Core & Test** | `print(val)`, `assert(cond)`, `assert_eq(a, b)` |
| **Arrays & Collections** | `len(x)`, `array_push(arr, val)`, `array_pop(arr)` |
| **Maps, Sets, Queues** | `hashmap_new()`, `hashmap_insert(m, k, v)`, `hashmap_get(m, k)`, `hashset_new()`, `hashset_insert(s, v)`, `hashset_contains(s, v)`, `vecdeque_new()`, `vecdeque_push_back(q, v)`, `vecdeque_pop_front(q)` |
| **Strings & Regex** | `string_split(s, sep)`, `string_contains(s, sub)`, `string_substring(s, start, len)`, `string_trim(s)`, `string_replace(s, from, to)`, `regex_match(pat, s)`, `regex_find(pat, s)`, `regex_replace(pat, s, rep)` |
| **JSON & Crypto** | `json_parse(s)`, `json_stringify(v)`, `sha256(s)`, `hmac_sha256(k, s)`, `uuid_v4()` |
| **Math** | `math_sqrt(x)`, `math_pow(a, b)`, `math_floor(x)`, `math_ceil(x)` |
| **Time & Environment** | `time_now_ms()`, `sleep_ms(ms)`, `time_format_iso(ms, off_min)`, `time_parse_iso(iso)`, `time_add_days(ms, days)`, `time_diff_ms(a, b)`, `env_var(name)`, `env_args()` |
| **Concurrency** | `spawn_thread(|| -> Int { ... })`, `thread_join(t)`, `channel_new()`, `send(ch, val)`, `recv(ch)` |
| **Filesystem & SQLite (`--allow-fs`)** | `read_file(p)`, `file_write(p, s)`, `file_append(p, s)`, `file_delete(p)`, `file_exists(p)`, `read_dir(p)`, `sqlite_open(p)`, `sqlite_exec(db, sql)`, `sqlite_query(db, sql)` |
| **Networking & HTTP (`--allow-net`)** | `tcp_bind(addr)`, `tcp_accept(l)`, `tcp_read(s)`, `tcp_write(s, data)`, `http_get(url)`, `http_post(url, body, ct)` |
| **Process (`--allow-run`)** | `process_output(cmd, args)` |
| **Native & Python FFI (`--allow-ffi`)** | `dlopen(path)`, `dlsym(lib, sym, sig)`, `dlcall(fn_ptr, args)`, `py_eval(expr)`, `py_call(mod, fn, arg)` |

## 4. Standard Launch Packages (`std/`)

- `meridian-std`: `Stack`, `text_clean`, `text_swap`, `now_ms`
- `meridian-agent`: `ToolSpec`, `mcp_tool_result` (typed AI tool schemas & MCP JSON-RPC 2.0 payloads)
- `meridian-web`: `HttpResponse`, `http_ok`, `http_json`, `http_not_found`, `render_http_response`
- `meridian-cli`: `CliApp`, `cli_has_flag`, `cli_get_value`
- `meridian-ffi`: `ffi_open`, `ffi_call_f64_f64`
- `meridian-py`: `eval`, `call` (`libpython` bridge)
- `meridian-regex`: `is_match`, `find`, `replace_all`
- `meridian-time`: `format_utc`, `format_offset`, `parse_iso`, `add_days`

## 5. Idiomatic Example

```mer
struct Task {
    title: String,
    done: Bool,
}

impl Task {
    fn summary(self) -> String {
        if self.done {
            "[x] " + self.title
        } else {
            "[ ] " + self.title
        }
    }
}

#[test]
fn test_task_summary() {
    let t = Task { title: "Ship Meridian", done: true };
    assert_eq(t.summary(), "[x] Ship Meridian");
}
```
