#!/usr/bin/env node
/**
 * Asset reference guard.
 *
 * Scans source for /assets/... references and verifies every file exists in
 * public/ with the exact filename case. A case-insensitive local filesystem
 * will happily serve `Hero-Portrait.png`; a Linux host will 404 it. This runs
 * before `next build` so broken thumbnails cannot reach production again.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const sourceDir = path.join(root, "src");
const extensions = new Set([".ts", ".tsx", ".js", ".jsx", ".css"]);
const assetPattern = /["'`(](\/assets\/[A-Za-z0-9._\-\/]+)["'`)]/g;

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (extensions.has(path.extname(entry.name))) files.push(full);
  }
  return files;
}

function exactCaseExists(assetPath) {
  const segments = assetPath.replace(/^\/+/, "").split("/");
  let current = publicDir;

  for (const segment of segments) {
    let entries;
    try {
      entries = fs.readdirSync(current);
    } catch {
      return false;
    }
    if (!entries.includes(segment)) return false;
    current = path.join(current, segment);
  }

  try {
    return fs.statSync(current).isFile();
  } catch {
    return false;
  }
}

const references = new Map();

for (const file of walk(sourceDir)) {
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(assetPattern)) {
    const asset = match[1];
    if (!references.has(asset)) references.set(asset, new Set());
    references.get(asset).add(path.relative(root, file));
  }
}

const missing = [];
for (const [asset, sources] of references) {
  if (!exactCaseExists(asset)) {
    missing.push({ asset, sources: [...sources] });
  }
}

if (missing.length > 0) {
  console.error("\n✗ Asset check failed — referenced files are missing or mis-cased:\n");
  for (const item of missing) {
    console.error(`  ${item.asset}`);
    for (const source of item.sources) console.error(`    ← ${source}`);
  }
  console.error("\nFix the path against public/ before building.\n");
  process.exit(1);
}

console.log(
  `✓ Asset check passed — ${references.size} referenced asset${
    references.size === 1 ? "" : "s"
  } verified in public/.`,
);
