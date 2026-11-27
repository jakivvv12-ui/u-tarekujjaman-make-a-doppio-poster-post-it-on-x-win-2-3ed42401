import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POST.json');
const targetPath = join(outputDir, 'POST.json');

if (!existsSync(sourcePath)) {
  console.error(`POST.json not found at ${sourcePath}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(sourcePath, targetPath);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy POST.json to ${targetPath}: ${message}`);
  process.exit(1);
}
