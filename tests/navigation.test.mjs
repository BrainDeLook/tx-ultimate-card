import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";

const registry=new Map();
const ctx=vm.createContext({
 HTMLElement:class {},window:{},customElements:{get:k=>registry.get(k),define:(k,v)=>registry.set(k,v)}
});
const source=readFileSync("dist/tx-ultimate-card.js","utf8");
vm.runInContext(source.replace("class TxCard extends","globalThis.menu=pages;class TxCard extends"),ctx);
const Panel=registry.get("tx-ultimate-unit-v17");

test("menu covers every section and navigating does not command the switch",()=>{
 const panel=new Panel(),els=new Map();
 const $=id=>{
  if(!els.has(id))els.set(id,{hidden:true});
  return els.get(id)
 };
 const visited=[];
 Object.assign(panel,{$,page:"home",ready:true,preview(){visited.push("preview")},stopPreview(){visited.push("stop")},
   drawSwipes(){visited.push("gestures")},openNotices(){visited.push("notices")},updateMenu(){}});
 $("localPlayer").pause=()=>visited.push("pause");
 const ids=ctx.menu.map(([id])=>id);
 assert.deepEqual([...ids],["leds","transitions","gestures","night","studio","notices","voice","device"]);
 for(const id of ids){
  assert.ok(source.includes('<section id="'+id+'"'));
  panel.navigate(id,false);
  assert.equal($("pageSelect").value,id);
  assert.equal($("home").hidden,true);
  for(const key of ids)assert.equal($(key).hidden,key!==id);
 }
 panel.navigate("home",false);
 assert.ok(ids.every(id=>$(id).hidden));
 assert.equal($("home").hidden,false);
 assert.deepEqual(visited,["gestures","preview","stop","notices","pause"]);
});

test("cancelled profile change keeps the selected points and edits",()=>{
 const panel=new Panel();
 let redraws=0;
 Object.assign(panel,{bank:0,sel:new Set([2]),changes:{v:90},draw:()=>redraws++});
 ctx.confirm=()=>false;
 panel.choose(new Set(),1);
 assert.equal(panel.bank,0);
 assert.equal(panel.changes.v,90);
 assert.ok(panel.sel.has(2));
 assert.equal(redraws,0);
 ctx.confirm=()=>true;
 panel.choose(new Set(),1);
 assert.equal(panel.bank,1);
 assert.equal(panel.sel.size,0);
 assert.equal(Object.keys(panel.changes).length,0);
 assert.equal(redraws,1);
});
