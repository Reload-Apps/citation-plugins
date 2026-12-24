#!/usr/bin/env node
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

async function collectJsonFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const results = [];
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await collectJsonFiles(full)));
    } else if (entry.name.endsWith(".json")) {
      results.push(full);
    }
  }
  return results;
}

const jsonFiles = await collectJsonFiles(".");
assert.ok(jsonFiles.length > 0, "Expected JSON manifest files");

for (const file of jsonFiles) {
  const raw = await readFile(file, "utf8");
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Invalid JSON in ${file}: ${err.message}`);
  }
  const base = path.basename(file);
  if (/^server(?:-[a-z0-9-]+)?\.json$/.test(base)) {
    assert.equal(typeof parsed.name, "string", `${file} must have a string name`);
    assert.ok(
      parsed.name.startsWith("co.citation/"),
      `${file}: expected name to start with "co.citation/", got "${parsed.name}"`
    );
  }
  console.log(`PASS [json]: ${file}`);
}

const license = await readFile("LICENSE", "utf8");
assert.ok(
  license.includes("Shark Intelligence - FZCO"),
  'LICENSE must contain "Shark Intelligence - FZCO"'
);
assert.ok(
  !license.includes("SHARK INTELLIGENCE") && !/reload\s+technologies|reload\s+teknoloji|Reload-Apps/i.test(license) && !/\bRELOAD\b/.test(license),
  "LICENSE must not contain all-caps SHARK INTELLIGENCE or RELOAD entity names"
);
console.log("PASS [LICENSE]: Shark Intelligence - FZCO verified");
