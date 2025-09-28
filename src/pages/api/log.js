import fs from "fs";
import path from "path";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { message } = req.body;
    const logsDir = path.join(process.cwd(), "logs");
    const archiveDir = path.join(logsDir, "archive");
    const logFilePath = path.join(logsDir, "frontend.log");
    const MAX_LOG_SIZE = 5 * 1024 * 1024; // 5MB

    try {
      // Ensure logs & archive folders exist

      // Inside try block
      console.log("📁 Log dir:", logsDir);
      console.log("📝 About to write:", logFilePath);
      console.log("📏 File exists?", fs.existsSync(logFilePath));

      if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
      if (!fs.existsSync(archiveDir)) fs.mkdirSync(archiveDir, { recursive: true });

      // Check log file size & rotate if necessary
      if (fs.existsSync(logFilePath)) {
        const stats = fs.statSync(logFilePath);
        if (stats.size >= MAX_LOG_SIZE) {
          const timestamp = new Date().toISOString().replace(/[:.]/g, "-"); // Format: 2025-02-24T14-05-30
          const archiveFilePath = path.join(archiveDir, `frontend-${timestamp}.log`);
          fs.renameSync(logFilePath, archiveFilePath); // Move old log file to archive
        }
      }

      // Append new log entry
      const logEntry = `${new Date().toISOString()} - ${message}\n`;
      fs.appendFileSync(logFilePath, logEntry, { flag: "a" });

      res.status(200).json({ success: true });
    } catch (error) {
      console.error("❌ Error writing to log file:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}