import test from 'node:test';
import assert from 'node:assert/strict';
import { FEATURES, GROUPS, SKILL_DOCS, docEntries } from './docs/data.ts';
import { SKILLS } from './skills/index.ts';
import { introPending, introsOff, markSeen, resetIntros, setIntrosOff, type Flags } from './docflags.ts';

const mem = (): Flags => { const m = new Map<string, unknown>(); return { get: <T>(k: string, f: T) => (m.has(k) ? (m.get(k) as T) : f), set: (k, v) => { m.set(k, v) } } };

test('every feature and every registered skill has four non-empty sections in both languages', () => {
  for (const l of ['en', 'fa'] as const) {
    const all = docEntries(l);
    assert.equal(all.length, FEATURES.length + SKILLS.length);
    for (const e of all) { assert.equal(e.sec.length, 4, e.id); for (const t of e.sec) assert.ok(t.trim().length > 20, `${l} ${e.id}`) }
  }
  for (const s of SKILLS) assert.ok(SKILL_DOCS[s.id], `no docs for skill ${s.id}`);
  assert.deepEqual(Object.keys(SKILL_DOCS).filter(k => !SKILLS.some(s => s.id === k)), [], 'docs for a skill that does not exist');
});
test('Persian texts are Persian, entry ids are unique, groups exist', () => {
  for (const f of FEATURES) { assert.match(f.fa.join(''), /[؀-ۿ]/, f.id); assert.match(f.name.fa, /[؀-ۿ]/, f.id); assert.ok(GROUPS.some(g => g.id === f.group)) }
  for (const [id, d] of Object.entries(SKILL_DOCS)) assert.match(d.fa.join(''), /[؀-ۿ]/, id);
  const ids = docEntries('en').map(e => e.id); assert.equal(new Set(ids).size, ids.length);
});
test('first-run flags: shown once per feature, global off switch, reset', () => {
  const s = mem();
  assert.equal(introPending('alerts', s), true);
  markSeen('alerts', s);
  assert.equal(introPending('alerts', s), false);
  assert.equal(introPending('replay', s), true);
  setIntrosOff(true, s); assert.equal(introsOff(s), true); assert.equal(introPending('replay', s), false);
  resetIntros(s); assert.equal(introPending('alerts', s), true); assert.equal(introsOff(s), false);
});
