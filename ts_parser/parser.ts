import * as fs from 'fs';
import * as path from 'path';

// 1. Define a strict blueprint for our log data
interface SystemAlert {
    timestamp: string;
    level: string;
    message: string;
    diskUsagePercentage: number;
}

// 2. Locate our log files
const logFilePath = path.join(__dirname, 'sys_alert.log');
const outputFilePath = path.join(__dirname, 'alerts.json');

function parseLogs() {
    // Check if the log file even exists
    if (!fs.existsSync(logFilePath)) {
        console.error("Error: sys_alert.log not found!");
        return;
    }

    // Read the raw text file and split it into an array of lines
    const rawData = fs.readFileSync(logFilePath, 'utf-8');
    const lines = rawData.split('\n');
    
    const parsedAlerts: SystemAlert[] = [];

    // 3. Process each line
    lines.forEach(line => {
        if (!line.trim()) return; // Skip empty lines

        // Example line: "2026-06-21 21:22:43 -WARNING: High Disk Usage at 63%"
        // Split by the hyphen delimiter
        const parts = line.split(' -');
        if (parts.length < 2) return;

        const timestamp = parts[0].trim(); // "2026-06-21 21:22:43"
        const remainder = parts[1].trim(); // "WARNING: High Disk Usage at 63%"

        // Isolate the level and message
        const levelMsgSplit = remainder.split(': ');
        const level = levelMsgSplit[0]; // "WARNING"
        const message = levelMsgSplit[1]; // "High Disk Usage at 63%"

        // Use a Regular Expression to extract just the numbers from the message
        const match = message.match(/\d+/);
        const diskUsagePercentage = match ? parseInt(match[0], 10) : 0; // 63

        // Construct our strongly-typed object
        const alertObject: SystemAlert = {
            timestamp,
            level,
            message,
            diskUsagePercentage
        };

        parsedAlerts.push(alertObject);
    });

    // 4. Write the parsed array to a clean JSON file
    fs.writeFileSync(outputFilePath, JSON.stringify(parsedAlerts, null, 2), 'utf-8');
    console.log(`Success! Parsed ${parsedAlerts.length} logs and saved to alerts.json`);
}

// Run the function
parseLogs();