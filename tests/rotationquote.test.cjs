const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'../rotationquote.html'),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function run(values){
 const difference={}; const cards={children:[],insertAdjacentHTML(){},addEventListener(){}};
 for(const v of values){const output={},details={};cards.children.push({output,details,querySelectorAll(){return v.map(n=>({valueAsNumber:n,validity:{valid:Number.isFinite(n)&&n>=0}}))},querySelector(s){return s==='output'?output:details}})}
 vm.runInNewContext(script,{document:{getElementById:id=>id==='cards'?cards:difference}});
 return {outputs:cards.children.map(c=>c.output.textContent),difference:difference.textContent};
}
test('default contract comparison',()=>{const r=run([[500,21,21],[565,14,21]]);assert.deepEqual(r.outputs,['£91,250','£82,490']);assert.match(r.difference,/£8,760/)});
test('equal annual earnings',()=>assert.equal(run([[370,14,14],[370,21,21]]).difference,'Equal estimated earnings'));
test('zero rate and continuous work',()=>assert.deepEqual(run([[0,14,14],[100,1,0]]).outputs,['£0','£36,500']));
test('invalid input clears comparison',()=>{const r=run([[NaN,14,14],[100,1,0]]);assert.equal(r.outputs[0],'Invalid input');assert.equal(r.difference,'')});
