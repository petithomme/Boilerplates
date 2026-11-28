use std::time::Duration;
use tokio::time::{self, MissedTickBehavior};

#[tokio::main]
async fn main() -> std::io::Result<()> {
    println!("Hello, world! Press Ctrl+C to stop.");
    let mut interval = heartbeat_interval();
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

fn heartbeat_interval() -> time::Interval {
    let mut interval = time::interval(Duration::from_secs(5));
    interval.set_missed_tick_behavior(MissedTickBehavior::Skip);
    interval
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test(start_paused = true)]
    async fn heartbeat_ticks_every_five_seconds() {
        let mut interval = heartbeat_interval();
        let first = interval.tick().await;
        let second = interval.tick().await;

        assert_eq!(second - first, Duration::from_secs(5));
    }
}
