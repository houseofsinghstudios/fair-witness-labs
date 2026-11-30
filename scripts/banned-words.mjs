/**
 * Fails if any page uses words the brand never uses (see website/01-global-elements.md).
 * "safe", "certified" and "protected" are allowed only in sentences where we say we never claim them,
 * so they are not checked here; review those by eye.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const banned = [/\bcompliant\b/i, /\bcompliance\b/i, /\bguarantee(d)?\b/i, /lawsuit proof/i, /\billegal\b/i,
  /\bunlawful\b/i, /\bviolation\b/i, /\bcertify\b/i, /ADA approved/i, /you will be sued/i, /avoid lawsuits/i, /100%/];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx|ts)$/.test(f) ? [p] : [];
  });
}

let hits = 0;
for (const file of walk("src")) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const re of banned) if (re.test(line)) { hits++; console.log(`${file}:${i + 1}  ${re}  ${line.trim().slice(0, 100)}`); }
  });
}
console.log(hits ? `${hits} banned word(s) found.` : "No banned words found.");
process.exit(hits ? 1 : 0);
