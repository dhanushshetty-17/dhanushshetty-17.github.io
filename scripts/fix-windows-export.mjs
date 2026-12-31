import { copyFile, readdir } from "node:fs/promises";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";

if (process.platform !== "win32") process.exit(0);

const output = fileURLToPath(new URL("../out/", import.meta.url));

// Next.js 16.5 can export nested prefetch files on Windows. The browser
// requests the same payloads with dot-separated filenames on static hosts.
for (const filename of await readdir(output, { recursive: true })) {
  const parts = filename.split(sep);
  const firstSegment = parts.findIndex((part) => part.startsWith("__next."));
  if (!filename.endsWith(".txt") || firstSegment < 0 || firstSegment === parts.length - 1) continue;

  const flattenedName = parts.slice(firstSegment).join(".");
  const target = join(output, ...parts.slice(0, firstSegment), flattenedName);
  await copyFile(join(output, filename), target);
}
