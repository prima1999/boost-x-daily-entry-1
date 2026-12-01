import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(targetDir, { recursive: true });
  copyFileSync(join(sourceDir, "POSTS.json"), join(targetDir, "POSTS.json"));
} catch (failure) {
  console.error(`Copy of POSTS.json failed: ${failure}`);
  process.exit(1);
}
