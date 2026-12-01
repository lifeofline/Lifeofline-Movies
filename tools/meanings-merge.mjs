// Merge a batch of sher meanings into public/sher-meanings.js.
// Usage: node tools/meanings-merge.mjs /path/to/batch.json
// batch.json shape: { "<ghazalNo>": [ { en, hi, ur, words:{en:[[t,g]],hi:[...],ur:[...]} }, ... ], ... }
// Preserves the file's header comment and the meaningFor() footer exactly; only the
// MEANINGS object body is replaced (existing ghazals kept, new ones added/overwritten).
import fs from "fs";

const batchPath = process.argv[2];
if (!batchPath) { console.error("usage: node tools/meanings-merge.mjs <batch.json>"); process.exit(1); }
const batch = JSON.parse(fs.readFileSync(batchPath, "utf8"));

const fileUrl = new URL("../public/sher-meanings.js", import.meta.url);
const text = fs.readFileSync(fileUrl, "utf8");

const START = "export const MEANINGS = ";
const END = ";\n\n// Return the meaning";
const s = text.indexOf(START);
const e = text.indexOf(END, s);
if (s < 0 || e < 0) { console.error("could not find MEANINGS markers in sher-meanings.js"); process.exit(1); }

const header = text.slice(0, s + START.length);
const footer = text.slice(e); // begins with ";\n\n// Return the meaning..."
const current = JSON.parse(text.slice(s + START.length, e));

const merged = { ...current, ...batch };
fs.writeFileSync(fileUrl, header + JSON.stringify(merged, null, 1) + footer);

const total = Object.values(merged).reduce((a, v) => a + v.length, 0);
console.log(`merged ${Object.keys(batch).length} ghazal(s); file now has ${Object.keys(merged).length} ghazals, ${total} shers`);
