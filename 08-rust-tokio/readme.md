# Rust + Tokio

Requires Rust 1.85+ and Cargo (Rust edition 2024).

Run these commands from this folder:

```sh
cargo run --locked
```

`src/main.rs` starts the Tokio async runtime, prints a greeting, and performs
a small task every five seconds. Replace the interval branch with your async
work. Ctrl+C exits the loop cleanly. This is a console starter.

Build an optimized executable:

```sh
cargo build --locked --release
./target/release/tokio-starter
```

On Windows, run `target\release\tokio-starter.exe`. `Cargo.lock` records the
resolved dependencies. Check formatting with `cargo fmt -- --check` and lint
with `cargo clippy --locked -- -D warnings`.

[Framework documentation](https://tokio.rs/tokio/tutorial).

## Tests

The single test checks the heartbeat interval using Tokio’s virtual clock, so it does not wait five seconds.

```sh
cargo test --locked
```
