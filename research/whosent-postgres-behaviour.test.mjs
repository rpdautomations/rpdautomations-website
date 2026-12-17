// Behavioural tests for the offline PostgreSQL adapter using a deterministic pg-compatible fake.
// No network, database, credentials, personal content or third-party dependencies.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {postgresStore} from './whosent-postgres-adapter.mjs';

class FakePool {
  rows = new Map();
  released = 0;
  failInsert = false;
  async connect() {
    const pool=this;
    let snapshot;
    return {
      async query(sql, values=[]) {
        if(sql==='BEGIN') { snapshot=new Map(pool.rows); return {rows:[]}; }
        if(sql.startsWith('LOCK TABLE')) return {rows:[]};
        if(sql.startsWith('DELETE FROM whosent_cards WHERE expires_at <= CURRENT_TIMESTAMP')) {
          return {rowCount:0,rows:[]};
        }
        if(sql.startsWith('SELECT count(*)')) return {rows:[{n:pool.rows.size}]};
        if(sql.startsWith('INSERT INTO whosent_cards')) {
          if(pool.failInsert) throw new Error('injected insert failure');
          const [id,sample,revoke_digest]=values;
          pool.rows.set(id,{id,sample,revoke_digest,reported:false});
          return {rowCount:1,rows:[]};
        }
        if(sql==='COMMIT') return {rows:[]};
        if(sql==='ROLLBACK') { pool.rows=snapshot; return {rows:[]}; }
        throw new Error('unexpected client query: '+sql);
      },
      release() { pool.released++; }
    };
  }
  async query(sql, values=[]) {
    if(sql.startsWith('SELECT sample')) {
      const row=this.rows.get(values[0]);
      return {rows:row && !row.reported ? [{sample:row.sample}] : []};
    }
    if(sql.startsWith('DELETE FROM whosent_cards WHERE id=')) {
      const [id,digest]=values, row=this.rows.get(id);
      const matches=row && row.revoke_digest.equals(digest);
      if(matches) this.rows.delete(id);
      return {rowCount:matches?1:0,rows:[]};
    }
    if(sql.startsWith('DELETE FROM whosent_cards WHERE expires_at')) return {rowCount:0,rows:[]};
    throw new Error('unexpected pool query: '+sql);
  }
}

const pool=new FakePool();
const store=postgresStore(pool);
const created=await store.create('robin');
assert.match(created.id,/^[a-f0-9]{64}$/);
assert.equal(await store.read(created.id) instanceof Object,true);
assert.deepEqual(await store.read(created.id),{sample:'robin'});
assert.equal(await store.revoke(created.id,'0'.repeat(64)),false);
assert.equal(await store.revoke(created.id,created.revoke),true);
assert.equal(await store.read(created.id),null);
assert.equal(pool.released,1);

const before=pool.rows.size;
await assert.rejects(()=>store.create('private-message'),/fictional presets only/);
assert.equal(pool.rows.size,before);
assert.equal(pool.released,1);

pool.failInsert=true;
await assert.rejects(()=>store.create('holly'),/injected insert failure/);
assert.equal(pool.rows.size,before,'failed transaction must restore prior rows');
assert.equal(pool.released,2,'client must be released after rollback');

assert.equal(await store.read('../invalid'),null);
assert.equal(await store.revoke('not-a-token','not-a-token'),false);
console.log('PostgreSQL adapter behavioural tests passed: create/read/revoke, invalid input, rollback and client release (fake pool; no live PostgreSQL exercised)');

// Serialized capacity guard: 100 live rows are allowed; the next creation is rejected.
const capacityPool=new FakePool();
const capacityStore=postgresStore(capacityPool);
for(let i=0;i<100;i++) await capacityStore.create(i%2===0?'robin':'holly');
await assert.rejects(()=>capacityStore.create('robin'),/capacity/);
assert.equal(capacityPool.rows.size,100,'capacity rejection must not insert an extra card');
assert.equal(capacityPool.released,101,'capacity rejection must release its transaction client');
console.log('Capacity boundary passed: 100 accepted, 101st rejected (sequential fake pool; PostgreSQL locking still requires live integration)');
