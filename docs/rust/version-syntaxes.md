---
description: Rust syntaxes and standard APIs by topic, each marked with the Rust version it became stable
next: false
---

# Version Syntaxes

- Each point has an example titled with the Rust version it became stable (nightly-only features are not counted).
  - Changes tied to an edition are titled with the version and the edition, ex. `since Rust 1.85 (2024 edition)`: 2015 (Rust 1.0), 2018 (Rust 1.31), 2021 (Rust 1.56) and 2024 (Rust 1.85).
- Deprecated syntaxes are titled with the version they were introduced, and list their lifecycle in the point: **deprecated** (still compiles, warns) → **rejected by an edition** (no longer compiles in that edition, still compiles in older ones).
- Libraries and tools rather than the language are left out: the ecosystem (Web Development, Asynchronous Programming runtimes, Networking, Serialization / Deserialization, Database and ORM, Cryptography, CLI Utilities, Game Development, GUI Development, Embedded and Systems, WebAssembly, Debugging, Performance and Profiling) and property-based testing crates.
- Examples follow badminton rules:
  - **Rally point scoring**: every rally scores a point; a game is won at 21 points with a 2-point lead, or by the side reaching 30 first (at 29-29); a match is the best of 3 games.
  - **Service court**: the server serves from the right service court when their score is even, and from the left when it is odd.

## Introduction

### Environment Setup

- **rustup** installs and updates the toolchain (`rustc`, `cargo`, `rustfmt`, `clippy`); **Cargo** creates, builds, runs and tests packages.
  - **[Rust Playground](https://play.rust-lang.org)** runs snippets in a browser; there is no official REPL.

::: details since Rust 1.0

```sh
rustup update stable   # a new stable release every 6 weeks
cargo new scoreboard   # Cargo.toml + src/main.rs
cd scoreboard
cargo run              # compiles to target/debug/scoreboard and runs it
cargo build --release  # optimized, to target/release/
rustc src/main.rs      # compiles one file without Cargo
```

:::

- **Editions** opt a crate into breaking syntax changes every 3 years; crates of different editions still link together.

::: details since Rust 1.31 (2018 edition)

```toml
# Cargo.toml
[package]
name = "scoreboard"
version = "0.1.0"
edition = "2024" # 2015 if omitted
```

To move a crate to the next edition, run:

```sh
cargo fix --edition # migrates code to the next edition
```

:::

## Language Basics

### Syntax and Semantics

- **`fn main`** is the entry point; names ending with `!` are macros, ex. `println!`.

::: details since Rust 1.0

```rust
// src/main.rs
fn main() {
    println!("Love all, play!"); // the umpire's call to start a match
}
```

:::

- **Expressions vs statements**: blocks, `if` and `match` are expressions; the last expression without `;` is the value of its block.

::: details since Rust 1.0

```rust
let court = {
    let score = 19;
    if score % 2 == 0 { "right" } else { "left" } // no `;`: the value of the block
}; // "left"
```

:::

- **Inline format arguments** capture variables by name.

::: details since Rust 1.58

```rust
let (server, score) = ("saberLiou", 19);
println!("{} serves at {}", server, score);
println!("{server} serves at {score}"); // same output
```

:::

### Variables, Data Types and Constants

- **`let`** is immutable by default and **`mut`** makes it mutable; **shadowing** redeclares a name, even with another type.

::: details since Rust 1.0

```rust
let score = 20;
score = 21;                    // error: cannot assign twice to immutable variable

let mut score = 20;
score += 1;
let score = score.to_string(); // shadowing: now a String
```

:::

- **Type inference** with optional annotations; integers default to `i32`, floats to `f64`. See [Data Structures](#data-structures).

::: details since Rust 1.0

```rust
let rallies = 42;                       // i32
let weight: f32 = 5.05;                 // grams, annotated
let points = "21".parse::<u8>();        // turbofish when it cannot be inferred
let points: Result<u8, _> = "21".parse(); // or annotate the variable
```

:::

- **`const`** is inlined at compile time and needs a type; **`static`** has one fixed address for the whole program.

::: details since Rust 1.0

```rust
const POINTS_TO_WIN: u8 = 21;
static UMPIRE_CALL: &str = "Love all, play!";
```

:::

- **`let else`** binds a refutable pattern, or runs a block that must diverge.

::: details since Rust 1.65

```rust
let Ok(points) = "21".parse::<u8>() else {
    return; // must diverge: return, break, continue or panic
};
```

:::

### Control Flow and Constructs

- **`if`** is an expression with no parentheses, and its condition must be a `bool` (no truthiness).

::: details since Rust 1.0

```rust
let court = if score % 2 == 0 { "right" } else { "left" };
if score {}  // error: expected `bool`, found integer
```

:::

- **`loop`, `while` and `for`**; `for` iterates over an iterator, ex. a range; **labels** `'label` break or continue outer loops.

::: details since Rust 1.0

```rust
let mut score = 0;
while score < 21 {
    score += 1;
}

for game in 1..=3 {         // 1, 2, 3; `1..3` excludes 3
    println!("game {}", game);
}

'games: for game in 1..=3 {
    for rally in 1.. {      // endless range
        if rally == 21 {
            continue 'games; // next game
        }
    }
}
```

:::

- **`break` with a value** returns it from a `loop`.

::: details since Rust 1.19

```rust
let mut rally = 0;
let game_point = loop {
    rally += 1;
    if rally == 20 {
        break rally;
    }
}; // 20
```

:::

- **`if let` and `while let`** match a single pattern.

::: details since Rust 1.0

```rust
if let Some(winner) = rally_winner {
    println!("point to {}", winner);
}

while let Some(shot) = shots.pop() {
    println!("{}", shot);
}
```

:::

- **Labeled block `break`** exits any block with a value.

::: details since Rust 1.65

```rust
let call = 'call: {
    if server < 21 && receiver < 21 {
        break 'call "play on";
    }
    if server.abs_diff(receiver) < 2 && server < 30 && receiver < 30 {
        break 'call "2-point lead needed";
    }
    "game"
};
```

:::

- **let chains** combine `let` patterns and conditions with `&&` in `if` and `while`.

::: details since Rust 1.88 (2024 edition)

```rust
if let Some(server) = server
    && let Some(score) = scores.get(server)
    && score % 2 == 0
{
    println!("{server} serves from the right");
}
```

:::

### Functions and Method Syntax

- **`fn`** needs parameter and return types; the last expression is returned, and `return` returns early.

::: details since Rust 1.0

```rust
fn service_court(score: u8) -> &'static str {
    if score % 2 == 0 { "right" } else { "left" }
}
```

:::

- **Methods** take `self`, `&self` or `&mut self` in an `impl` block and are called with `.`; **associated functions** have no `self` and are called with `::`. See [Impl Blocks](#impl-blocks).

::: details since Rust 1.0

```rust
struct Player {
    name: String,
    score: u8,
}

impl Player {
    fn new(name: &str) -> Player {          // associated function, like a constructor
        Player { name: name.to_string(), score: 0 }
    }

    fn win_rally(&mut self) {               // method
        self.score += 1;
    }
}

let mut player = Player::new("saberLiou");
player.win_rally();                         // auto-borrows &mut player
```

:::

- **Closures** `|params| body` capture variables from their scope; **`move`** takes ownership of them.

::: details since Rust 1.0

```rust
let points_to_win = 21;
let is_game = |score: u8| score >= points_to_win; // borrows points_to_win

let umpire = String::from("Lee");
let announce = move |call: &str| println!("{}: {}", umpire, call); // umpire moved into the closure
announce("Service over");
```

:::

- **Closures capture disjoint fields** instead of the whole struct.

::: details since Rust 1.56 (2021 edition)

```rust
let mut game = Game { score: 0, log: Vec::new() };
let mut win_rally = || game.score += 1; // captures only game.score
game.log.push("smash");                 // before 2021 edition, error: game is borrowed by the closure
win_rally();
```

:::

- **`const fn`** can be called at compile time, ex. in a `const`.

::: details since Rust 1.31

```rust
const fn games_to_win(best_of: u8) -> u8 {
    best_of / 2 + 1
}

const GAMES_TO_WIN: u8 = games_to_win(3); // 2, computed at compile time
```

:::

### Pattern Matching & Destructuring

- **`match`** must be exhaustive; arms take `|`, guards `if` and the wildcard `_`.

::: details since Rust 1.0

```rust
let call = match (server, receiver) {
    (30, _) | (_, 30) => "game",                // the side reaching 30 first wins
    (s, r) if s >= 21 && s >= r + 2 => "game",
    (s, r) if r >= 21 && r >= s + 2 => "game",
    _ => "play on",                             // without `_`: error, non-exhaustive patterns
};
```

:::

- **Inclusive range patterns** `..=` and **bindings** `name @ pattern`.
  - `...` is deprecated since the 2018 edition → rejected since the 2021 edition.

::: details since Rust 1.26

```rust
match score {
    0 => println!("love"),
    s @ 1..=10 => println!("{} before the interval", s), // the interval comes at 11
    11 => println!("interval"),
    12..=30 => println!("after the interval"),
    _ => unreachable!(),
}
```

:::

- **Exclusive range patterns** `a..b`.

::: details since Rust 1.80

```rust
let half = match score {
    0..11 => "before the interval",
    11..=30 => "after the interval",
    _ => "invalid",
};
```

:::

- **Destructuring** tuples, structs, enums and references; `..` ignores the rest.

::: details since Rust 1.0

```rust
let (server, receiver) = ("saberLiou", "rival");
let Player { name, .. } = player;
let &(won, lost) = &(21, 19);
```

:::

- **Default binding modes** match a reference with non-reference patterns, binding by reference.

::: details since Rust 1.26

```rust
let winner = &Some(String::from("saberLiou"));
match winner {
    Some(name) => println!("{}", name), // name: &String
    None => {}
}
// before: &Some(ref name)
```

:::

- **Slice patterns** with `..` for the rest, and **`matches!`** tests a pattern as a `bool`.

::: details since Rust 1.42

```rust
let summary = match games.as_slice() {
    [] => "not started",
    [only] => "first game",
    [first, .., last] => "later games",
};

let final_game = matches!(games_won, (1, 1)); // 1-1 in games: the 3rd game decides
```

:::

## Constructs

### Structs

- **Structs** with named fields, **tuple structs** and **unit structs**.

::: details since Rust 1.0

```rust
struct Player {
    name: String,
    ranking: u32,
}
struct Score(u8, u8); // tuple struct
struct Let;           // unit struct: no fields

let player = Player { name: String::from("saberLiou"), ranking: 1 };
let score = Score(21, 19);
println!("{}-{}", score.0, score.1);
```

:::

- **Field init shorthand** and **struct update syntax** `..other` (since Rust 1.0).

::: details since Rust 1.17

```rust
let name = String::from("saberLiou");
let player = Player { name, ranking: 1 };      // shorthand for name: name
let rival = Player { ranking: 2, ..player };   // other fields from player: player.name is moved
```

:::

- **`#[derive]`** implements common traits, ex. `Debug`, `Clone`, `PartialEq`.

::: details since Rust 1.0

```rust
#[derive(Debug, Clone, PartialEq)]
struct Score(u8, u8);

println!("{:?}", Score(21, 19));  // Score(21, 19)
Score(21, 19) == Score(21, 19);   // true
```

:::

### Enums

- **Enums** list variants, and each variant can hold different data; with `match`, they replace null and class hierarchies.

::: details since Rust 1.0

```rust
enum Shot {
    Serve,
    Clear,
    Smash { speed_kmh: u16 },
    Drop(f32),                 // height over the net, in centimeters
}

let shot = Shot::Smash { speed_kmh: 400 };
match shot {
    Shot::Smash { speed_kmh } => println!("smash at {} km/h", speed_kmh),
    Shot::Drop(height) => println!("drop {} cm over the net", height),
    Shot::Serve | Shot::Clear => {}
}
```

:::

- **C-like enums** take explicit discriminants and cast to integers with `as`.

::: details since Rust 1.0

```rust
enum ServiceCourt {
    Right = 0,
    Left = 1,
}

ServiceCourt::Left as u8; // 1
```

:::

### Traits

- **Traits** declare shared behavior, with optional default methods; types implement them with `impl Trait for Type`. See [Traits & Generics](#traits-generics).

::: details since Rust 1.0

```rust
trait Scorer {
    fn points(&self) -> u8;
    fn is_game_point(&self) -> bool {   // default method
        self.points() >= 20
    }
}

impl Scorer for Player {
    fn points(&self) -> u8 {
        self.score
    }
}
```

:::

### Impl Blocks

- **`impl`** adds methods and associated functions to a type, in any number of blocks; **`Self`** is the implementing type.

::: details since Rust 1.0

```rust
struct Game {
    server: u8,
    receiver: u8,
}

impl Game {
    fn new() -> Self {
        Game { server: 0, receiver: 0 }
    }
}

impl Game { // another block for the same type, ex. in another module of the crate
    fn love_all(&self) -> bool {
        self.server == 0 && self.receiver == 0
    }
}
```

:::

- **Associated constants** in `impl` blocks and traits.

::: details since Rust 1.20

```rust
impl Game {
    const POINTS_TO_WIN: u8 = 21;
    const CAP: u8 = 30;
}

Game::POINTS_TO_WIN; // 21
```

:::

## Data Structures

### Integers

- **Signed `i8` to `i64` and unsigned `u8` to `u64`**, plus pointer-sized `isize` / `usize` for indexes and lengths; no implicit conversion, `as` casts and `into()` widens losslessly.
  - `i128` / `u128` since Rust 1.26.

::: details since Rust 1.0

```rust
let score: u8 = 21;
let rallies = 1_520_u32;           // suffix and `_` separators
let index: usize = 0;
let total = score as u32 + rallies; // error without `as`: mismatched types
let total: u32 = score.into();      // lossless: From<u8> for u32
```

:::

- **Overflow** panics in debug builds and wraps in release builds; **`checked_`**, **`wrapping_`** and **`saturating_`** methods choose explicitly.

::: details since Rust 1.0

```rust
let score: u8 = 255;
score.checked_add(1);    // None
score.wrapping_add(1);   // 0
score.saturating_add(1); // 255
// score + 1: panic in debug builds, 0 in release builds
```

:::

- **`TryFrom` / `try_into`** convert integers fallibly.
  - In the prelude since the 2021 edition; before, `use std::convert::TryInto;`.

::: details since Rust 1.34

```rust
let points: Result<u8, _> = 300_u32.try_into(); // Err: out of range for u8
let points = u8::try_from(30_u32).unwrap();     // 30
```

:::

### Floats

- **`f32`** and **`f64`** (default) follow IEEE 754; they implement `PartialOrd` but not `Ord`, because of `NaN`.

::: details since Rust 1.0

```rust
let court_length = 13.40;          // f64, meters
let shuttle_weight: f32 = 5.05;    // grams
let average = 41 as f64 / 2.0;     // no mixed integer and float arithmetic
(0.0_f64 / 0.0).is_nan();          // true

let mut speeds = vec![400.0, 332.5];
speeds.sort();                     // error: f64 does not implement Ord
speeds.sort_by(|a, b| a.partial_cmp(b).unwrap());
```

:::

- **`total_cmp`** gives floats a total order, with `NaN` last.

::: details since Rust 1.62

```rust
speeds.sort_by(f64::total_cmp);
```

:::

### Boolean

- **`bool`** is `true` or `false`; integers are not converted to it, but it casts to an integer with `as`.

::: details since Rust 1.0

```rust
let is_let = false;
let replays = is_let as u8; // 0
if 1 {}                     // error: expected `bool`, found integer
```

:::

- **`then`** turns a `bool` into an `Option`.

::: details since Rust 1.50

```rust
let call = (score >= 21).then(|| "game"); // Some("game") or None
```

:::

### Character

- **`char`** is a 4-byte Unicode scalar value in single quotes, not a byte.

::: details since Rust 1.0

```rust
let court = 'R';
let shuttle = '🏸';
shuttle.len_utf8(); // 4 bytes when encoded in a UTF-8 string
'7'.to_digit(10);   // Some(7)
```

:::

### String

- **`String`** is owned, growable and on the heap; **`&str`** is a borrowed string slice; both are UTF-8 and cannot be indexed by an integer.

::: details since Rust 1.0

```rust
let mut call = String::from("Love all");
call.push_str(", play!");
let love: &str = &call[0..4];     // "Love": a byte range on char boundaries
call[0];                          // error: String cannot be indexed by integer
call.chars().count();             // 15 chars

let score = format!("{}-{}", 21, 19); // "21-19"
let path = r"C:\scores\game1.txt";    // raw string: no escapes
```

:::

- **C string literals** `c"..."` are `&CStr`, ending with `\0` for C APIs.

::: details since Rust 1.77

```rust
let call: &std::ffi::CStr = c"Love all, play!";
```

:::

### Tuple

- **Tuples** group values of different types; fields are `.0`, `.1`, ...; the empty tuple `()` is the unit type.

::: details since Rust 1.0

```rust
let score: (u8, u8) = (21, 19);
let (server, receiver) = score;
score.0;         // 21
let nothing = (); // the value of a block or function without a result
```

:::

### Array

- **`[T; N]`** has a fixed length known at compile time; an out-of-bounds index panics, `get` returns an `Option`.

::: details since Rust 1.0

```rust
let games: [u8; 3] = [21, 19, 21];
let feathers = [0u8; 16];  // 16 zeros
games.len();               // 3
games.get(3);              // None
```

:::

- **Arrays iterate by value** in `for` loops and, since the 2021 edition, with `into_iter()`.

::: details since Rust 1.53

```rust
for score in [21, 19, 21] {}  // u8, not &u8
[21, 19].into_iter();         // 2021 edition: u8; before, &u8
```

:::

### Vector

- **`Vec<T>`** is a growable array on the heap; **`vec!`** creates one with elements.

::: details since Rust 1.0

```rust
let mut rallies: Vec<u8> = Vec::new();
rallies.push(1);

let scores = vec![21, 19, 21];
scores[0];                                   // 21, panics when out of bounds
scores.get(5);                               // None
scores.iter().filter(|&&s| s == 21).count(); // 2 games won
```

:::

### HashMap

- **`HashMap<K, V>`** maps keys to values in no order; **`entry`** inserts or updates in one lookup.

::: details since Rust 1.0

```rust
use std::collections::HashMap;

let mut scores = HashMap::new();
scores.insert("saberLiou", 0);
*scores.entry("saberLiou").or_insert(0) += 1; // 1
*scores.entry("rival").or_insert(0) += 1;     // inserted, then 1
scores.get("umpire");                         // None
```

:::

- **`HashMap::from`** creates a map from an array of pairs.

::: details since Rust 1.56

```rust
let scores = HashMap::from([("saberLiou", 21), ("rival", 19)]);
```

:::

### HashSet

- **`HashSet<T>`** keeps unique values in no order, with set operations.

::: details since Rust 1.0

```rust
use std::collections::HashSet;

let mut faults = HashSet::new();
faults.insert("foot fault");   // true
faults.insert("foot fault");   // false: already present

let ours: HashSet<_> = ["foot fault", "net touch"].into_iter().collect();
faults.intersection(&ours);    // {"foot fault"}
```

:::

### LinkedList

- **`LinkedList<T>`** is a doubly linked list; `Vec` or `VecDeque` is faster in most cases.

::: details since Rust 1.0

```rust
use std::collections::LinkedList;

let mut rotation = LinkedList::new();
rotation.push_back("saberLiou");
rotation.push_front("rival");
rotation.pop_front(); // Some("rival")
```

:::

### Stack

- **`Vec<T>`** is the stack: `push`, `pop` and `last`.

::: details since Rust 1.0

```rust
let mut shots = Vec::new();
shots.push("serve");
shots.push("smash");
shots.last(); // Some("smash")
shots.pop();  // Some("smash"): last in, first out
```

:::

### Queue

- **`VecDeque<T>`** is a ring buffer with fast push and pop at both ends.

::: details since Rust 1.0

```rust
use std::collections::VecDeque;

let mut waiting = VecDeque::new();
waiting.push_back("pair A");
waiting.push_back("pair B");
waiting.pop_front(); // Some("pair A"): the next pair on court
```

:::

### Binary Heap

- **`BinaryHeap<T>`** is a max-heap priority queue; wrap values in **`Reverse`** for a min-heap.

::: details since Rust 1.0

```rust
use std::cmp::Reverse;
use std::collections::BinaryHeap;

let mut points = BinaryHeap::from(vec![19, 21, 15]);
points.pop();          // Some(21)

let mut seeds = BinaryHeap::new();
seeds.push(Reverse(3));
seeds.push(Reverse(1));
seeds.pop();           // Some(Reverse(1)): top seed first
```

:::

## Ownership System

### Ownership Rules & Memory Safety

- **Each value has one owner**; assigning or passing it **moves** it, and it is **dropped** when its owner goes out of scope, with no garbage collector or manual `free`.

::: details since Rust 1.0

```rust
let player = String::from("saberLiou");
let partner = player;      // moved: player is no longer valid
println!("{}", player);    // error: borrow of moved value

{
    let shuttle = String::from("feather");
} // shuttle is dropped and its memory freed here
```

:::

- **`Copy`** types (integers, floats, `bool`, `char`, and tuples and arrays of them) are copied instead of moved; **`Clone`** copies explicitly.

::: details since Rust 1.0

```rust
let score = 21;
let copied = score;            // both valid: i32 is Copy

let player = String::from("saberLiou");
let partner = player.clone();  // deep copy of the heap data, both valid
```

:::

- **`Drop`** runs code when a value goes out of scope (RAII).

::: details since Rust 1.0

```rust
struct CourtBooking;

impl Drop for CourtBooking {
    fn drop(&mut self) {
        println!("release the court");
    }
}

{
    let _booking = CourtBooking;
    println!("play");
} // play → release the court, even on panic
```

:::

### Borrowing, References and Slices

- **References** borrow a value without owning it: any number of `&T`, or exactly one `&mut T`, at a time; a reference never outlives its value.

::: details since Rust 1.0

```rust
fn total(scores: &Vec<u8>) -> u32 {
    scores.iter().map(|&s| s as u32).sum()
}

let mut scores = vec![21, 19];
total(&scores);             // borrowed, still owned by scores
let a = &scores;
let b = &scores;            // many shared borrows
let c = &mut scores;        // error if a or b is used later: already borrowed as immutable
```

:::

- **Non-lexical lifetimes (NLL)**: a borrow ends at its last use, not at the end of its scope.
  - In the 2015 edition since Rust 1.36.

::: details since Rust 1.31 (2018 edition)

```rust
let mut scores = vec![21, 19];
let first = &scores[0];
println!("{}", first); // last use of first
scores.push(21);       // before NLL, error: scores is still borrowed
```

:::

- **Slices** `&[T]` and `&str` borrow part of a collection or string by a range.

::: details since Rust 1.0

```rust
fn first_game(scores: &[u8]) -> u8 {
    scores[0]
}

let games = vec![21, 19, 21];
first_game(&games);       // &Vec<u8> coerces to &[u8]
first_game(&games[1..]);  // [19, 21]: 19

let call = "Love all, play!";
&call[..8];               // "Love all"
```

:::

### Deep Dive: Stack vs Heap

- **Stack** holds values of a size known at compile time; **heap** holds data sized at run time, owned through a pointer on the stack, ex. `String`, `Vec` and `Box`.

::: details since Rust 1.0

```rust
let score: (u8, u8) = (21, 19);        // stack: 2 bytes
let name = String::from("saberLiou");  // stack: pointer, length, capacity; heap: 9 bytes
let boxed = Box::new(score);           // stack: pointer; heap: (21, 19)
std::mem::size_of::<String>();         // 24 on 64-bit
```

:::

- **`Box<T>`** puts a value on the heap, ex. for recursive types whose size is otherwise unknown.

::: details since Rust 1.0

```rust
enum Rally {
    End,
    Shot(&'static str, Box<Rally>), // without Box, error: recursive type has infinite size
}

let rally = Rally::Shot("serve", Box::new(Rally::Shot("smash", Box::new(Rally::End))));
```

:::

## Advanced Topics

### BTreeMap

- **`BTreeMap<K, V>`** keeps keys sorted, with range queries.

::: details since Rust 1.0

```rust
use std::collections::BTreeMap;

let mut rankings = BTreeMap::new();
rankings.insert(3, "rival");
rankings.insert(1, "saberLiou");
for (rank, name) in &rankings {}  // 1, 3: in key order
rankings.range(1..=2);            // [(1, "saberLiou")]
```

:::

### BTreeSet

- **`BTreeSet<T>`** keeps unique values sorted.

::: details since Rust 1.0

```rust
use std::collections::BTreeSet;

let points: BTreeSet<_> = [21, 19, 21, 15].into_iter().collect();
points.iter().next(); // Some(15): {15, 19, 21}
```

:::

### Rc

- **`Rc<T>`** shares ownership by reference counting in one thread, read-only; **`RefCell<T>`** checks borrows at run time for interior mutability; **`Weak<T>`** does not keep the value alive, to break cycles.

::: details since Rust 1.0

```rust
use std::cell::RefCell;
use std::rc::Rc;

let shuttle = Rc::new(RefCell::new(16)); // feathers
let used = Rc::clone(&shuttle);          // copies the pointer, not the value
Rc::strong_count(&shuttle);              // 2
*used.borrow_mut() -= 1;                 // both see 15
shuttle.borrow_mut();                    // panics if `used` is still borrowed mutably
```

:::

### Arc

- **`Arc<T>`** is an atomically reference-counted `Rc`, safe to share across threads.

::: details since Rust 1.0

```rust
use std::sync::Arc;
use std::thread;

let call = Arc::new(String::from("Love all, play!"));
for court in 1..=2 {
    let call = Arc::clone(&call);
    thread::spawn(move || println!("court {}: {}", court, call));
}
```

:::

### Mutex

- **`Mutex<T>`** lets one thread at a time access the value; `lock` returns a guard that unlocks when dropped, and the mutex is poisoned if a holder panics.

::: details since Rust 1.0

```rust
use std::sync::{Arc, Mutex};
use std::thread;

let score = Arc::new(Mutex::new(0));
let handles: Vec<_> = (0..21)
    .map(|_| {
        let score = Arc::clone(&score);
        thread::spawn(move || *score.lock().unwrap() += 1)
    })
    .collect();
for handle in handles {
    handle.join().unwrap();
}
*score.lock().unwrap(); // 21
```

:::

- **`Mutex::new` is `const`**, so a `static` can hold a mutex without lazy initialization.

::: details since Rust 1.63

```rust
static RALLY_LOG: Mutex<Vec<&str>> = Mutex::new(Vec::new());

RALLY_LOG.lock().unwrap().push("smash");
```

:::

### RwLock

- **`RwLock<T>`** allows many readers or one writer at a time.

::: details since Rust 1.0

```rust
use std::sync::RwLock;

let scoreboard = RwLock::new((20, 19));
{
    let a = scoreboard.read().unwrap();
    let b = scoreboard.read().unwrap(); // many readers at once
}
scoreboard.write().unwrap().0 += 1;     // one writer: (21, 19)
```

:::

### Channels

- **`mpsc::channel`** sends values from multiple producers to a single consumer; clone the `Sender` for each producer, and receiving ends once every `Sender` is dropped.

::: details since Rust 1.0

```rust
use std::sync::mpsc;
use std::thread;

let (tx, rx) = mpsc::channel();
for court in 1..=2 {
    let tx = tx.clone();
    thread::spawn(move || tx.send(format!("court {} finished", court)).unwrap());
}
drop(tx); // otherwise the loop below never ends

for message in rx {
    println!("{}", message);
}
```

:::

## Error Handling

### Option and Result Enumerations

- **`Option<T>`** (`Some` / `None`) replaces null; **`Result<T, E>`** (`Ok` / `Err`) replaces exceptions; **`panic!`** is for unrecoverable bugs.

::: details since Rust 1.0

```rust
fn parse_score(s: &str) -> Result<u8, std::num::ParseIntError> {
    s.parse()
}

match parse_score("21") {
    Ok(points) => println!("{}", points),
    Err(e) => println!("invalid score: {}", e),
}
parse_score("21").map(|p| p + 1);              // Ok(22)
parse_score("x").expect("score is a number");  // panics with the message

let winner: Option<&str> = None;
winner.unwrap_or("undecided");                 // "undecided"
```

:::

### Propagating Errors and `?` Operator

- **`?`** returns the `Err` early from the function, converting it with `From`; otherwise it unwraps the `Ok` value.

::: details since Rust 1.13

```rust
use std::fs::File;
use std::io::{self, Read};

fn read_score(path: &str) -> io::Result<String> {
    let mut text = String::new();
    File::open(path)?.read_to_string(&mut text)?;
    Ok(text)
}
```

:::

- **`try!`** propagated errors before `?`.
  - Deprecated since Rust 1.39; `try` is a reserved keyword since the 2018 edition, so it is written `r#try!`.

::: details since Rust 1.0

```rust
let file = try!(File::open(path)); // same as File::open(path)?
```

:::

- **`?` on `Option`** returns `None` early.

::: details since Rust 1.22

```rust
fn service_court(scores: &HashMap<&str, u8>, server: &str) -> Option<&'static str> {
    let score = scores.get(server)?; // None if the server is unknown
    Some(if score % 2 == 0 { "right" } else { "left" })
}
```

:::

- **`main` returning `Result`** prints the error and exits with a non-zero code.

::: details since Rust 1.26

```rust
fn main() -> Result<(), std::num::ParseIntError> {
    let points: u8 = "21".parse()?;
    Ok(())
}
```

:::

### Custom Error Types and Traits

- **Custom errors** are usually an enum implementing `Display` and `Error`, plus `From` so `?` converts other errors into it.

::: details since Rust 1.0

```rust
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ScoreError {
    Parse(ParseIntError),
    OverCap(u8),
}

impl fmt::Display for ScoreError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ScoreError::Parse(e) => write!(f, "not a number: {}", e),
            ScoreError::OverCap(p) => write!(f, "{} is over the 30-point cap", p),
        }
    }
}

impl std::error::Error for ScoreError {}

impl From<ParseIntError> for ScoreError {
    fn from(e: ParseIntError) -> Self {
        ScoreError::Parse(e)
    }
}

fn parse_score(s: &str) -> Result<u8, ScoreError> {
    let points: u8 = s.parse()?; // ParseIntError → ScoreError by From
    if points > 30 {
        return Err(ScoreError::OverCap(points));
    }
    Ok(points)
}
```

:::

- **`Box<dyn Error>`** holds any error type, ex. when a function has several error types and callers only report them.

::: details since Rust 1.27

```rust
fn read_points(path: &str) -> Result<u8, Box<dyn std::error::Error>> {
    let text = std::fs::read_to_string(path)?; // io::Error
    Ok(text.trim().parse()?)                   // ParseIntError
}
```

:::

## Modules & Crates

### Code Organization & Namespacing

- **`mod`** declares a module, inline or from a file; items are private outside their module unless **`pub`**; **`use`** brings paths into scope.
  - A package has a binary crate `src/main.rs` and / or a library crate `src/lib.rs`.

::: details since Rust 1.0

```rust
// src/main.rs
mod scoring;              // loads src/scoring.rs or src/scoring/mod.rs
use scoring::Game;

// src/scoring.rs
pub struct Game {
    pub server: u8,
    receiver: u8,         // private outside scoring
}

mod rules {               // inline, private module
    pub const CAP: u8 = 30;
}
```

:::

- **Restricted visibility** `pub(crate)`, `pub(super)` and `pub(in path)`.

::: details since Rust 1.18

```rust
pub(crate) const POINTS_TO_WIN: u8 = 21; // visible in this crate only
pub(super) fn cap() -> u8 {              // visible in the parent module only
    30
}
```

:::

- **2018 edition paths**: no `extern crate`, `crate::` starts paths from the crate root, and `src/scoring.rs` can sit beside `src/scoring/` instead of `src/scoring/mod.rs`.

::: details since Rust 1.31 (2018 edition)

```rust
extern crate rand;          // 2015 edition: needed for every dependency
use crate::scoring::Game;   // 2018 edition: from the crate root
use rand::Rng;              // dependencies are in scope without extern crate
```

:::

### Dependency Management with Cargo

- **`[dependencies]`** in `Cargo.toml` take SemVer requirements, and `Cargo.lock` pins the exact versions.

::: details since Rust 1.0

```toml
[dependencies]
serde = { version = "1", features = ["derive"] } # ^1: >=1.0.0, <2.0.0
rand = "0.9"                                     # ^0.9: >=0.9.0, <0.10.0

[dev-dependencies]
proptest = "1"                                   # for tests, examples and benchmarks only
```

Then update or inspect them:

```sh
cargo update # updates Cargo.lock within the requirements
cargo tree   # shows the dependency graph
```

:::

- **`cargo add`** adds a dependency to `Cargo.toml` from the command line.

::: details since Rust 1.62

```sh
cargo add serde --features derive
cargo add proptest --dev
```

:::

### Publishing on Crates.io

- **`cargo publish`** uploads a library to crates.io; `license` and `description` are required, and a published version can never be overwritten.

::: details since Rust 1.0

```toml
[package]
name = "badminton-score"
version = "0.1.0"
edition = "2024"
license = "MIT"
description = "Rally point scoring for badminton"
```

Then publish it:

```sh
cargo login                 # API token from crates.io
cargo publish --dry-run
cargo publish
cargo yank --version 0.1.0  # new Cargo.lock files stop using it; not deleted
```

:::

## Testing

### Unit & Integration Testing

- **Unit tests** sit in a `#[cfg(test)]` module beside the code and can test private functions; **integration tests** in `tests/` use only the public API; `cargo test` runs both, plus doc tests.

::: details since Rust 1.0

```rust
// src/lib.rs
pub fn service_court(score: u8) -> &'static str {
    if score % 2 == 0 { "right" } else { "left" }
}

#[cfg(test)] // compiled only by cargo test
mod tests {
    use super::*;

    #[test]
    fn even_score_serves_from_right() {
        assert_eq!(service_court(20), "right");
    }

    #[test]
    #[should_panic]
    fn overflow_panics() {
        let score: u8 = "255".parse().unwrap();
        let _ = score + 1;
    }
}

// tests/scoring.rs: a separate crate
use badminton_score::service_court;

#[test]
fn odd_score_serves_from_left() {
    assert_eq!(service_court(19), "left");
}
```

:::

- **Tests returning `Result`** use `?` instead of `unwrap`.

::: details since Rust 1.28

```rust
#[test]
fn parses_score() -> Result<(), std::num::ParseIntError> {
    let points: u8 = "21".parse()?;
    assert_eq!(points, 21);
    Ok(())
}
```

:::

### Mocking & Property Based Testing

- **Mocking** with a trait: the code depends on a trait, and tests pass a fake; crates such as `mockall` generate them.

::: details since Rust 1.0

```rust
trait LineJudge {
    fn is_in(&self, x: f32, y: f32) -> bool;
}

fn call<J: LineJudge>(judge: &J, x: f32, y: f32) -> &'static str {
    if judge.is_in(x, y) { "in" } else { "out" }
}

#[cfg(test)]
mod tests {
    use super::*;

    struct AlwaysIn;
    impl LineJudge for AlwaysIn {
        fn is_in(&self, _: f32, _: f32) -> bool {
            true
        }
    }

    #[test]
    fn calls_in() {
        assert_eq!(call(&AlwaysIn, 0.0, 0.0), "in");
    }
}
```

:::

## Concurrency & Parallelism

### Threads, Channels and Message Passing

- **`thread::spawn`** runs a closure on an OS thread; `move` gives it ownership, and `join` waits for its result.
  - Threads pass messages through [Channels](#channels).

::: details since Rust 1.0

```rust
use std::thread;

let players = vec!["saberLiou", "rival"];
let handle = thread::spawn(move || players.len()); // players moved into the thread
handle.join().unwrap();                            // 2
```

:::

- **`Send` and `Sync`** mark types safe to move or share across threads; the compiler rejects the others, ex. `Rc`.

::: details since Rust 1.0

```rust
let score = std::rc::Rc::new(0);
thread::spawn(move || println!("{}", score)); // error: Rc<i32> cannot be sent between threads safely
```

:::

- **Scoped threads** borrow local variables, as they are joined before the scope ends.

::: details since Rust 1.63

```rust
let scores = vec![21, 19, 21];
let mut total = 0;
thread::scope(|s| {
    s.spawn(|| println!("{} games", scores.len())); // borrows scores, no move or Arc
    s.spawn(|| total = scores.iter().sum());
}); // all threads joined here
```

:::

### Atomic Operations & Memory Barriers

- **Atomics** (`AtomicBool`, `AtomicUsize`, ...) update shared values without locks; each operation takes a memory **`Ordering`**.
  - `AtomicU8` to `AtomicU64` since Rust 1.34.

::: details since Rust 1.0

```rust
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Arc;

let rallies = Arc::new(AtomicUsize::new(0));
rallies.fetch_add(1, Ordering::Relaxed); // atomic, but orders no other memory
rallies.load(Ordering::Relaxed);         // 1
```

:::

- **Memory orderings**: writes before a `Release` store are visible after an `Acquire` load that reads it; `SeqCst` adds one global order; **`fence`** is a barrier without an atomic access.

::: details since Rust 1.0

```rust
use std::sync::atomic::{fence, AtomicBool, Ordering};
use std::sync::Arc;
use std::thread;

let ready = Arc::new(AtomicBool::new(false));
let umpire = Arc::clone(&ready);
thread::spawn(move || {
    // set up the court
    umpire.store(true, Ordering::Release); // the setup happens before this store
});
while !ready.load(Ordering::Acquire) {}    // once true, the setup is visible

fence(Ordering::SeqCst);
```

:::

### Futures and Async/Await Paradigm

- **`async fn`** returns a `Future` that does nothing until it is **`.await`**ed; a runtime crate such as Tokio polls it, as std has none.

::: details since Rust 1.39

```rust
async fn fetch_score(court: u8) -> (u8, u8) {
    (21, 19)
}

#[tokio::main] // runtime from the tokio crate
async fn main() {
    let score = fetch_score(1);                               // nothing runs yet: futures are lazy
    let score = score.await;
    let (a, b) = tokio::join!(fetch_score(1), fetch_score(2)); // concurrently
}
```

:::

- **`async fn` in traits** and **`impl Trait` in trait return types**.

::: details since Rust 1.75

```rust
trait Scoreboard {
    async fn update(&self, score: (u8, u8));
    fn games(&self) -> impl Iterator<Item = (u8, u8)>;
}
```

:::

- **Async closures** `async |params| body`.

::: details since Rust 1.85

```rust
let fetch = async |court: u8| fetch_score(court).await;
fetch(1).await;
```

:::

## Traits & Generics

### Trait Definitions & Implementations

- **Orphan rule**: a trait can be implemented for a type only if the trait or the type is defined in the current crate. See [Traits](#traits) for the basics.

::: details since Rust 1.0

```rust
impl fmt::Display for Score { /* ... */ }    // OK: Score is local
impl fmt::Display for Vec<u8> { /* ... */ }  // error: neither Display nor Vec is local
```

:::

- **Trait objects** `dyn Trait` dispatch at run time through a pointer, ex. `Box<dyn Trait>` or `&dyn Trait`.
  - A bare `Box<Trait>` without `dyn` is deprecated since the 2018 edition → rejected since the 2021 edition.

::: details since Rust 1.27

```rust
trait Shot {
    fn play(&self);
}

let rally: Vec<Box<dyn Shot>> = vec![Box::new(Serve), Box::new(Smash)];
for shot in &rally {
    shot.play(); // looked up in a vtable at run time
}
```

:::

- **`impl Trait`** as an argument type (an anonymous generic) and as a return type (one concrete type hidden from callers).

::: details since Rust 1.26

```rust
fn play(shot: impl Shot) {              // = fn play<S: Shot>(shot: S)
    shot.play();
}

fn rallies() -> impl Iterator<Item = u8> {
    1..=21
}
```

:::

- **Trait upcasting** coerces `dyn Sub` to `dyn Super`.

::: details since Rust 1.86

```rust
trait Smash: Shot {}

let smash: &dyn Smash = &JumpSmash;
let shot: &dyn Shot = smash;
```

:::

### Trait Bounds and Associated Types

- **Trait bounds** `T: Trait + Other` restrict generics, inline or in a **`where`** clause.

::: details since Rust 1.0

```rust
fn leader<T: fmt::Display + PartialOrd>(a: T, b: T) -> String {
    if a >= b { a.to_string() } else { b.to_string() }
}

fn total<I>(scores: I) -> u32
where
    I: IntoIterator<Item = u8>,
{
    scores.into_iter().map(u32::from).sum()
}
```

:::

- **Associated types** fix one output type per implementation, ex. `Iterator::Item`; **blanket implementations** `impl<T: Bound> Trait for T` cover every type with the bound.

::: details since Rust 1.0

```rust
struct Rallies {
    count: u8,
}

impl Iterator for Rallies {
    type Item = u8;
    fn next(&mut self) -> Option<u8> {
        if self.count < 21 {
            self.count += 1;
            Some(self.count)
        } else {
            None
        }
    }
}

trait Announce {
    fn announce(&self) -> String;
}

impl<T: fmt::Display> Announce for T { // every Display type gets announce()
    fn announce(&self) -> String {
        format!("Point: {}", self)
    }
}
```

:::

- **Associated constants** in traits.

::: details since Rust 1.20

```rust
trait Discipline {
    const PLAYERS_PER_SIDE: u8;
}

struct Singles;
impl Discipline for Singles {
    const PLAYERS_PER_SIDE: u8 = 1;
}

struct Doubles;
impl Discipline for Doubles {
    const PLAYERS_PER_SIDE: u8 = 2;
}
```

:::

- **Generic associated types (GATs)** take their own generic or lifetime parameters.

::: details since Rust 1.65

```rust
trait Scoreboard {
    type View<'a> where Self: 'a;
    fn view<'a>(&'a self) -> Self::View<'a>;
}

impl Scoreboard for Vec<u8> {
    type View<'a> = &'a [u8];
    fn view<'a>(&'a self) -> &'a [u8] {
        &self[..]
    }
}
```

:::

### Generics & Type-Level Programming

- **Generics** are monomorphized: the compiler makes one copy per concrete type, with no run-time cost.

::: details since Rust 1.0

```rust
struct Pair<T> {
    left: T,
    right: T,
}

impl<T: PartialOrd> Pair<T> {
    fn leader(&self) -> &T {
        if self.left >= self.right { &self.left } else { &self.right }
    }
}

Pair { left: 21, right: 19 }.leader();             // Pair<i32>
Pair { left: "saberLiou", right: "rival" }.leader(); // Pair<&str>
```

:::

- **Const generics** take constant values, ex. array lengths, as generic parameters.

::: details since Rust 1.51

```rust
struct Side<const PLAYERS: usize> {
    players: [&'static str; PLAYERS],
}

let singles = Side::<1> { players: ["saberLiou"] };
let doubles = Side::<2> { players: ["saberLiou", "partner"] };
```

:::

- **Typestate**: zero-sized marker types and `PhantomData` turn invalid state transitions into compile errors.

::: details since Rust 1.0

```rust
use std::marker::PhantomData;

struct Warmup;
struct InPlay;

struct Match<State> {
    score: (u8, u8),
    state: PhantomData<State>, // no data at run time
}

impl Match<Warmup> {
    fn love_all(self) -> Match<InPlay> {
        Match { score: (0, 0), state: PhantomData }
    }
}

impl Match<InPlay> {
    fn win_rally(&mut self) {
        self.score.0 += 1;
    }
}

let warmup = Match::<Warmup> { score: (0, 0), state: PhantomData };
warmup.win_rally();                // error: no method `win_rally` for Match<Warmup>
let mut game = warmup.love_all();
game.win_rally();
```

:::

## Lifetimes & Borrow Checker

### Explicit Lifetime Annotations

- **Lifetimes** `'a` name how long references are valid; annotations relate the lifetimes of references, they do not change them.

::: details since Rust 1.0

```rust
fn leader<'a>(a: &'a str, b: &'a str, a_points: u8, b_points: u8) -> &'a str {
    if a_points >= b_points { a } else { b }
} // the result lives as long as the shorter of a and b

struct Rally<'a> {
    server: &'a str, // a Rally cannot outlive the name it borrows
}

let call: &'static str = "Love all"; // 'static: valid for the whole program
```

:::

### Lifetime Elision Rules

- **Elision rules** let common signatures omit lifetimes: each elided input gets its own lifetime; with one input lifetime, outputs get it; with `&self` or `&mut self`, outputs get the lifetime of `self`.

::: details since Rust 1.0

```rust
fn first_word(call: &str) -> &str;         // = fn first_word<'a>(call: &'a str) -> &'a str

impl Game {
    fn server(&self, other: &str) -> &str;  // output tied to self
}

fn leader(a: &str, b: &str) -> &str;        // error: missing lifetime specifier
```

:::

- **Anonymous lifetime `'_`** shows an elided lifetime.

::: details since Rust 1.26

```rust
fn new_rally(server: &str) -> Rally<'_> { // Rally borrows server
    Rally { server }
}
```

:::

- **Return-position `impl Trait` captures all lifetimes in scope**, and **`use<..>`** lists only the ones it captures (since Rust 1.82).

::: details since Rust 1.85 (2024 edition)

```rust
fn rallies(log: &Vec<u8>) -> impl Iterator<Item = u8> {
    log.clone().into_iter() // 2024 edition: still keeps log borrowed while the result is used
}

fn rallies(log: &Vec<u8>) -> impl Iterator<Item = u8> + use<> {
    log.clone().into_iter() // captures nothing: log is free again
}
```

:::

### Covariant & Contravariant Lifetimes

- **Variance**: `&'a T` is **covariant** (a longer lifetime can be used where a shorter one is expected); `&'a mut T` is **invariant** in `T` (exactly that type); `fn(T)` is **contravariant** in `T` (the reverse).

::: details since Rust 1.0

```rust
fn shorten<'a>(name: &'static str) -> &'a str {
    name // covariant: 'static outlives any 'a
}

fn replace<'a>(slot: &mut &'a str, name: &'a str) {
    *slot = name;
}
let mut champion: &'static str = "saberLiou";
let challenger = String::from("rival");
replace(&mut champion, &challenger); // error: invariant, 'a must be 'static, but challenger does not live that long

fn any_call(call: &str) {}
let handler: fn(&'static str) = any_call; // contravariant: accepts any lifetime, so also 'static
```

:::

## Macros & Metaprogramming

### Declarative Macros with macro_rules!

- **`macro_rules!`** matches token patterns, ex. `$x:expr`, `$name:ident`, `$t:ty`, with repetitions `$(...),*`, and expands at compile time.

::: details since Rust 1.0

```rust
macro_rules! score {
    ($server:expr, $receiver:expr) => {
        format!("{}-{}", $server, $receiver)
    };
}

macro_rules! players {
    ($($name:expr),*) => {
        vec![$(String::from($name)),*]
    };
}

score!(21, 19);                 // "21-19"
players!("saberLiou", "rival"); // vec![String::from("saberLiou"), String::from("rival")]
```

:::

- **`$(...)?`** matches zero or one time, ex. an optional trailing comma.

::: details since Rust 1.32

```rust
macro_rules! players {
    ($($name:expr),* $(,)?) => {
        vec![$(String::from($name)),*]
    };
}

players!("saberLiou", "rival",);
```

:::

### Procedural Macros & Custom Derive

- **Procedural macros** are functions from `TokenStream` to `TokenStream`, run by the compiler, in a crate with `proc-macro = true`: **custom derive** `#[derive(Name)]`, and since Rust 1.30 **attribute** `#[name]` and **function-like** `name!(...)` macros.

::: details since Rust 1.15

```rust
// describe/src/lib.rs, with [lib] proc-macro = true in Cargo.toml
use proc_macro::TokenStream;
use quote::quote;                              // the syn and quote crates parse and generate tokens
use syn::{parse_macro_input, DeriveInput};

#[proc_macro_derive(Describe)]
pub fn derive_describe(input: TokenStream) -> TokenStream {
    let name = parse_macro_input!(input as DeriveInput).ident;
    quote! {
        impl #name {
            fn describe() -> &'static str {
                stringify!(#name)
            }
        }
    }
    .into()
}

// in a crate depending on describe
#[derive(Describe)]
struct Smash;

Smash::describe(); // "Smash"
```

:::

### Domain Specific Languages (DSLs)

- **DSLs** with `macro_rules!` accept custom syntax and expand to plain Rust.

::: details since Rust 1.0

```rust
macro_rules! game {
    ($($side:ident wins),*) => {{
        let (mut server, mut receiver) = (0, 0);
        $(
            match stringify!($side) {
                "server" => server += 1,
                _ => receiver += 1,
            }
        )*
        (server, receiver)
    }};
}

game!(server wins, receiver wins, server wins); // (2, 1)
```

:::

## Documenting with `rustdoc`

- **`///` doc comments** document the next item in Markdown, and **`//!`** the enclosing module or crate; **doc tests** in them run with `cargo test`.

::: details since Rust 1.0

````rust
//! Rally point scoring for badminton.

/// Returns the service court for the server's score.
///
/// ```
/// assert_eq!(badminton_score::service_court(19), "left");
/// ```
pub fn service_court(score: u8) -> &'static str {
    if score % 2 == 0 { "right" } else { "left" }
}
````

Then build the docs:

```sh
cargo doc --open # builds HTML into target/doc
```

:::

- **Intra-doc links** link items by path in backticks and brackets.

::: details since Rust 1.48

```rust
/// Updates a [`Game`] after each rally, see [`Game::win_rally`].
pub fn update(game: &mut Game) {}
```

:::
