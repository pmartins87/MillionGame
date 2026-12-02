const fs=require('node:fs'); const path=require('node:path');
const verify=function verify(html){
 const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
 let tests=[];const check=(name,condition)=>{if(!condition)throw Error(name);tests.push(name)};
 const E=new Function(script.slice(0,script.indexOf("\n(function ui"))+";return Caravana;")();
 let a=E.make(),b=E.make();for(let s of [a,b]){E.pour(s,4,2);E.start(s);while(s.phase==="battle")E.advance(s)}check("determinism",JSON.stringify(a)===JSON.stringify(b));
 let s=E.make(),[g,ar,m,r,bo]=s.units;bo.x=4;bo.y=2;check("shield intercept",E.attack(s,bo,ar)&&ar.hp===ar.max&&g.hp<g.max&&g.shield===5);check("shield cooldown",E.attack(s,bo,ar)&&ar.hp<ar.max);
 s=E.make();ar=s.units[1];bo=s.units[4];ar.x=2;ar.y=0;bo.x=6;bo.y=0;check("wall blocks",!E.visible(s,ar,bo)&&!E.attack(s,ar,bo));
 s=E.make();m=s.units[2];bo=s.units[4];m.x=2;m.y=2;bo.x=6;bo.y=2;E.pour(s,4,2);E.start(s);check("oil ignition",E.attack(s,m,bo)&&s.fire["4,2"]===4&&!s.oil["4,2"]);
 s=E.make();g=s.units[0];s.fire["2,2"]=4;E.start(s);g.move=10;g.next=10;for(let i=0;i<10;i++)E.advance(s);check("friendly fire",g.hp<=g.max-7);
 s=E.make();E.start(s);check("one command",E.place(s,1,2,1)&&!E.place(s,1,2,0)&&s.command===0);check("occupied tile",!E.place(E.make(),1,1,2));check("no enemy side placement",!E.place(E.make(),1,6,1));
 // Fake DOM/canvas verifies callbacks, not browser painting or layout.
 const ctx=new Proxy({},{get:(o,k)=>o[k]||(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
 const nodes={};function node(){let classes=new Set();return {children:[],textContent:"",innerHTML:"",disabled:false,checked:false,value:".4",className:"",classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:(k,on)=>on?classes.add(k):classes.delete(k),contains:k=>classes.has(k)},append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},setAttribute(){},addEventListener(k,f){this[k]=f},getContext(){return ctx},getBoundingClientRect(){return {left:0,top:0,width:900,height:500}}}}
 const document={getElementById:id=>nodes[id]||(nodes[id]=node()),createElement:node};let frame;new Function("document","window","requestAnimationFrame",script)(document,{},f=>{frame=f});
 let now=0;const step=(n=1)=>{for(let i=0;i<n;i++){now+=100;frame(now)}};
 check("initial camp",nodes.phase.textContent==="Acampamento"&&nodes.roster.children.length===3);
 nodes.oil.onclick();nodes.arena.click({clientX:450,clientY:250});step();check("oil UI",nodes.oil.disabled&&nodes.notice.textContent.includes("Óleo preparado"));
 nodes.start.onclick();step(3);check("start UI",nodes.phase.textContent==="Combate"&&nodes.start.disabled);
 nodes.pause.onclick();step();const time=nodes.clock.textContent;step(20);check("pause UI",nodes.phase.textContent==="Pausado"&&nodes.clock.textContent===time);nodes.pause.onclick();
 function finish(){for(let i=0;i<2000&&nodes.phase.textContent!=="Desfecho";i++)step();return nodes.phase.textContent==="Desfecho"}
 check("battle 1 end UI",finish()&&nodes.resultTitle.textContent.includes("Estrada liberada"));
 nodes.rewardButtons.children[1].onclick();step();check("reward carries",nodes.stage.textContent.startsWith("II")&&nodes.command.textContent.includes("Aço"));
 nodes.start.onclick();step();check("battle 2 end UI",finish()&&nodes.resultTitle.textContent.includes("Estrada liberada"));
 nodes.rewardButtons.children[0].onclick();step();check("stage 3",nodes.stage.textContent.startsWith("III"));
 nodes.start.onclick();step();check("final result UI",finish()&&["A caravana chegou ao destino","A expedição terminou"].includes(nodes.resultTitle.textContent));let final=nodes.resultTitle.textContent;
 nodes.restart.onclick();step();check("reset UI",nodes.stage.textContent.startsWith("I ·")&&nodes.command.textContent.includes("nenhum")&&nodes.phase.textContent==="Acampamento");
 return {tests,final};
};
console.log(JSON.stringify(verify(fs.readFileSync(path.join(__dirname,'index.html'),'utf8')),null,2));
