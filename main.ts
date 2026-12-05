import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

function run(): void {
  let bytes: Buffer;
  try {
    bytes = readFileSync(entryPath);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Could not read ${entryPath}: ${reason}\n`);
    process.exit(1);
  }

  if (bytes.length === 0) {
    process.stderr.write(`Refusing to print an empty entry: ${entryPath}\n`);
    process.exit(1);
  }

  process.stdout.write(bytes);
}

run();
