# Cloud-Integrated Infrastructure Health Monitor

An automated, cross-platform system utility that actively monitors local system infrastructure health and leverages asynchronous TypeScript runtimes to parse raw metrics and fire event-driven webhooks to cloud API monitoring dashboards.

## Architecture Pipeline

- **Data Harvesting (Bash):** A automated cron utility runs on a routine schedule to ingest bare-metal partition sizes, sanitize strings via text streams (`awk`, `sed`), and pipe logs into a local capture matrix.
- **Data Engineering & Type Validation (TypeScript/Node.js):** A lightweight daemon monitors metrics via type-safe schemas (`interfaces`), deserializes structured strings into unified JSON data models, and executes threshold checks.
- **Cloud Notification Services (Axios):** When a system policy is breached, the network engine maps objects to standard schemas and delivers automated `POST` requests to public telemetry API targets.

## Project Structure

```text
automation_labs/
├── system_monitor.sh    # Operating system shell agent
├── ts_parser/
│   ├── notifier.ts      # TypeScript log parser & cloud notifier
│   ├── tsconfig.json    # Strict TypeScript configuration engine
│   ├── package.json     # Node.js project manifests
└── sys_alert.log       # Active file-stream target