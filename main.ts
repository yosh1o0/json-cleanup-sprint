// Writes the entry text: the source of a Node.js 22 program that solves
// the JSON cleanup task (first record per id, ascending numeric id,
// every field preserved). The same program lives in solution.js so it
// can be run and tested directly; this file hands it in as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// JSON Cleanup: keep the first record per id, sort by ascending numeric
// id, preserve every field. Node.js 22, standard library only.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: a Map remembers the first record seen for each id; later
// duplicates (whatever data they carry) are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Explicit numeric comparison (never subtraction, never strings), so
// negatives and the largest safe integers order by value. An empty
// input simply yields [].
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program);
