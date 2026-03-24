import pino from "pino";
import { getRequestId } from "./context";

const rootLogger = pino({
  level: process.env.LOG_LEVEL || "debug",
  timestamp: pino.stdTimeFunctions.isoTime,
  formatters: {
    level(label) {
      return { level: label };
    },
  },
  base: {
    service: "order-processing-api",
  },
});

/**
 * Returns a child logger bound with the current requestId from AsyncLocalStorage.
 * If no requestId is in context, returns the root logger.
 */
export function getLogger(component?: string): pino.Logger {
  const requestId = getRequestId();
  const bindings: Record<string, string> = {};

  if (requestId) {
    bindings.requestId = requestId;
  }
  if (component) {
    bindings.component = component;
  }

  return Object.keys(bindings).length > 0
    ? rootLogger.child(bindings)
    : rootLogger;
}

export default rootLogger;
