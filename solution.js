// JSON Cleanup: keep the first record per id, sort by ascending numeric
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

process.stdout.write(JSON.stringify(cleaned) + "\n");
