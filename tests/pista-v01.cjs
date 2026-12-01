const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(process.argv[2] || path.join(__dirname, '../prototypes/pista/v0.1/index.html'), 'utf8');
const ctx = {module:{exports:{}}};
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], ctx);
const {makeGame} = ctx.module.exports;
const snap = s => JSON.stringify(s);
const legal = s => s.queue.filter(a => !s.heavy || a.heavy);
const order = (a,b) => a.deadline-b.deadline || a.id-b.id;
const mult = (s,a) => s.lastRoute===a.route ? Math.min(3,s.combo+1) : 1;
const policies = {
  idle: () => null,
  deadline: s => legal(s).sort(order)[0]?.id ?? null,
  greedy: s => legal(s).sort((a,b)=>b.points*mult(s,b)-a.points*mult(s,a)||order(a,b))[0]?.id ?? null,
  balanced: s => legal(s).sort((a,b)=>Number(b.deadline===s.turn)-Number(a.deadline===s.turn)||b.points*mult(s,b)-a.points*mult(s,a)||order(a,b))[0]?.id ?? null,
  random: (s,r) => {const a=legal(s);return a.length?a[Math.floor(r()*a.length)].id:null;}
};
function run(seed,policy){
  const g=makeGame(seed); let x=(seed^0x9e3779b9)>>>0; const rng=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296;};
  let moves=0, waits=0, forced=0;
  while(!g.s.done){
    const s=g.s, old=JSON.parse(snap(s)); const id=policy(s,rng);
    assert.equal(g.step(-1),false);assert.equal(snap(s),snap(old));
    const blocked=s.heavy&&s.queue.find(a=>!a.heavy);
    if(blocked){assert.equal(g.step(blocked.id),false);assert.equal(snap(s),snap(old));}
    const a=old.queue.find(a=>a.id===id);
    if(id===null){waits++;if(!legal(s).length)forced++;}
    assert.equal(g.step(id),true);moves++;
    const expired=old.queue.filter(b=>b.id!==id&&b.deadline<=old.turn).length;
    assert.equal(s.rep,Math.max(0,old.rep-expired));
    assert.equal(s.score,old.score+(a?a.points*mult(old,a):0));
    assert.equal(s.combo,a?mult(old,a):0);assert.equal(s.heavy,a? a.heavy:false);
    assert.equal(s.done,old.turn===12||s.rep===0);
    assert.equal(s.turn,old.turn+Number(!s.done));
    assert.equal(s.won,s.done&&s.rep>0&&s.score>=160);
    assert.equal(new Set(s.queue.map(a=>a.id)).size,s.queue.length);
    assert(s.queue.every(a=>a.deadline>old.turn));assert(moves<=12);
  }
  const end=snap(g.s);assert.equal(g.step(null),false);assert.equal(snap(g.s),end);
  return {won:g.s.won,score:g.s.score,rep:g.s.rep,waits,forced};
}
const n=1000, results={};
for(const [name,policy] of Object.entries(policies)){
  let wins=0,score=0,rep=0,waits=0,forced=0;
  for(let seed=1;seed<=n;seed++){
    const a=run(seed,policy);assert.deepEqual(a,run(seed,policy));
    wins+=Number(a.won);score+=a.score;rep+=a.rep;waits+=a.waits;forced+=a.forced;
  }
  results[name]={wins,meanScore:score/n,meanRep:rep/n,meanWaits:waits/n,meanForced:forced/n};
}
assert.equal(results.idle.wins,0);
console.log(JSON.stringify({seeds:n,executions:n*Object.keys(policies).length*2,results},null,2));
