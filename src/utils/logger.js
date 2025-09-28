// Use exact environment variable (no .js, no hardcoded suffix)
const LOGGING_API = `${process.env.NEXT_PUBLIC_SITE_URL}/api/frontend-log/`;
const isDev = process.env.NODE_ENV === "development"; // Toggle logging by env

/**
 * Sends a formatted log message to the backend
 * Adds ISO timestamp for context
 */
const logToFile = async (message) => {
  const timestamp = new Date().toISOString();
  const formatted = `[${timestamp}] ${message}`;

  try {
    await fetch(LOGGING_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: formatted }),
    });
  } catch (error) {
    // Console fallback (will only show in dev)
    console.error(" Failed to send log to backend:", error);
  }
};

/**
 * Format log arguments into strings
 */
const formatArg = (arg) =>
  typeof arg === "object" ? JSON.stringify(arg) : String(arg);

//  Prevent SSR/Build-time execution + skip for production
if (typeof window !== "undefined" && isDev) {
  const originalConsole = { ...console };

  console.log = (...args) => {
    originalConsole.log(...args);
    logToFile(`INFO: ${args.map(formatArg).join(" ")}`);
  };

  console.warn = (...args) => {
    originalConsole.warn(...args);
    logToFile(`WARN: ${args.map(formatArg).join(" ")}`);
  };

  console.error = (...args) => {
    originalConsole.error(...args);
    logToFile(`ERROR: ${args.map(formatArg).join(" ")}`);
  };
}

//  Optional logger export if you want to use logger.info()
const logger = {
  info: (...args) => console.log(...args),
  warn: (...args) => console.warn(...args),
  error: (...args) => console.error(...args),
};

export default logger;