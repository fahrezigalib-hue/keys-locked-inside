import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "We locked ourselves in because the spare key keeps bragging to the neighbors it could replace us, and we wanted one night where you stood on the porch and missed us properly.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} characters) to ${join(outputDir, "entry.txt")}`);
