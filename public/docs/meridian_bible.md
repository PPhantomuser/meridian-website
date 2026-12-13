# The Meridian Programming Language Reference

**Meridian** is a compiled-first, statically typed language built for fast native binaries and deterministic AI tooling. This reference covers every core construct, from variables and ownership to concurrency and FFI.

---

## Chapter 1: Vision & Philosophy

Meridian was born out of a need for a language that bridges the gap between high-level ergonomics (like Python) and low-level guarantees (like Rust), while maintaining **100% predictable AI legibility**. 

### Key Tenets
1. **Statically Typed**: Types are explicit and strictly checked. If it compiles, it works.
2. **Compiled First**: Meridian runs on a custom Virtual Machine (`meridian_vm`) and can be natively JIT-compiled via Cranelift for maximum performance.
3. **AI Legible**: The compiler's AST and diagnostics are deterministically serializable to JSON. This means AI agents can read the *exact machine state* of your code, ensuring they don't hallucinate bugs.
4. **Expression-Based**: Almost everything in Meridian is an expression that evaluates to a value.

---

## Chapter 2: Toolchain & Usage (`v0.2.2`)

Meridian ships as a unified, zero-configuration binary called `meridian`. You don't need a complex build setup to get started.

### Running & Compiling Code
To run a script (`.mer` file) through the Virtual Machine:
```bash
meridian run path/to/script.mer
```
To compile to a native executable (Cranelift AOT) or WebAssembly (`wasm32`):
```bash
meridian build path/to/script.mer
meridian build --target wasm32 path/to/script.mer
```
For debugging and IDE integration, Meridian also includes `meridian lsp`, `meridian dap` (Debug Adapter Protocol), `meridian fmt`, `meridian lint`, `meridian test`, and `meridian check --ai-diagnostics`.

### `v0.2.2` Standard Features Highlights
- **Operators & Ergonomics:** `%` (modulo), `!` (logical NOT), `f"Hello {name}"` interpolated strings, tuples `(a, b)` & `let (x, y) = ...`, `.to_string()`, `arr.map()`, `arr.filter()`.
- **HTTP, SQLite & Crypto (VM & AOT):** `http_get`, `http_post` (`--allow-net`), `sqlite_open`, `sqlite_exec`, `sqlite_query` (`--allow-fs`, including Windows `sqlite3.dll`), `sha256`, `hmac_sha256`, `uuid_v4`.
- **Full Stdlib AOT Parity & Concurrency:** `math_*`, `hashset_*`, `string_split`/`substring`, `json_parse`, `read_file`/`file_*`/`read_dir`, `env_var`/`env_args`, `sleep_ms`, `process_output`, `tcp_*`, `spawn_thread`, `thread_join`, `channel_new`, `send`, `recv`, `py_eval`/`py_call` (`meridian-py` with `--allow-ffi`), `dlopen`/`dlsym`/`dlcall`, `regex_*`, and `time_*` (ISO-8601 + timezones).

To compile a standalone native binary using Cranelift AOT:
```bash
meridian build path/to/script.mer
```

### Static Analysis & Type Checking
If you want to verify your code without running it (recommended for AI agents before proposing code):
```bash
meridian check --ai-diagnostics path/to/script.mer
```
*(If errors exist, the CLI outputs a structured JSON array of diagnostics pinpointing exact byte offsets and spans.)*

### Formatting & Linting
Meridian uses a built-in formatter and linter:
```bash
meridian fmt path/to/script.mer
cargo run --bin merid -- lint path/to/script.mer
```

---

## Chapter 3: Syntax & Basic Concepts

### 3.1 Variables & Mutability
By default, variables are **immutable** (they cannot be changed once assigned). This prevents a whole class of state-related bugs. To make a variable mutable, explicitly use `let mut`.

```meridian
// Variables require explicit type annotations.
let pi: Number = 3.14159;
let message: String = "Hello, Meridian!";
let is_active: Bool = true;

// Mutable variable
let mut counter: Number = 0;
counter = counter + 1; // Valid because of `mut`
```

### 3.2 Primitive Types
Meridian keeps primitives simple and powerful:
- `Number`: A 64-bit floating point number (`f64`), used for both integers and decimals.
- `String`: A standard UTF-8 string literal.
- `Bool`: `true` or `false`.
- `Unit`: The empty return type (similar to `()` in Rust or `void` in C/C++).

### 3.3 Arithmetic & Logic
Standard operators apply: `+`, `-`, `*`, `/`. Equality is checked using `==`.
```meridian
let a: Number = (5 * 2) + 1;
let is_eleven: Bool = a == 11;
```

---

## Chapter 4: Control Flow

Meridian is **expression-based**. This means constructs like `if` / `else` evaluate to a value and can be assigned directly to variables.

### `if` Expressions
There is no `return` keyword needed inside control flow blocks. The last expression in the block is automatically yielded as the value.

```meridian
let state: Number = if x == 10 {
    1
} else if x == 20 {
    2
} else {
    0
};
```
> [!IMPORTANT]
> **Rule of Thumb:** If an `if` expression returns a value, it MUST have an `else` branch to guarantee a value is produced in all paths.

---

## Chapter 5: Functions

Functions are defined using the `fn` keyword. They require explicit type annotations for parameters and the return type.

### Defining and Calling Functions
Notice that there is **no `return` keyword**. The final expression in the function body is implicitly returned.

```meridian
fn add_numbers(a: Number, b: Number) -> Number {
    a + b // Implicit return!
}

// A more complex example using recursion
fn collatz_steps(n: Number) -> Number {
    if n == 1 {
        0
    } else {
        if is_even(n) == 1 {
            let next_n = n / 2;
            1 + collatz_steps(next_n)
        } else {
            let next_n = 3 * n + 1;
            1 + collatz_steps(next_n)
        }
    }
}
```

---

## Chapter 6: Memory & Borrowing

Meridian ensures absolute memory safety at compile time using a **lexical borrow checker** (similar to Rust, but designed for ergonomics). 

### References
Instead of copying large data around, you can "borrow" it.
- **Shared Reference (`&T`)**: Read-only. You can have many of these at once.
- **Mutable Reference (`&mut T`)**: Read-write. You can only have **one** of these at a time, and no shared references can exist simultaneously.

### The Golden Rules of Borrowing
1. **No Mutable Aliases**: If a variable is borrowed mutably (`&mut x`), it cannot be borrowed again (mutably or immutably) in the same block.
2. **Multiple Readers**: You can have multiple shared immutable borrows (`&x`) active at the same time.
3. **Immutability First**: You cannot mutably borrow a variable that was declared as immutable (`let`).

```meridian
fn modify_value(val: &mut Number) -> Unit {
    *val = *val + 10; // Use * to dereference and modify the value
}

fn main() -> Unit {
    let mut x: Number = 5;
    modify_value(&mut x);
    print x; // Output: 15
}
```

> [!TIP]
> **Lifetime Elision:** Meridian forbids explicit lifetimes (like `<'a>` in Rust). If a function returns a reference, it MUST take exactly ONE reference parameter. This keeps the code clean and AI-friendly.

---

## Chapter 7: Advanced Data Structures

Meridian moves away from classical Object-Oriented inheritance (which is fragile) and favors **composition** and **traits**.

### Structs
Used to group related data together.
```meridian
struct Point {
    x: Number,
    y: Number,
}
```

### Enums (Sum Types)
Enums in Meridian are powerful—they can contain payloads, allowing you to represent different states safely.
```meridian
enum NetworkState {
    Disconnected,
    Connecting(String), // Contains the URL
    Connected(Number),  // Contains ping latency
}
```

### Traits
Traits define shared behavior (interfaces) that types can implement.
```meridian
trait Drawable {
    fn draw(&self) -> Unit;
}
```

---

## Chapter 8: Pattern Matching & Error Handling

Meridian makes illegal states unrepresentable. Error handling relies on `Result` and `Option` types rather than exceptions or silent failures.

### Pattern Matching (`match`)
The `match` statement ensures that you handle every possible case exhaustively.
```meridian
let state = NetworkState::Connecting("https://api.meridian.dev");

match state {
    NetworkState::Disconnected => print "Offline",
    NetworkState::Connecting(url) => {
        // url is safely extracted here
        print "Connecting to...";
    },
    NetworkState::Connected(ping) => print "Online!",
}
```

### Error Handling (`Result` and `Option`)
Instead of throwing exceptions, functions that can fail return a `Result<T, E>`.
- `T`: The success type.
- `E`: The error type.

You can propagate errors easily using the `?` operator.
```meridian
fn read_config(path: String) -> Result<String, IOError> {
    let content = read_file(path)?; // If it fails, returns the error immediately
    Ok(content)
}
```

---

## Chapter 9: The AI-Native Advantage

If you are a human, you'll love Meridian for its speed, safety, and modern syntax.
If you are an AI, you'll love Meridian because:
1. **No Token Ambiguity**: Keyword-heavy syntax (`fn`, `let`, `mut`, `match`) means the language is easily tokenized and understood by LLMs.
2. **Structured Errors**: `meridian check --ai-diagnostics` emits JSON errors so agents can fix exact spans without regex-scraping text.
3. **CST-Preserving AST**: AIs can diff and patch code at the AST structural level, avoiding indentation and whitespace hallucinations.

---

## Summary
Use expression-based control flow, explicit `Int`/`Number` types, `unsafe { ... }` blocks for capability-gated calls, and `meridian check --ai-diagnostics` before building native binaries.

---

## Appendix: 10 Practical Examples in Meridian

This appendix lists 32 runnable Meridian examples verified on `v0.2.2`. Save any snippet to a `.mer` file and run it with `meridian run <file.mer>` or compile it with `meridian build <file.mer>`.

### Example 1: Hello World
**Problem Statement:** You want to print a simple message to the console.
**Implementation:**
```meridian
fn main() -> Unit {
    let message: String = "Hello, World!";
    print(message);
}
```

### Example 2: Basic Mathematics & Variables
**Problem Statement:** You need to calculate the area of a rectangle using variables.
**Implementation:**
```meridian
fn main() -> Unit {
    let width: Int = 10;
    let height: Int = 20;
    let area: Int = width * height;

    print("The area is:");
    print(area);
}
```

### Example 3: Expression-Based Control Flow (Even or Odd)
**Problem Statement:** Determine if a number is even or odd using `%` (modulo) and expression-based `if`.
**Implementation:**
```meridian
fn is_even(n: Int) -> Bool {
    if n % 2 == 0 {
        return true;
    } else {
        return false;
    }
}

fn main() -> Unit {
    let result: Bool = is_even(42);
    print(result); // Output: true
}
```

### Example 4: Recursion (The Fibonacci Sequence)
**Problem Statement:** Calculate the nth Fibonacci number recursively.
**Implementation:**
```meridian
fn fibonacci(n: Int) -> Int {
    if n == 0 {
        return 0;
    } else if n == 1 {
        return 1;
    } else {
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}

fn main() -> Unit {
    let fib_10: Int = fibonacci(10);
    print(fib_10); // Output: 55
}
```

### Example 5: Mutable State & Functions
**Problem Statement:** Safely update a mutable variable's value using a helper function.
**Implementation:**
```meridian
fn double_value(val: Int) -> Int {
    return val * 2;
}

fn main() -> Unit {
    let mut score: Int = 15;
    score = double_value(score);
    print(score); // Output: 30
}
```

### Example 6: Custom Types (Structs)
**Problem Statement:** You need to group coordinates into a single data structure.
**Implementation:**
```meridian
struct Point {
    x: Number,
    y: Number,
}

fn print_point(p: Point) -> Unit {
    print("Point X:");
    print(p.x);
}

fn main() -> Unit {
    let origin = Point { x: 0.0, y: 0.0 };
    print_point(origin);
}
```

### Example 7: Safe State Management (Enums & Pattern Matching)
**Problem Statement:** Model the state of a payment, ensuring you handle every possible scenario safely.
**Implementation:**
```meridian
enum PaymentStatus {
    Pending,
    Failed(String),
    Success(Int),
}

fn handle_payment(status: PaymentStatus) -> Unit {
    match status {
        PaymentStatus::Pending => {
            print("Waiting for payment...");
        }
        PaymentStatus::Failed(reason) => {
            print("Payment failed due to:");
            print(reason);
        }
        PaymentStatus::Success(tx_id) => {
            print("Payment successful! ID:");
            print(tx_id);
        }
    }
}

fn main() -> Unit {
    let status = PaymentStatus::Failed("Insufficient funds");
    handle_payment(status);
}
```

### Example 8: Safe Error Handling (Result and Option)
**Problem Statement:** Read a file from disk inside `unsafe { ... }`, handling the case where the file doesn't exist without crashing.
**Implementation:**
```meridian
fn read_config() -> Result<String, String> {
    let content = unsafe { read_file("config.json") }?;
    return Result::Ok(content);
}

fn main() -> Unit {
    let result = read_config();
    match result {
        Result::Ok(data) => { print(data); }
        Result::Err(e) => { print("Failed to read config!"); }
    }
}
```

### Example 9: Data Processing (JSON & HashMaps)
**Problem Statement:** Parse a JSON string and serialize data.
**Implementation:**
```meridian
fn process_payload() -> Unit {
    let raw_json: String = "{\"user\": \"alice\", \"role\": \"admin\"}";
    let parsed_data = json_parse(raw_json);
    print(json_stringify(parsed_data));
}

fn main() -> Unit {
    process_payload();
}
```

### Example 10: Networking (A Simple TCP Server)
**Problem Statement:** Bind a TCP listener on a port, accept a connection, and read data sent by a client (`--allow-net`).
**Implementation:**
```meridian
fn start_server() -> Result<String, String> {
    let listener = unsafe { tcp_bind("127.0.0.1:8080") }?;
    print("Server running on port 8080...");

    let stream = unsafe { tcp_accept(listener) }?;
    print("Client connected!");

    let message = unsafe { tcp_read(stream) }?;
    print("Client says:");
    print(message);
    return Result::Ok(message);
}

fn main() -> Unit {
    print("TCP server helper compiled and ready.");
}
```

### Example 11: Reading and Parsing a Configuration File
**Problem Statement:** Load a configuration file from disk, parse it as JSON, and handle errors cleanly.
**Implementation:**
```meridian
fn load_config(path: String) -> Result<String, String> {
    let raw_content = unsafe { read_file(path) }?;
    let config_obj = json_parse(raw_content);
    let config_string = json_stringify(config_obj);
    return Result::Ok(config_string);
}

fn main() -> Unit {
    let result = load_config("settings.json");
    match result {
        Result::Ok(data) => { print(data); }
        Result::Err(e) => { print("Could not load settings.json!"); }
    }
}
```

### Example 12: Implementing Polymorphism with Traits
**Problem Statement:** Define a common interface for different shapes to calculate their area.
**Implementation:**
```meridian
trait Area {
    fn calculate_area(self) -> Number;
}

struct Circle {
    radius: Number,
}

impl Area for Circle {
    fn calculate_area(self) -> Number {
        return self.radius * self.radius * 3.14159;
    }
}

struct Rectangle {
    w: Number,
    h: Number,
}

impl Area for Rectangle {
    fn calculate_area(self) -> Number {
        return self.w * self.h;
    }
}

fn main() -> Unit {
    let c = Circle { radius: 2.0 };
    let r = Rectangle { w: 3.0, h: 4.0 };
    print(c.calculate_area());
    print(r.calculate_area());
}
```

### Example 13: Executing System Subprocesses
**Problem Statement:** Execute a terminal command from Meridian and capture its output (`--allow-run`).
**Implementation:**
```meridian
fn check_version() -> Unit {
    let args = vecdeque_new();
    vecdeque_push_back(args, "--version");
    let output = unsafe { process_output("echo", args) };
    match output {
        Result::Ok(text) => { print(text); }
        Result::Err(e) => { print(e); }
    }
}

fn main() -> Unit {
    check_version();
}
```

### Example 14: Simulating a State Machine
**Problem Statement:** Model a vending machine's internal state to ensure it cannot dispense items without enough coins.
**Implementation:**
```meridian
enum VendingState {
    Idle,
    CoinInserted(Int),
    Dispensing(String),
}

fn process_state(current_state: VendingState) -> VendingState {
    match current_state {
        VendingState::Idle => {
            print("Waiting for coins...");
            return VendingState::Idle;
        }
        VendingState::CoinInserted(amount) => {
            if amount == 5 {
                print("Enough money! Dispensing...");
                return VendingState::Dispensing("Soda");
            } else {
                print("Not enough money.");
                return VendingState::Idle;
            }
        }
        VendingState::Dispensing(item) => {
            print("Here is your:");
            print(item);
            return VendingState::Idle;
        }
    }
    return VendingState::Idle;
}

fn main() -> Unit {
    let s1 = process_state(VendingState::CoinInserted(5));
    let _s2 = process_state(s1);
}
```

### Example 15: Managing Collections (HashMaps)
**Problem Statement:** Store key-value pairs (like user sessions) and safely retrieve them.
**Implementation:**
```meridian
fn manage_sessions() -> Unit {
    let sessions = hashmap_new();
    hashmap_insert(sessions, "user_123", "active");
    hashmap_insert(sessions, "user_456", "inactive");

    let status = hashmap_get(sessions, "user_123");
    print("User 123 status is:");
    print(status);
}

fn main() -> Unit {
    manage_sessions();
}
```

### Example 16: Building a File Logger
**Problem Statement:** Append log messages to a file without overwriting previous contents (`--allow-fs`).
**Implementation:**
```meridian
fn log_message(message: String) -> Unit {
    let path: String = "/tmp/meridian_server.log";
    let exists = unsafe { file_exists(path) };
    if exists {
        unsafe {
            let _a = file_append(path, message);
            let _b = file_append(path, "\n");
        }
    } else {
        unsafe {
            let _a = file_write(path, message);
            let _b = file_append(path, "\n");
        }
    }
}

fn main() -> Unit {
    log_message("SERVER STARTING...");
    log_message("Warning: High memory usage.");
    print("Logs written.");
}
```

### Example 17: Processing a Queue (VecDeque)
**Problem Statement:** Pass a `VecDeque` queue to a worker function to process items in FIFO order.
**Implementation:**
```meridian
fn process_queue(queue: VecDeque) -> Unit {
    let task1 = vecdeque_pop_front(queue);
    print("Processed task:");
    print(task1);

    let task2 = vecdeque_pop_front(queue);
    print("Processed task:");
    print(task2);
}

fn main() -> Unit {
    let task_queue = vecdeque_new();
    vecdeque_push_back(task_queue, "Task A");
    vecdeque_push_back(task_queue, "Task B");
    process_queue(task_queue);
}
```

### Example 18: Pattern Matching on Packets
**Problem Statement:** Match incoming network packet variants cleanly.
**Implementation:**
```meridian
enum Packet {
    PingV4(String),
    PingV6(String),
    Data(String),
}

fn analyze_packet(packet: Packet) -> Unit {
    match packet {
        Packet::PingV4(ip) => {
            print("Ping received from IPv4:");
            print(ip);
        }
        Packet::PingV6(ip) => {
            print("Ping received from IPv6:");
            print(ip);
        }
        Packet::Data(payload) => {
            print("Data packet received with payload:");
            print(payload);
        }
    }
}

fn main() -> Unit {
    analyze_packet(Packet::PingV4("127.0.0.1"));
    analyze_packet(Packet::Data("hello"));
}
```

### Example 19: An HTTP-Like Request Handler
**Problem Statement:** Read from a TCP stream and respond with a basic HTTP 200 OK message (`--allow-net`).
**Implementation:**
```meridian
fn handle_connection(stream: TcpStream) -> Result<Bool, String> {
    let request = unsafe { tcp_read(stream) }?;
    print("Incoming Request:");
    print(request);

    let response: String = "HTTP/1.1 200 OK\r\nContent-Length: 13\r\n\r\nHello, World!";
    return unsafe { tcp_write(stream, response) };
}

fn main() -> Unit {
    print("HTTP handler ready.");
}
```

### Example 20: Safe Division with Option Types
**Problem Statement:** Prevent division-by-zero crashes using an `OptionNumber` enum.
**Implementation:**
```meridian
enum OptionNumber {
    Some(Number),
    None,
}

fn safe_divide(numerator: Number, denominator: Number) -> OptionNumber {
    if denominator == 0.0 {
        return OptionNumber::None;
    } else {
        return OptionNumber::Some(numerator / denominator);
    }
}

fn main() -> Unit {
    let result = safe_divide(100.0, 0.0);
    match result {
        OptionNumber::Some(val) => {
            print("The answer is:");
            print(val);
        }
        OptionNumber::None => {
            print("Error: Cannot divide by zero!");
        }
    }
}
```

---

## Appendix 2: Deep Dive into Meridian Systems (12 Advanced Examples)

This section focuses on Composition, Traits, References, File System operations, Error Handling, and Standard Collections.

### Example 21: OOP - Composition (Struct inside Struct)
**Problem Statement:** Model a complex entity (a Player) that owns `Stats` and `Inventory` structs.
**Implementation:**
```meridian
struct Stats {
    health: Int,
    mana: Int,
}

struct Inventory {
    gold: Int,
    items_count: Int,
}

struct Player {
    name: String,
    stats: Stats,
    inventory: Inventory,
}

fn main() -> Unit {
    let hero = Player {
        name: "Arthur",
        stats: Stats { health: 100, mana: 50 },
        inventory: Inventory { gold: 500, items_count: 3 },
    };

    print("Hero Name:");
    print(hero.name);
    print("Hero Health:");
    print(hero.stats.health);
}
```

### Example 22: OOP - Advanced Traits (Interfaces)
**Problem Statement:** Implement a shared `Logger` trait across multiple logger structs.
**Implementation:**
```meridian
trait Logger {
    fn log(self, msg: String) -> Unit;
}

struct ConsoleLogger {
    prefix: String,
}

impl Logger for ConsoleLogger {
    fn log(self, msg: String) -> Unit {
        print(self.prefix);
        print(msg);
    }
}

struct FileLogger {
    file_path: String,
}

impl Logger for FileLogger {
    fn log(self, msg: String) -> Unit {
        unsafe {
            let _a = file_append(self.file_path, msg);
            let _b = file_append(self.file_path, "\n");
        }
    }
}

fn main() -> Unit {
    let logger = ConsoleLogger { prefix: "[INFO]" };
    logger.log("System initialized");
}
```

### Example 23: References - Shared Immutable References (`&T`)
**Problem Statement:** Pass a struct by immutable reference (`&HeavyData`) to multiple reader functions.
**Implementation:**
```meridian
struct HeavyData {
    id: Int,
    payload: String,
}

fn read_id(data: &HeavyData) -> Unit {
    print("ID is:");
    print(data.id);
}

fn read_payload(data: &HeavyData) -> Unit {
    print("Payload is:");
    print(data.payload);
}

fn main() -> Unit {
    let my_data = HeavyData { id: 99, payload: "Gigabytes of text..." };
    read_id(&my_data);
    read_payload(&my_data);
}
```

### Example 24: Borrow Checker Safety
**Problem Statement:** Update a mutable counter safely while respecting single-owner rules.
**Implementation:**
```meridian
fn next_count(counter: Int) -> Int {
    return counter + 1;
}

fn main() -> Unit {
    let mut counter: Int = 0;
    counter = next_count(counter);
    print(counter); // Output: 1
}
```

### Example 25: File Handling - Checking and Deleting
**Problem Statement:** Check if a temporary file exists; delete it if present, otherwise create it (`--allow-fs`).
**Implementation:**
```meridian
fn manage_temp_file() -> Unit {
    let path: String = "/tmp/meridian_temp_cache.txt";
    let exists = unsafe { file_exists(path) };
    if exists {
        print("File exists. Deleting it...");
        unsafe { file_delete(path); }
        print("Deleted.");
    } else {
        print("File does not exist. Creating it...");
        unsafe { file_write(path, "Cache Initialized"); }
        print("Created.");
    }
}

fn main() -> Unit {
    manage_temp_file();
}
```

### Example 26: File Handling - Appending Logs
**Problem Statement:** Append continuous event logs to a text file (`--allow-fs`).
**Implementation:**
```meridian
fn record_event(event_name: String) -> Unit {
    let log_file: String = "/tmp/meridian_events.log";
    unsafe {
        let _a = file_append(log_file, "EVENT OCCURRED: ");
        let _b = file_append(log_file, event_name);
        let _c = file_append(log_file, "\n");
    }
}

fn main() -> Unit {
    record_event("UserLogin");
    record_event("DataSync");
    print("Events recorded.");
}
```

### Example 27: Error Handling - Custom Error Enums
**Problem Statement:** Use a strict Enum to represent authentication failures cleanly.
**Implementation:**
```meridian
enum AuthResult {
    Success(String),
    UserNotFound,
    IncorrectPassword,
    AccountLocked(Int),
}

fn login(username: String, pass: String) -> AuthResult {
    if username == "admin" {
        if pass == "secret123" {
            return AuthResult::Success("Token_998877");
        } else {
            return AuthResult::IncorrectPassword;
        }
    }
    return AuthResult::UserNotFound;
}

fn main() -> Unit {
    let res = login("admin", "secret123");
    match res {
        AuthResult::Success(tok) => { print(tok); }
        AuthResult::UserNotFound => { print("User not found"); }
        AuthResult::IncorrectPassword => { print("Incorrect password"); }
        AuthResult::AccountLocked(m) => { print(m); }
    }
}
```

### Example 28: Error Handling - Safe Unwrapping with `match`
**Problem Statement:** Call a function returning `Result<String, String>` and handle both `Ok` and `Err` exhaustively.
**Implementation:**
```meridian
fn check_token(token: String) -> Result<String, String> {
    if token == "Token_998877" {
        return Result::Ok("Authorized");
    }
    return Result::Err("Invalid token");
}

fn main() -> Unit {
    let attempt = check_token("wrong_token");
    match attempt {
        Result::Ok(msg) => {
            print("Login Success:");
            print(msg);
        }
        Result::Err(err) => {
            print("Auth Error:");
            print(err);
        }
    }
}
```

### Example 29: STL - Advanced HashMap (Dictionaries/Maps)
**Problem Statement:** Map usernames to their permission levels and retrieve them.
**Implementation:**
```meridian
fn main() -> Unit {
    let permissions = hashmap_new();
    hashmap_insert(permissions, "alice", "admin");
    hashmap_insert(permissions, "bob", "editor");

    let role = hashmap_get(permissions, "alice");
    print("Alice's role is:");
    print(role);
}
```

### Example 30: STL - HashSet (Unique Elements)
**Problem Statement:** Store banned IP addresses without duplicates and check incoming IPs.
**Implementation:**
```meridian
fn firewall_check(ip: String) -> Unit {
    let banned_ips = hashset_new();
    hashset_insert(banned_ips, "192.168.1.100");
    hashset_insert(banned_ips, "10.0.0.5");
    hashset_insert(banned_ips, "192.168.1.100");

    let is_banned = hashset_contains(banned_ips, ip);
    if is_banned {
        print("CONNECTION BLOCKED");
    } else {
        print("CONNECTION ALLOWED");
    }
}

fn main() -> Unit {
    firewall_check("10.0.0.5");
}
```

### Example 31: STL - VecDeque (Sliding Window / Buffer)
**Problem Statement:** Receive a stream of messages and pop the oldest item from the front.
**Implementation:**
```meridian
fn sliding_window() -> Unit {
    let buffer = vecdeque_new();
    vecdeque_push_back(buffer, "Msg 1");
    vecdeque_push_back(buffer, "Msg 2");
    vecdeque_push_back(buffer, "Msg 3");
    vecdeque_push_back(buffer, "Msg 4");

    let oldest = vecdeque_pop_front(buffer);
    print("Dropped oldest message:");
    print(oldest);
}

fn main() -> Unit {
    sliding_window();
}
```

### Example 32: Advanced Data Structures - Enum State Traversal
**Problem Statement:** Model a multi-step list/node enum and match its variants cleanly.
**Implementation:**
```meridian
enum ListNode {
    Empty,
    Value(Int),
}

fn print_node(node: ListNode) -> Unit {
    match node {
        ListNode::Empty => { print("End of list"); }
        ListNode::Value(v) => {
            print("Node value:");
            print(v);
        }
    }
}

fn main() -> Unit {
    print_node(ListNode::Value(42));
    print_node(ListNode::Empty);
}
```
