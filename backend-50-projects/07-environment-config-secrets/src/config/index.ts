import { envSchema } from "./schema";
import type { EnvConfig } from "../types";

function loadConfig(): Readonly<EnvConfig> {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error("\n========== CONFIG VALIDATION FAILED ==========");
    console.error("The following environment variables are missing or invalid:\n");

    for (const issue of result.error.issues) {
      const path = issue.path.join(".");
      console.error(`  - ${path}: ${issue.message}`);
    }

    console.error("\nCheck your .env file and ensure all required vars are set.");
    console.error("================================================\n");
    process.exit(1);
  }

  const config = Object.freeze(result.data);
  console.log(`[config] Loaded config for environment: ${config.NODE_ENV}`);
  console.log(`[config] Port: ${config.PORT} | Log level: ${config.LOG_LEVEL}`);

  return config;
}

export const config = loadConfig();
