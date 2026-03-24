import * as fs from "fs";
import * as readline from "readline";

/**
 * Log query script — reads newline-delimited JSON logs from a file
 * and filters by requestId, level, and/or time range.
 *
 * Usage:
 *   ts-node scripts/query-logs.ts <logfile> [--requestId <id>] [--level <level>] [--from <iso>] [--to <iso>]
 *
 * Examples:
 *   ts-node scripts/query-logs.ts app.log --requestId abc-123
 *   ts-node scripts/query-logs.ts app.log --level error
 *   ts-node scripts/query-logs.ts app.log --from 2024-01-01T00:00:00Z --to 2024-01-02T00:00:00Z
 *   ts-node scripts/query-logs.ts app.log --level info --requestId abc-123
 */

interface LogEntry {
  level: string | number;
  time: string;
  requestId?: string;
  [key: string]: unknown;
}

interface QueryFilters {
  requestId?: string;
  level?: string;
  from?: Date;
  to?: Date;
}

// Pino level numbers to names
const LEVEL_NAMES: Record<number, string> = {
  10: "trace",
  20: "debug",
  30: "info",
  40: "warn",
  50: "error",
  60: "fatal",
};

function parseArgs(args: string[]): { filePath: string; filters: QueryFilters } {
  if (args.length < 1) {
    console.error(
      "Usage: ts-node scripts/query-logs.ts <logfile> [--requestId <id>] [--level <level>] [--from <iso>] [--to <iso>]"
    );
    process.exit(1);
  }

  const filePath = args[0];
  const filters: QueryFilters = {};

  for (let i = 1; i < args.length; i++) {
    switch (args[i]) {
      case "--requestId":
        filters.requestId = args[++i];
        break;
      case "--level":
        filters.level = args[++i];
        break;
      case "--from":
        filters.from = new Date(args[++i]);
        break;
      case "--to":
        filters.to = new Date(args[++i]);
        break;
      default:
        console.error(`Unknown argument: ${args[i]}`);
        process.exit(1);
    }
  }

  return { filePath, filters };
}

function normalizeLevel(level: string | number): string {
  if (typeof level === "number") {
    return LEVEL_NAMES[level] || String(level);
  }
  return level.toLowerCase();
}

function matchesFilters(entry: LogEntry, filters: QueryFilters): boolean {
  if (filters.requestId && entry.requestId !== filters.requestId) {
    return false;
  }

  if (filters.level) {
    const entryLevel = normalizeLevel(entry.level);
    if (entryLevel !== filters.level.toLowerCase()) {
      return false;
    }
  }

  if (filters.from || filters.to) {
    const entryTime = new Date(entry.time);
    if (filters.from && entryTime < filters.from) {
      return false;
    }
    if (filters.to && entryTime > filters.to) {
      return false;
    }
  }

  return true;
}

async function queryLogs(): Promise<void> {
  const { filePath, filters } = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const rl = readline.createInterface({
    input: fs.createReadStream(filePath, "utf-8"),
    crlfDelay: Infinity,
  });

  let matchCount = 0;
  let totalCount = 0;

  for await (const line of rl) {
    if (!line.trim()) continue;

    totalCount++;

    try {
      const entry = JSON.parse(line) as LogEntry;

      if (matchesFilters(entry, filters)) {
        matchCount++;
        console.log(JSON.stringify(entry, null, 2));
        console.log("---");
      }
    } catch {
      // Skip non-JSON lines (e.g., pino-pretty output accidentally in the file)
    }
  }

  console.error(`\nQuery complete: ${matchCount} matching entries out of ${totalCount} total`);

  const appliedFilters = Object.entries(filters)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}=${v instanceof Date ? v.toISOString() : v}`)
    .join(", ");

  if (appliedFilters) {
    console.error(`Filters: ${appliedFilters}`);
  } else {
    console.error("No filters applied (showing all entries)");
  }
}

queryLogs().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
