use std::time::Duration;
use tokio::time::{self, MissedTickBehavior};

#[tokio::main]
async fn main() -> std::io::Result<()> {
    println!("Hello, world! Press Ctrl+C to stop.");
    let mut interval = time::interval(Duration::from_secs(5));
    interval.set_missed_tick_behavior(MissedTickBehavior::Skip);
    interval.tick().await;

    loop {
        tokio::select! {
            _ = interval.tick() => println!("Working..."),
            result = tokio::signal::ctrl_c() => {
                result?;
                println!("Goodbye!");
                break;
            }
        }
    }
    Ok(())
}
