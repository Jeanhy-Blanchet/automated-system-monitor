
#!/usr/bin/env bash

# --- CONFIGURATION ---
THRESHOLD=10
LOG_FILE="$HOME/automation_labs/sys_alert.log"

# 1.Capture the disk usage percentage
CURRENT_USAGE=$(df -h / | awk 'NR==2 {print $5}' | sed 's/%//')
echo "Current Disk Usage is at: ${CURRENT_USAGE}%"

# 2. Check if usage exceeds the threshold
if [ "$CURRENT_USAGE" -gt "$THRESHOLD" ]; then
echo "ALERT: Disk usage has exceeded ${THRESHOLD}%!"

# Append the alert to our log file with a timestamp
echo "$(date '+%Y-%m-%d %H:%M:%S') -WARNING: High Disk Usage at ${CURRENT_USAGE}%" >> "$LOG_FILE"
else
echo "System healthy. Disk usage is within safe parameters."
fi