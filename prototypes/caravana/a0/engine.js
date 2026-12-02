const Caravana = (function engine(){
 const W=9,H=5, tick=.1;
 const defs={guard:{name:"Brann",role:"Escudeiro",hp:100,damage:13,range:1,cd:1.1,color:"#75b8bd"},archer:{name:"Lyra",role:"Arqueira",hp:65,damage:15,range:4,cd:1.35,color:"#a9c77c"},mage:{name:"Ivo",role:"Incendiário",hp:68,damage:12,range:4,cd:1.5,color:"#f4ac68"},raider:{name:"Saqueador",role:"Saqueador",hp:52,damage:10,range:1,cd:1.2,color:"#c76962"},bow:{name:"Batedor",role:"Batedor",hp:45,damage:13,range:4,cd:1.5,color:"#c76962"},boss:{name:"O Carrasco",role:"Chefe",hp:155,damage:17,range:1,cd:1.2,color:"#d88778"}};
 const d=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y),key=(x,y)=>x+","+y,inside=(x,y)=>x>=0&&x<W&&y>=0&&y<H;
 function line(a,b){let x=a.x,y=a.y,dx=Math.abs(b.x-x),dy=-Math.abs(b.y-y),sx=x<b.x?1:-1,sy=y<b.y?1:-1,err=dx+dy,out=[];while(x!==b.x||y!==b.y){let e=2*err;if(e>=dy){err+=dy;x+=sx}if(e<=dx){err+=dx;y+=sy}out.push({x,y})}return out}
 function make(stage=0,upgrades=[]){let units=[],id=0;const walls=stage===1?["4,1","4,3"]:["4,0","4,4"],oil={},fire={};const s={stage,units,walls,oil,fire,time:0,step:0,events:[],phase:"camp",command:1,oilLeft:1,upgrades:[...upgrades],result:null};
 function add(type,team,x,y){let def=defs[type],u={id:++id,type,team,x,y,hp:def.hp,max: def.hp,damage:def.damage,range:def.range,cd:def.cd,next:0,move:0,shield:0};if(team===0){if(upgrades.includes("mail")){u.max+=20;u.hp+=20}if(upgrades.includes("steel"))u.damage+=4;if(upgrades.includes("quiver")&&type==="archer")u.range++;if(upgrades.includes("ember")&&type==="mage")u.damage+=5;if(upgrades.includes("boots"))u.cd*=.85;}units.push(u);return u}
 add("guard",0,2,2);add("archer",0,1,2);add("mage",0,1,3);add("raider",1,7,2);add("bow",1,8,2);if(stage>=1)add("raider",1,7,3);if(stage===2)add("boss",1,8,3);return s}
 const alive=s=>s.units.filter(u=>u.hp>0),wall=(s,x,y)=>s.walls.includes(key(x,y)), free=(s,x,y)=>inside(x,y)&&!wall(s,x,y)&&!alive(s).some(u=>u.x===x&&u.y===y);
 function emit(s,type,props={}){s.events.push({type,t:s.time,...props});if(s.events.length>200)s.events.shift()}
 function visible(s,a,b){return !line(a,b).some(p=>wall(s,p.x,p.y))}
 function canHit(s,a,b){return d(a,b)<=a.range&&(a.range===1||visible(s,a,b))}
 function damage(s,u,n){if(u.hp<=0)return;u.hp=Math.max(0,u.hp-n);emit(s,"hit",{id:u.id,x:u.x,y:u.y,n});if(!u.hp)emit(s,"death",{id:u.id,x:u.x,y:u.y})}
 function attack(s,a,b){if(a.hp<=0||b.hp<=0||!canHit(s,a,b))return false;let target=b;if(a.range>1){let guard=alive(s).filter(g=>g.type==="guard"&&g.team===b.team&&g.id!==b.id&&d(g,b)===1&&d(a,g)<d(a,b)&&g.shield<=s.time&&visible(s,a,g)).sort((g,h)=>g.id-h.id)[0];if(guard){target=guard;guard.shield=s.time+5;emit(s,"block",{id:guard.id,x:guard.x,y:guard.y});}
 if(a.type==="mage")for(let p of line(a,target)){let k=key(p.x,p.y);if(s.oil[k]>s.time){delete s.oil[k];s.fire[k]=s.time+4;emit(s,"ignite",{x:p.x,y:p.y})}}}
 emit(s,"attack",{id:a.id,to:target.id,x:a.x,y:a.y,tx:target.x,ty:target.y,kind:a.type});damage(s,target,target===b?a.damage:Math.ceil(a.damage*.45));return true}
 function path(s,a,targets){let q=[{x:a.x,y:a.y,first:null}],seen=new Set([key(a.x,a.y)]);while(q.length){let p=q.shift();if(p.first&&targets.some(b=>canHit(s,{...a,x:p.x,y:p.y},b)))return p.first;for(let [dx,dy] of [[1,0],[0,-1],[0,1],[-1,0]]){let x=p.x+dx,y=p.y+dy,k=key(x,y);if(!seen.has(k)&&free(s,x,y)){seen.add(k);q.push({x,y,first:p.first||{x,y}})}}}return null}
 function place(s,id,x,y){let u=alive(s).find(u=>u.id===id&&u.team===0);if(!u||!free(s,x,y))return false;if(s.phase==="camp"){if(x>2)return false;}else if(s.phase==="battle"){if(!s.command||d(u,{x,y})!==1)return false;s.command--;}else return false;emit(s,"move",{id:u.id,x:u.x,y:u.y,tx:x,ty:y});u.x=x;u.y=y;return true}
 function pour(s,x,y){if(s.phase!=="camp"||!s.oilLeft||x<3||x>6||!free(s,x,y))return false;s.oil[key(x,y)]=Infinity;s.oilLeft--;return true}
 function start(s){if(s.phase!=="camp")return false;s.phase="battle";for(let k in s.oil)s.oil[k]=6;return true}
 function advance(s){if(s.phase!=="battle")return;s.step++;s.time=s.step*tick;for(let k in s.oil)if(s.oil[k]<=s.time)delete s.oil[k];for(let k in s.fire)if(s.fire[k]<=s.time)delete s.fire[k];if(s.step%10===0)for(let u of alive(s))if(s.fire[key(u.x,u.y)]>s.time)damage(s,u,7);
 for(let a of alive(s).sort((a,b)=>a.id-b.id)){if(a.hp<=0)continue;let enemies=alive(s).filter(b=>b.team!==a.team).sort((b,c)=>d(a,b)-d(a,c)||b.id-c.id);if(!enemies.length)break;let b=enemies.find(b=>canHit(s,a,b));if(b){if(a.next<=s.time){attack(s,a,b);a.next=s.time+a.cd}}else if(a.move<=s.time){let p=path(s,a,enemies);if(p){emit(s,"move",{id:a.id,x:a.x,y:a.y,tx:p.x,ty:p.y});a.x=p.x;a.y=p.y;}a.move=s.time+.55}}
 let teams=new Set(alive(s).map(u=>u.team));if(teams.size<2||s.time>=60){s.phase="end";s.result=teams.has(0)&&!teams.has(1)?"win":"loss";emit(s,"end",{result:s.result})}}
 return {W,H,defs,make,advance,start,place,pour,attack,visible,damage,line,alive,key,free};
})();
if(typeof module!=='undefined')module.exports=Caravana;
