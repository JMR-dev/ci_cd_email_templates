#!/usr/bin/env node

import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import {
  APP_NAME_PLACEHOLDER,
  DEFAULT_OUTPUT_DIR,
  TEMPLATE_FILE_NAMES,
  renderAllTemplates
} from "./index.js";

async function main(): Promise<void> {
  const appName = process.env.APP_NAME?.trim() || APP_NAME_PLACEHOLDER;
  const outputDir = resolve(process.cwd(), process.env.OUTPUT_DIR?.trim() || DEFAULT_OUTPUT_DIR);
  const templates = await renderAllTemplates({ appName });

  await mkdir(outputDir, { recursive: true });

  await Promise.all([
    writeFile(resolve(outputDir, TEMPLATE_FILE_NAMES.success), templates.success, "utf8"),
    writeFile(resolve(outputDir, TEMPLATE_FILE_NAMES.failure), templates.failure, "utf8")
  ]);

  process.stdout.write(
    [
      `Rendered templates for ${appName}`,
      `Output directory: ${outputDir}`,
      "",
      `=== ${TEMPLATE_FILE_NAMES.success} ===`,
      templates.success.trimEnd(),
      "",
      `=== ${TEMPLATE_FILE_NAMES.failure} ===`,
      templates.failure.trimEnd(),
      ""
    ].join("\n")
  );
}

await main();
