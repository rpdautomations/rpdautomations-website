// Offline prototype only. Never import into the public static site.
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import assert from 'node:assert/strict';
const token = () => randomBytes(32).toString('hex');
const digest = s => createHash('sha256').update(s).digest();
const valid = s => typeof s === 'string' && /^[a-f0-9]{64}$/.test(s);
export function store(now = Date.now) {
  const cards = new Map();
  const sweep = () => { for (const [id,c] of cards) if (c.until <= now()) cards.delete(id); };
  function lookup(id) { sweep(); return valid(id) ? cards.get(id) : undefined; }
  return {
    create(sample) {
      sweep();
      if (!['robin','holly'].includes(sample)) throw Error('fictional presets only');
      if (cards.size >= 100) throw Error('capacity');
      const id = token(), revoke = token();
      cards.set(id,{sample, secret:digest(revoke), until:now()+86400000, reported:false});
      return {id,revoke};
    },
    read(id) { const c=lookup(id); return c && !c.reported ? {sample:c.sample} : null; },
    revoke(id,key) { const c=lookup(id); return !!(c && valid(key) && timingSafeEqual(c.secret,digest(key)) && cards.delete(id)); },
    report(id) { const c=lookup(id); if (!c) return false; c.reported=true; return true; }
  };
}
// Run: node research/whosent-storage-prototype.mjs
let time=0;
const s=store(()=>time), a=s.create('robin'), b=s.create('holly');
assert.notEqual(a.id,b.id);
assert.notEqual(a.id,a.revoke);
assert.deepEqual(s.read(a.id),{sample:'robin'});
assert.equal(s.read('bad'),null);
assert.equal(s.revoke(a.id,b.revoke),false);
assert.equal(s.report(a.id),true);
assert.equal(s.read(a.id),null);
assert.deepEqual(s.read(b.id),{sample:'holly'});
assert.equal(s.revoke(a.id,a.revoke),true);
assert.throws(()=>s.create('private message'));
time=86400000;
assert.equal(s.read(b.id),null);
console.log('fictional storage checks passed');
// Not production: no HTTP layer, durable storage, request rate limiting,
// moderator review, authentication, or payment support. Reports hide a
// sample immediately; production requires abuse-resistant review.
