import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const source=readFileSync("dist/tx-ultimate-card.js","utf8");
const ctx=vm.createContext({HTMLElement:class{},window:{},Option:class{constructor(label,value){this.value=value}},customElements:{get(){},define(){}}});
vm.runInContext(source.replace("function inventory(","globalThis.g={noticeSteps,gestureFields,gestureSlots,transitionFields,inventory,ids,keysByName,swipeAutomation,setupSwipes};function inventory("),ctx);
const {swipeAutomation,setupSwipes,inventory,ids,keysByName}=ctx.g;
test("independent directions, repeated state changes, step size, scenes and scripts",()=>{
 for(const [kind,step] of [["down",-15],["up",15],["scene",null],["script",null],["custom",null]]){
  const cfg=swipeAutomation("event.wall","right","demo",kind,"light.desk",15);
  assert.equal(cfg.triggers[0].entity_id,"event.wall");
  assert.equal(cfg.triggers[0].attribute,undefined);
  assert.ok(cfg.conditions[0].value_template.includes("'right'"));
  if(step)assert.equal(cfg.actions[0].data.brightness_step_pct,step);
  else if(kind==="custom")assert.equal(cfg.actions.length,0);
  else assert.equal(cfg.actions[0].action,kind+".turn_on");
 }
});
test("legacy panels are still discovered, optional gestures map via registry",()=>{
 const mac="112233445566";
 const rows=Object.entries(keysByName).map(([name,k])=>({unique_id:mac+"/switch/ignored/"+name,entity_id:ids[k],device_id:"wall",platform:"esphome"}));
 const discover=entries=>inventory(entries,[{id:"wall"}],{esphome:{}},{})[0];
 assert.ok(discover(rows.filter(r=>!r.unique_id.includes("Свайп"))).complete);
 assert.equal(discover(rows).entities.left,ids.left);
});
test("opening the tab writes nothing and creation cannot overwrite an existing rule",async()=>{
 const nodes={},calls=[];
 const $=k=>nodes[k]??={value:k.startsWith("kind")?"event":"",replaceChildren(){}};
 const entities={left:"switch.l",right:"switch.r",swipeEvent:"event.wall"};
 const h={states:{"light.demo":{entity_id:"light.demo",attributes:{supported_color_modes:["brightness"]}}},callApi:async(method,path,data)=>{
  calls.push([method,path,data]);
  if(method==="GET"&&path.endsWith("_left"))throw {status_code:404};
 }};
 ctx.location={assign:p=>calls.push(["open",p])};
 const card={$,id:k=>entities[k],h,cfg:{unit:{mac:"001122334455",entities}},state:()=>"off",run:fn=>fn()};
 setupSwipes(card);card.drawSwipes();
 assert.equal(calls.length,0);
 for(const d of ["left","right"]){
  $("kind"+d).value="up";$("kind"+d).onchange();$("target"+d).value="light.demo";$("step"+d).value="10";
  await $("save"+d).onclick();
 }
 assert.equal(calls.filter(([m])=>m==="POST").length,1);
 assert.equal(calls[1][1],"config/automation/config/tx_swipe_001122334455_left");
 assert.equal(calls[1][2].actions[0].target.entity_id,"light.demo");
 assert.equal(calls.at(-1)[0],"open");
});
test("tap creates its own rule without commanding the relay, and legacy panels hide it",async()=>{
 const nodes={},calls=[];
 const $=k=>nodes[k]??={value:k.startsWith("kind")?"event":"",replaceChildren(...args){this.options=args}};
 const entities={left:"switch.l",right:"switch.r",swipeEvent:"event.wall",relay:"light.wall"};
 const h={states:{"light.wall":{entity_id:"light.wall",attributes:{}},"light.bulb":{entity_id:"light.bulb",attributes:{}}},callApi:async(method,path,data)=>{
  if(method==="GET")throw {status_code:404};
  calls.push([method,path,data]);
 }};
 const card={$,id:k=>entities[k],h,cfg:{unit:{mac:"001122334455",entities}},state:()=>"off",run:fn=>fn(),send:async(k,v)=>calls.push([k,v]),wait:async()=>{}};
 setupSwipes(card);card.drawSwipes(true);
 assert.ok($("tapControls").hidden&&$("gestureBoxtap").hidden);
 entities.tap="switch.detached";entities.tapEvent="event.tap";
 card.drawSwipes(true);
 assert.ok(!$("tapControls").hidden&&!$("gestureBoxtap").hidden);
 $("kindtap").value="toggleLight";$("kindtap").onchange();
 assert.deepEqual(Array.from($("targettap").options,x=>x.value),["","light.bulb"]);
 $("targettap").value="light.bulb";
 await $("savetap").onclick();
 assert.equal(calls.length,1);
 const [method,path,cfg]=calls[0];
 assert.equal(method,"POST");
 assert.ok(path.endsWith("_tap"));
 assert.equal(cfg.triggers[0].entity_id,"event.tap");
 assert.ok(cfg.conditions[0].value_template.includes("'tap'"));
 assert.equal(cfg.actions[0].action,"light.toggle");
 assert.equal(cfg.actions[0].target.entity_id,"light.bulb");
 $("tap").checked=true;
 $("tap").onchange();
 assert.deepEqual(calls[1],["tap","turn_on"]);
});
test("double and hold use separate conditions, configurable timing and reversible routing",async()=>{
 const nodes={},calls=[],rules=[];
 const $=k=>nodes[k]??={value:k.startsWith("kind")?"event":"",replaceChildren(...args){this.options=args}};
 const entities={left:"switch.l",right:"switch.r",swipeEvent:"event.wall",tapEvent:"event.tap",extraEvent:"event.extra",tap:"switch.t",double_tap:"switch.d",hold:"switch.h"};
 const states={left:"off",right:"off",tap:"off",double_tap:"off",hold:"off",doubleWindow:"300",holdDuration:"650"};
 const h={states:{"script.bed":{entity_id:"script.bed",attributes:{}}},callApi:async(method,path,data)=>{
  if(method==="GET")throw {status_code:404};
  rules.push([path,data]);
 }};
 const card={$,id:k=>entities[k],h,cfg:{unit:{mac:"001122334455",entities}},state:k=>states[k],run:fn=>fn(),
 send:async(k,op,x)=>{calls.push(k);states[k]=op==="set_value"?String(x.value):op.slice(5)},wait:async cb=>assert.ok(cb())};
 setupSwipes(card);card.drawSwipes(true);
 assert.equal($("gestureMode").textContent,"Только реле");
 assert.equal(calls.length,0);
 for(const d of ["double_tap","hold"]){
  $("kind"+d).value="script";$("kind"+d).onchange();$("target"+d).value="script.bed";
  await $("save"+d).onclick();
  const [path,cfg]=rules.at(-1);
  assert.ok(path.endsWith("_"+d));
  assert.equal(cfg.triggers[0].entity_id,"event.extra");
  assert.ok(cfg.conditions[0].value_template.includes("'"+d+"'"));
  assert.equal(cfg.actions[0].action,"script.turn_on");
  assert.equal(states[d],"off");
  $(d).checked=true;$(d).onchange();
 }
 $("holdDuration").value="850";await $("holdDuration").onchange();
 assert.equal(states.holdDuration,"850");
 await $("localOnly").onclick();
 assert.equal(states.hold,"off");
 assert.equal(states.double_tap,"off");
 assert.equal(states.holdDuration,"850");
 assert.equal(rules.length,2);
 assert.ok(!calls.includes("relay"));
});
test("each gesture has a separate vibration setting and only explicit preview runs the motor",async()=>{
 const nodes={},calls=[],selected={};
 const $=k=>nodes[k]??={value:k.startsWith("kind")?"event":"",replaceChildren(...args){this.options=args}};
 const entities={left:"switch.l",right:"switch.r",swipeEvent:"event.wall",tapEvent:"event.tap",extraEvent:"event.extra",tap:"switch.t",double_tap:"switch.d",hold:"switch.h"};
 const h={states:{},services:{esphome:{tx_haptic:{}}},callService:async(...a)=>calls.push(a)};
 const presets={tap:2,double_tap:3,hold:4,left:6,right:5};
 for(const dir of Object.keys(presets)){
  const key="haptic_"+dir;
  entities[key]="select."+key;
  selected[key]="p0";
  h.states[entities[key]]={entity_id:entities[key],attributes:{options:Array.from({length:10},(_,i)=>"p"+i)}};
 }
 const card={$,id:k=>entities[k],h,cfg:{unit:{mac:"001122334455",entities,base:"tx_"}},state:k=>selected[k]||"off",run:fn=>fn(),
 send:async(k,op,x)=>{assert.equal(op,"select_option");selected[k]=x.option},wait:async cb=>assert.ok(cb())};
 setupSwipes(card);card.drawSwipes(true);
 for(const [d,idx] of Object.entries(presets)){
  $("buzzOn"+d).checked=true;
  await $("buzzOn"+d).onchange();
  assert.equal(selected["haptic_"+d],"p"+idx);
 }
 assert.equal(calls.length,0);
 card.drawSwipes();
 await $("feelhold").onclick();
 assert.equal(calls.length,1);
 assert.equal(calls[0][1],"tx_haptic");
 assert.equal(calls[0][2].pattern,4);
 entities.strength_hold="number.strength_hold";
 h.services.esphome.tx_haptic_pwm={};
 selected.strength_hold="63";
 card.drawSwipes();
 assert.equal(calls.length,1);
 await $("feelhold").onclick();
 assert.equal(calls[1][1],"tx_haptic_pwm");
 assert.equal(calls[1][2].strength,63);
 selected.strength_hold="0";
 card.drawSwipes();
 assert.ok($("feelhold").disabled);
 await $("feelhold").onclick();
 assert.equal(calls.length,2);
 $("buzzOnhold").checked=false;
 await $("buzzOnhold").onchange();
 assert.equal(selected.haptic_hold,"p0");
 assert.equal(selected.haptic_right,"p5");
});

test("studio settings use five independent gesture slots and two relay slots",()=>{
 const {gestureFields,gestureSlots,transitionFields}=ctx.g;
 const html=gestureFields()+transitionFields(0,"Off")+transitionFields(1,"On");
 assert.deepEqual({...gestureSlots},{tap:2,left:3,right:4,double_tap:5,hold:6});
 for(let i=0;i<7;i++){
  for(const key of ["transition","hold","fade","intensity","test_transition"])
   assert.equal(html.split('id="'+key+i+'"').length,2);
 }
 for(const [index,name] of ["Tap","Left","Right","Double","Hold"].entries()){
  for(const field of ["Transition","Hold","Fade","Intensity"])
   assert.equal(keysByName["TX Gesture "+name+" "+field],field.toLowerCase()+(index+2));
 }
});

test("notification vibration is independent, with no second pulse or empty stop command",()=>{
 const n={kind:2,color:0,seconds:5,scene:0,buzz:true,chime:"4"};
 const legacy=ctx.g.noticeSteps("panel_",n);
 assert.equal(legacy.length,1);
 assert.equal(legacy[0].data.buzz,true);
 for(let pattern=1;pattern<=9;pattern++){
  const vibration={pattern,strength:50+pattern};
  const steps=ctx.g.noticeSteps("panel_",{...n,vibration});
  assert.equal(steps.length,2);
  assert.equal(steps[0].data.buzz,false);
  assert.equal(steps[1].action,"esphome.panel_haptic_pwm");
  assert.deepEqual(steps[1].data,vibration);
  const only=ctx.g.noticeSteps("panel_",{...n,kind:0,chime:"0",vibration});
  assert.equal(only.length,1);
  assert.equal(only[0].action,"esphome.panel_haptic_pwm");
 }
});
test("notice gain never changes main player volume or duplicates a tone",()=>{
 const n={kind:1,color:12,seconds:4,scene:0,buzz:false,chime:"5"};
 assert.equal(ctx.g.noticeSteps("panel_",n)[0].data.tone,5);
 for(const chime of ["speech","file","5"]){
  const steps=ctx.g.noticeSteps("panel_",{...n,chime,level:45});
  assert.equal(steps.length,2);
  assert.equal(steps[0].data.tone,0);
  assert.equal(steps[1].action,"esphome.panel_notice_sound");
  assert.equal(steps[1].data.level,45);
  assert.equal(steps[1].data.tone,chime==="5"?5:0);
  assert.equal(ctx.g.noticeSteps("panel_",{...n,chime,level:0})[0].data.tone,0);
 }
});
