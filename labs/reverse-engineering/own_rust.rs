// Self-authored Rust fixture for offline educational binary analysis.
use std::env;
fn classify(n: u32) -> &'static str {
    if n == 0 { "zero" } else if n < 10 { "small" } else { "large" }
}
fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() != 2 {
        eprintln!("usage: own_rust NUMBER_0_TO_100");
        std::process::exit(2);
    }
    let count = match args[1].parse::<u32>() {
        Ok(v) if v <= 100 => v,
        _ => { eprintln!("invalid input"); std::process::exit(2); }
    };
    println!("DYRAXIUM:{}:{}", count, classify(count));
}
