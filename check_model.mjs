import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { Script } from "node:vm";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Script(script); // Syntax check without executing browser logic.
const ids = [...script.matchAll(/^org\('([^']+)'/gm)].map(m => m[1]);
const french = script.match(/const french=\{([\s\S]+?)\n\}/)[1];
const names = new Map([...french.matchAll(/(\w+):'([^']+)'/g)].map(m => [m[1],m[2]]));
assert.equal(new Set(ids).size, ids.length);
assert.equal(ids.length, 39);
for (const id of ids) assert.ok(names.get(id), "Missing translation for " + id);
const { meta } = JSON.parse(script.match(/const \{meta,paths\}=(\{.*\});/)[1]);
const raw = Buffer.from(script.match(/const raw=atob\('([^']+)'/)[1], "base64");
const vertices = meta.reduce((total, row) => total + row[1], 0);
assert.equal(raw.length, vertices * 13);
console.log(ids.length, "bilingual entries and",vertices,"packed records verified");
