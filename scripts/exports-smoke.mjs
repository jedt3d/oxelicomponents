/**
 * After `npm run build`, assert package exports resolve and load from dist/.
 * Run from repo root: node scripts/exports-smoke.mjs
 */
import { access, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const require = createRequire(import.meta.url);

const jsEntries = [
  ".",
  "./tokens",
  "./pieces",
  "./board",
  "./ui",
  "./patterns",
];

const cssEntries = ["./styles.css", "./tokens.css"];

function resolveExport(subpath) {
  const map = pkg.exports?.[subpath];
  if (!map || typeof map !== "object") {
    throw new Error(`Missing exports entry for ${subpath}`);
  }
  const rel = map.default ?? map.import;
  if (typeof rel !== "string") {
    throw new Error(`No default condition for ${subpath}`);
  }
  return join(root, rel);
}

async function mustExist(file, label) {
  try {
    await access(file);
  } catch {
    throw new Error(`${label} missing: ${file}`);
  }
}

for (const sub of jsEntries) {
  const file = resolveExport(sub);
  await mustExist(file, sub);
  const mod = await import(pathToFileURL(file).href);
  if (sub === "." || sub === "./ui") {
    if (typeof mod.Button !== "function") {
      throw new Error(`${sub}: expected Button export`);
    }
  }
  if (sub === "." || sub === "./board") {
    if (typeof mod.Board !== "function") {
      throw new Error(`${sub}: expected Board export`);
    }
  }
  if (sub === "." || sub === "./tokens") {
    if (typeof mod.themeProps !== "function") {
      throw new Error(`${sub}: expected themeProps export`);
    }
  }
  console.log(`ok  ${sub} → ${file}`);
}

for (const sub of cssEntries) {
  const target = pkg.exports?.[sub];
  if (typeof target !== "string") {
    throw new Error(`Missing CSS export ${sub}`);
  }
  const file = join(root, target);
  await mustExist(file, sub);
  console.log(`ok  ${sub} → ${file}`);
}

// Types beside main entry
await mustExist(join(root, "dist/index.d.ts"), "types");
console.log("ok  dist/index.d.ts");

// Sanity: no CJS artifacts
try {
  require.resolve(join(root, "dist/index.cjs"));
  throw new Error("Unexpected dist/index.cjs (ESM-only package)");
} catch (err) {
  if (err instanceof Error && err.message.includes("Unexpected")) throw err;
}

console.log("exports-smoke: all clear");
