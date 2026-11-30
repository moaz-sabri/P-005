import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { STRINGS, TOPICS, FAQ } from "../src/js/i18n/strings.js";
import { CATEGORIES, NOTE_KINDS, SESSION_STATUS } from "../src/js/domain/schema.js";

test("every key has Arabic and English", () => {
    for (const [key, pair] of Object.entries(STRINGS)) assert.ok(pair.length === 2 && pair.every(Boolean), key);
});

test("every used key exists", async () => {
    const keys = [
        ...CATEGORIES.map(c => `cat_${c[0]}`), ...NOTE_KINDS.map(k => k[0]), ...SESSION_STATUS,
        ...["off", "on", "locked", "error", "unsupported"].map(s => `auto_${s}`),
        ...[0, 1, 2, 3, 4, 5, 6].map(d => `d${d}`)
    ];
    for (const name of await readdir("src/js", { recursive: true })) {
        if (!name.endsWith(".js")) continue;
        const code = await readFile(`src/js/${name}`, "utf8");
        keys.push(...[...code.matchAll(/\bt\("([A-Za-z0-9_]+)"/g)].map(m => m[1]));
        keys.push(...[...code.matchAll(/\bfield\("([A-Za-z]+)"(?!, \{\s*label)/g)].map(m => m[1]).filter(k => !["lines", "quickMinutes", "quickDate"].includes(k)));
    }
    for (const key of keys) assert.ok(STRINGS[key], key);
});

test("guide topics are complete and every tip points to one", async () => {
    const pairs = [...TOPICS.flatMap(x => [x.title, x.tip, ...x.steps]), ...FAQ.flat()];
    assert.ok(pairs.every(p => p.length === 2 && p.every(Boolean)));
    const ids = new Set(TOPICS.map(x => x.id));
    const main = await readFile("src/js/main.js", "utf8");
    const tips = main.match(/const TIPS = \{(.*)\}/)[1];
    for (const [, id] of tips.matchAll(/"([a-z]+)"/g)) assert.ok(ids.has(id), id);
});
