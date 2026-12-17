// Offline PostgreSQL adapter; injected pg-compatible pool, no provisioning.
import {randomBytes,createHash} from 'node:crypto';
const valid=x=>typeof x==='string' && /^[a-f0-9]{64}$/.test(x);
const token=()=>randomBytes(32).toString('hex');
const digest=x=>createHash('sha256').update(x).digest();
export function postgresStore(pool){
 return {
  async create(sample){
   if(!['robin','holly'].includes(sample)) throw Error('fictional presets only');
   const c=await pool.connect();
   try{
    await c.query('BEGIN');
    await c.query('LOCK TABLE whosent_cards IN SHARE ROW EXCLUSIVE MODE');
    await c.query('DELETE FROM whosent_cards WHERE expires_at <= CURRENT_TIMESTAMP');
    const n=await c.query('SELECT count(*)::int AS n FROM whosent_cards');
    if(n.rows[0].n>=100) throw Error('capacity');
    const id=token(),revoke=token();
    await c.query("INSERT INTO whosent_cards(id,sample,revoke_digest,expires_at) VALUES ($1,$2,$3,CURRENT_TIMESTAMP + interval '24 hours')",[id,sample,digest(revoke)]);
    await c.query('COMMIT');
    return {id,revoke};
   }catch(e){try{await c.query('ROLLBACK')}catch{} throw e;}finally{c.release();}
  },
  async read(id){
   if(!valid(id)) return null;
   const r=await pool.query('SELECT sample FROM whosent_cards WHERE id=$1 AND expires_at > CURRENT_TIMESTAMP AND NOT reported',[id]);
   return r.rows[0]??null;
  },
  async revoke(id,key){
   if(!valid(id)||!valid(key)) return false;
   const r=await pool.query('DELETE FROM whosent_cards WHERE id=$1 AND revoke_digest=$2 AND expires_at > CURRENT_TIMESTAMP',[id,digest(key)]);
   return r.rowCount===1;
  },
  async purge(){return (await pool.query('DELETE FROM whosent_cards WHERE expires_at <= CURRENT_TIMESTAMP')).rowCount;}
 };
}
// No public report endpoint, HTTP integration, real content or payment.
// All writers must honor the same table lock. Requires real PostgreSQL tests.
