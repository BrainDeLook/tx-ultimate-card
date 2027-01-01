// SPDX-License-Identifier: GPL-3.0-only
// Copyright (C) 2026 BrainDeLook
(()=>{
const cardVersion="17.4.2";
const tag="tx-ultimate-card";
if(customElements.get(tag))return;
const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const sides=[[20,21,22,23,24,25,26],[27,0,1,2,3,4,5],[12,11,10,9,8,7,6],[19,18,17,16,15,14,13]];
const names=["Верх","Справа","Низ","Слева"], all=Array.from({length:28},(_,i)=>i);
const ids={noticeAudio:"media_player.tx_notice_audio",nightLeds:"sensor.tx_night_leds",gestureClips:"sensor.tx_gesture_clips",gestureSound2:"switch.gesturesound2",tone2:"select.tone2",gestureLevel2:"number.gesturelevel2",gestureSound3:"switch.gesturesound3",tone3:"select.tone3",gestureLevel3:"number.gesturelevel3",gestureSound4:"switch.gesturesound4",tone4:"select.tone4",gestureLevel4:"number.gesturelevel4",gestureSound5:"switch.gesturesound5",tone5:"select.tone5",gestureLevel5:"number.gesturelevel5",gestureSound6:"switch.gesturesound6",tone6:"select.tone6",gestureLevel6:"number.gesturelevel6",haptic_tap:"select.haptic_tap",haptic_double_tap:"select.haptic_double_tap",haptic_hold:"select.haptic_hold",haptic_left:"select.haptic_left",haptic_right:"select.haptic_right",double_tap:"switch.double_tap",hold:"switch.hold",extraEvent:"event.extra_gestures",doubleWindow:"number.double_window",holdDuration:"number.hold_duration",tap:"switch.detached_touch",tapEvent:"event.tap_panel",left:"switch.swipe_left",right:"switch.swipe_right",swipeEvent:"event.swipe_panel",daily:"sensor.tx_daily",health:"sensor.tx_health",audioReply:"sensor.tx_audio_reply",editBank:"select.profil_dlia_nastroiki_zon",editZone:"select.zona_podsvetki",tone0:"select.tx_tone_off",tone1:"select.tx_tone_on",dirC:"sensor.tx_studio_c",dirD:"sensor.tx_studio_d",speech:"media_player.tx_speech",heap:"sensor.tx_heap",transition0:"select.tx_transition_off",hold0:"number.tx_hold_off",fade0:"number.tx_fade_off",intensity0:"number.tx_intensity_off",test_transition0:"button.tx_test_transition_off",transition1:"select.tx_transition_on",hold1:"number.tx_hold_on",fade1:"number.tx_fade_on",intensity1:"number.tx_intensity_on",test_transition1:"button.tx_test_transition_on",dirA:"sensor.tx_studio_a",dirB:"sensor.tx_studio_b",reply:"sensor.tx_studio_reply",speed0:"number.tx_speed_off",speed1:"number.tx_speed_on",clips:"sensor.tx_clip_info",preview0:"button.tx_preview_off",preview1:"button.tx_preview_on",relay:"light.svet",off:"light.podsvetka_pri_vykliuchennom_svete",on:"light.podsvetka_pri_vkliuchennom_svete",map0:"sensor.tx_map_off",map1:"sensor.tx_map_on",stats:"sensor.tx_touch_stats",fx0:"select.effekt_pri_vykliuchennom_svete",fx1:"select.effekt_pri_vkliuchennom_svete",audio:"switch.zvuk_kasaniia",remote:"switch.zvuk_pri_upravlenii_iz_ha",motor:"switch.vibratsiia_pri_kasanii",volume:"number.gromkost_signala",duration:"number.dlitelnost_vibratsii",beep:"button.proverit_zvuk",buzz:"button.proverit_vibratsiiu"};
const hex=rgb=>"#"+rgb.map(v=>v.toString(16).padStart(2,"0")).join("");
const unpack=s=>{let n=[...s].reduce((v,c)=>v*64+abc.indexOf(c),0);return n?{rgb:[n>>16&255,n>>8&255,n&255],v:n>>>24,on:n>=3*2**32}:null};
const pack=p=>{let n=p?(((2+Number(p.on))*256+p.v)*256+p.rgb[0])*65536+p.rgb[1]*256+p.rgb[2]:0;return [30,24,18,12,6,0].map(k=>abc[Math.floor(n/2**k)%64]).join("")};
const decode=s=>/^T1:[a-zA-Z0-9_-]{174}$/.test(s)?s.slice(3).match(/.{6}/g).map(unpack):null;
const icon=n=>'<ha-icon icon="mdi:'+n+'"></ha-icon>';
const css=`
#allColors .line{flex-wrap:wrap}#scopeTabs button{font-size:13px}#allColors #hue{accent-color:#83ecd4}#allColors #colorize{font-size:12px;padding:8px}#allColors .row{gap:6px}#allColors input[type=color]{width:40px}#allColors .hint{min-height:36px}

:host{display:block;color-scheme:dark;font:14px/1.45 var(--ha-font-family-body,system-ui,sans-serif);--a:#9de8d7;--dim:#a2afbf}
*{box-sizing:border-box}ha-card{display:block;max-width:940px;margin:12px auto;background:#111720;color:#eff4fa;border:1px solid #ffffff15;border-radius:25px;overflow:hidden;container-type:inline-size}
header,.row,.line,.tools,.group{display:flex;align-items:center;gap:10px}header,.line{justify-content:space-between}header{padding:21px 24px 18px}h2,h3,p{margin:0}h2{font-size:21px;font-weight:650;letter-spacing:-.6px}h3{font-size:16px;margin-bottom:12px}small,.hint{color:var(--dim);font-size:12px}.eyebrow{letter-spacing:1.9px;font-size:10px;font-weight:700;color:var(--a)}
button,select,input{font:inherit;color:inherit;min-width:0}button,select{background:#242d3a;border:1px solid #ffffff09;border-radius:12px;padding:10px 13px;cursor:pointer;font-weight:550;transition:background .15s}button:hover{background:#344256}button:active{transform:scale(.97)}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid white;outline-offset:2px}button:disabled,fieldset:disabled{opacity:.5;cursor:default}ha-icon{--mdc-icon-size:19px;vertical-align:middle}#relay{border-radius:24px;padding:10px 17px}#relay.active,.primary{background:var(--a);color:#08241f}.primary:hover{background:#c5f8ee}

fieldset{padding:0;margin:0;border:none;min-width:0}section{padding:22px 24px} [hidden]{display:none!important}.group{background:#0b1017;border-radius:14px;padding:4px;gap:4px}.group button{background:none;color:#b1bfce;flex:1;padding:10px 5px;border:none;font-size:13px}.group .active,.tools .active{background:#303e4d;color:white;box-shadow:0 1px 5px #0003}.group button.live:before{content:"";display:inline-block;background:var(--a);height:7px;width:7px;border-radius:50%;margin-right:7px;vertical-align:2px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:18px}.box{padding:18px;background:#19212d;border:1px solid #ffffff0b;border-radius:18px;min-width:0}.map{margin:auto;position:relative;width:min(100%,372px);aspect-ratio:1;display:grid;grid-template:repeat(9,1fr)/repeat(9,1fr);background:radial-gradient(ellipse at 38% 12%,#354353,#232c37 80%);box-shadow:inset 0 1px 2px #ffffff42,0 12px 26px #0004;border-radius:9%;isolation:isolate}
.map:before{content:"";position:absolute;inset:10%;border-radius:8%;border:1px solid #ffffff19;box-shadow:0 6px 12px #080f1666,inset 0 1px #ffffff20;background:linear-gradient(142deg,#333e4c,#1b2430);z-index:-1}
.led{position:relative;border:0;padding:0;background:none!important;touch-action:manipulation}.led:after{content:"";position:absolute;inset:19%;background:var(--led);border-radius:50%;box-shadow:0 0 13px var(--glow),inset 0 0 0 1px #fff3}.led.active:after{outline:2px solid #fff;outline-offset:2px}.led span{position:relative;z-index:1;font-size:11px;color:var(--ink);font-weight:700}.center{grid-area:3/3/8/8;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:5px}.center b{font-size:18px}.center ha-icon{--mdc-icon-size:30px;color:var(--a)}.center button{font-size:12px;align-self:center;border-radius:30px;background:#111922;padding:7px 15px}
.tools{flex-wrap:wrap;justify-content:center;gap:5px;margin:16px auto 8px}.tools button{padding:9px 10px;font-size:12px}.tools .active{color:var(--a);border-color:var(--a)}
.line{min-height:40px}.gap{margin:16px 0}.palette{display:flex;gap:8px;margin:14px 0}.swatch{flex:1;border-radius:50%;aspect-ratio:1;padding:0;background:var(--c)!important;max-width:42px}.swatch.active{outline:2px solid white;outline-offset:3px}
input[type=color]{height:40px;width:54px;padding:0;border:none;background:none;cursor:pointer}input[type=color]::-webkit-color-swatch{border:0;border-radius:8px}
input[type=range]{width:100%;margin:3px 0;accent-color:var(--a);cursor:pointer;height:29px}input[type=checkbox]{appearance:none;width:42px;height:24px;background:#425062;border-radius:30px;cursor:pointer;flex:none}input[type=checkbox]:checked{background:var(--a)}input[type=checkbox]:before{display:block;content:"";background:white;border-radius:50%;width:18px;height:18px;margin:3px;transition:transform .18s}input[type=checkbox]:checked:before{background:#12362f;transform:translateX(18px)}
output{font-variant-numeric:tabular-nums;color:var(--a)}.grow{flex:1}.bar{height:1px;background:#ffffff16;margin:16px 0}.compact{padding:8px 10px;font-size:13px}.outline{background:transparent;border-color:#ffffff30}.wide{width:100%;margin-top:12px}footer{padding:12px 24px;color:var(--dim);font-size:12px;border-top:1px solid #ffffff10}#msg{color:var(--a)}#msg.error{color:#ffb29f}a{color:var(--a)}.hint{margin-top:8px}.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:14px 0}.stats b{font-size:24px;display:block;color:var(--a)}.tools button:first-child{color:#eee}#selected{text-align:center}.info{line-height:1.7}.info p{margin:10px 0}
@container(max-width:680px){.grid{grid-template-columns:1fr;gap:12px;margin-top:14px}section{padding:14px}.map{max-width:322px}header{padding:14px}h2{font-size:18px}.box{padding:14px}#relay{padding:8px 12px}.tools{margin-top:12px}.tools button{padding:8px}.led span{font-size:10px}footer{padding:12px 14px}.group button{font-size:12px}}
@container(max-width:340px){.led span{font-size:9px}.tools button{padding:6px}.row{gap:5px}h2{font-size:16px}.center b{font-size:15px}}
#studio select,#effect{max-width:55%;font-size:13px;padding:8px}#studio #slot{max-width:100%;width:100%}.shelf{margin:14px 0}.edits{margin:9px 0;gap:6px}.edits button{flex:1;padding:9px 2px;font-size:12px}#studio button{font-size:13px}#sceneName{background:#101721;color:inherit;padding:12px;border:1px solid #ffffff24;border-radius:10px}#timeline{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;padding:6px 0}#timeline button{position:relative;padding:14px 0 5px;background:#0f151e;border-radius:7px;overflow:hidden}#timeline button:before{content:"";position:absolute;inset:0 0 auto;height:9px;background:var(--strip)}#timeline button.active{outline:2px solid var(--a);color:var(--a)}#saveScene{background:var(--a);color:#0d2421}#sceneStatus,#draft{color:var(--a)}#studio .line button{padding:9px}#studio .led{padding:0}#studio .hint{overflow-wrap:anywhere}@container(max-width:420px){#studio .line{gap:4px;font-size:13px}#studio .line button{padding:8px 6px}#studio .edits button{font-size:11px}}
#transitions h3{margin:0}#transitions select{max-width:62%;font-size:13px;padding:8px}#transitions .tag{font-size:12px;color:var(--a);white-space:nowrap}#transitions fieldset:disabled{opacity:.52}:is(#transitions,.gestureLight) .track{border-radius:8px;background:var(--a);height:5px;margin:12px 0;overflow:hidden}:is(#transitions,.gestureLight) .track span{display:block;height:100%;margin-left:auto;background:linear-gradient(90deg,var(--a),#283240)}
@container(max-width:520px){#transitions .line{font-size:13px}}

ha-card{max-width:980px;--dim:#b1bfce}

button,input[type=range],summary{touch-action:manipulation}
button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid var(--a);outline-offset:3px}
summary{cursor:pointer;font-weight:600}
#studio .stage{min-width:0}#studio .panelTools{min-width:0}
#studio .shelf{margin-top:12px}
#studio #library{width:0;max-width:100%;flex:1}
#studio .stage .map{margin-top:8px}
#board.simple .led span{display:none}#board.simple .led{pointer-events:none}
#board.simple .led:after{inset:23%;border-radius:8px;box-shadow:0 0 16px var(--glow)}
#board.simple .center b{overflow-wrap:anywhere;line-height:1.15;font-size:clamp(16px,5cqw,22px)}
#board .center{gap:9px}
#previewTag{font-size:11px;letter-spacing:1px;color:var(--a)}
#draft{color:var(--a);font-size:12px}
#moves{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
#moves button{background:#1b2432;color:#dce4ef;min-width:0;border:1px solid #ffffff0f;border-radius:12px;padding:11px 6px 8px;font-size:13px}
#moves button:before{content:"";display:block;width:74%;height:6px;border-radius:9px;margin:0 auto 7px;background:linear-gradient(90deg,var(--colors))}
#moves button.active{border-color:var(--a);background:#193433;color:#b8f5e8}
#motions{margin-bottom:14px}
#studio .toolsBox{margin-top:0}
#studio .toolsBox .bar{margin:10px 0}
#studio .toolsEdit{margin:14px auto;max-width:372px}
#studio .toolsEdit button{flex:1}
#studio #sceneName,#studio .fields select{display:block;width:100%;max-width:100%;margin:6px 0 0;font-size:14px;padding:11px;height:44px}
#studio .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
#studio .fields label{min-width:0;color:#bdcadd;font-size:13px}
#saveBox #saveScene{min-height:45px;font-size:15px}
#studio .swatch{min-width:0}
#studio #quickColors{gap:7px}
#fine{margin:12px 0}
#studio #revertColors{padding:7px 10px}
#studio #revertColors:disabled{visibility:hidden}
#studio #colorize{min-height:36px}
#studio #toneMode{padding:7px 10px}
#studio .toolsBox .hint{margin-top:4px}
#studio .center button{min-height:38px}
@container(min-width:681px){.studioGrid{grid-template-columns: .94fr 1.06fr;align-items:start}.stage{position:sticky;top:10px}}
@container(max-width:680px){#studio .fields{grid-template-columns:1fr;gap:8px}#studio .stage .map{max-width:260px}#studio .toolsEdit{margin:10px auto 0}#studio .toolsBox{padding:12px}#studio #moves button{font-size:12px}#studio #motions h3{margin-bottom:8px}#studio .shelf{margin-bottom:0}}

@container(max-width:380px){#studio .line button{padding:8px 5px}#studio .toolsBox .line{font-size:12px}#studio #moves button{padding:10px 1px}}
#mini{display:none}
@container(max-width:680px){
 #mini{display:flex;gap:2px;background:#111720;padding:9px 0;margin:0 0 7px;position:sticky;top:0;z-index:3}
 #mini i{flex:1;height:10px;border-radius:4px}
}
#studio .fields label{display:flex;flex-direction:column}
#studio #slot{width:100%}
#studio .fields select{display:block}
#studio .toolsBox .swatch.active{outline-color:var(--a)}
#studio #board.simple .led:after{border-radius:50%}
#studio #board.simple .led{cursor:default}
#studio #sceneStatus:empty{display:none}
#studio #library{height:42px}
#saveBox{margin-bottom:14px}
#studio #book{min-width:0;width:0;max-width:100%}.bookTools{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:7px}.bookTools button{padding:10px 5px}#removeBook,#removeSlot{color:#ffb6a3;background:transparent}#archive{margin:10px 0;padding:12px 16px}#archive summary{font-weight:500}#bookMsg{color:var(--a)}
`;
const directions=["left","right"];
const gestures=["tap","double_tap","hold",...directions];
const directionName={tap:"Обычное касание",double_tap:"Двойное касание",hold:"Удержание",left:"Свайп влево",right:"Свайп вправо"};
const gestureSlots={tap:2,left:3,right:4,double_tap:5,hold:6};
const profileFade="Плавный переход";
const transitionSlots=[0,1,...Object.values(gestureSlots)];
function transitionFields(i,title){
 return `<div class="line"><b>${title}</b><span class="tag" id="total${i}"></span></div>
<label class="${i<2?"line":""}">Пресет<select id="transition${i}" aria-label="Пресет · ${title}"></select></label>
<fieldset id="timing${i}">
${slider("hold"+i,"Длительность",100,15000,100)}
<p id="fadeHint${i}" class="hint" hidden>Подсветка плавно сменит один профиль на другой. Проверка покажет переход и вернёт текущий профиль.</p>
<div id="presetSettings${i}">
${slider("fade"+i,"Плавный возврат",0,5000,50)}
${i<2?`<div id="leadBox${i}" hidden>
${slider("lead"+i,"Начать до конца анимации",0,5000,10)}
<p class="hint" id="leadHint${i}"></p></div>
<div id="stopBox${i}" hidden>
<label class="line">Остановить на последнем кадре<input type="checkbox" id="stopLast${i}"></label>
<p class="hint">Если включено, последний кадр плавно уступит место подсветке профиля. Если выключено, анимация продолжит движение во время возврата.</p></div>`:""}
<div class="track"><span id="blend${i}"></span></div>
${slider("intensity"+i,"Яркость эффекта",1,100,1)}</div>
<button type="button" class="outline wide" id="test_transition${i}">Проверить только подсветку</button>
</fieldset>`
}
function soundFields(i){
 return `<details class="response" id="gestureAudio${i}" hidden>
  <summary>${icon("volume-high")} Звук <small id="soundSummary${i}"></small>${icon("chevron-down")}</summary>
  ${toggle("gestureSound"+i,"Звук жеста")}
  <div id="soundOptions${i}">
   <label>Сигнал<select id="gestureTone${i}"></select></label>
   ${slider("gestureLevel"+i,"Громкость")}
   <button type="button" class="outline wide" id="hearGesture${i}">Прослушать на выключателе</button>
   <div id="customBox${i}">
    <input type="file" id="file${i}" accept="audio/*" hidden>
    <div class="line"><button class="outline" id="loadSound${i}">Загрузить свой звук</button>
    <button class="outline" id="removeSound${i}" hidden>Удалить</button></div>
    <div class="hint" id="clipLength${i}"></div>
    <div class="hint" role="status" id="progress${i}"></div>
   </div>
  </div>
  <div class="hint" id="soundNote${i}"></div>
 </details>`
}
const strengthKeys=["relay",...gestures,"notice"].map(key=>"strength_"+key);
const strengthControl=key=>`<div id="powerBox_${key}" hidden>
 ${slider("strength_"+key,"Сила вибрации")}
 <p class="hint" id="powerNote_${key}"></p>
</div>`;
const hapticDefaults={tap:2,double_tap:3,hold:4,left:6,right:5};
const noticePatterns=["Стандартная","Щелчок","Двойной импульс","Длинный импульс","Нарастание","Затухание","Тройной импульс","Сердцебиение","Ступени"];
function noticeSteps(base,n){
 const {kind,color,seconds,scene,buzz,vibration}=n;
 const scoped=n.level!==undefined&&n.chime!=="0";
 const tone=scoped?0:Number(n.chime)||0,steps=[];
 const common=buzz&&!vibration;
 if(kind||tone||common)steps.push({action:"esphome."+base+"notice",data:{kind,color,seconds,scene,tone,buzz:common}});
 if(scoped&&n.level>0)steps.push({action:"esphome."+base+"notice_sound",data:{tone:Number(n.chime)||0,level:n.level}});
 if(buzz&&vibration)steps.push({action:"esphome."+base+"haptic_pwm",data:vibration});
 return steps
}
const pulseHints=["","Длительность из общих настроек переходов","Короткий удар","Два коротких удара","Один длинный удар","Короткий, затем длинный","Длинный, затем короткий","Три коротких удара","Длинный удар и два коротких с паузой","Три импульса от короткого к длинному","Как у обычного реле"];
const motorHint=index=>({5:"Плавно усиливается до выбранной силы",6:"Плавно ослабевает от выбранной силы",8:"Основной удар и два слабее",9:"Три удара с растущей силой"}[index]||pulseHints[index]||"Выключена");
const gestureIcons={tap:"gesture-tap",double_tap:"gesture-double-tap",hold:"gesture-tap-hold",left:"gesture-swipe-left",right:"gesture-swipe-right"};
const timing={double_tap:["doubleWindow","Пауза между касаниями",200,500],hold:["holdDuration","Длительность удержания",400,2000]};
const gestureFields=()=>`<section id="gestures" hidden>
<style>
#gestures .gestureRow{padding:0;margin:8px 0;overflow:hidden}
#gestures .gestureRow summary{display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer;list-style:none}
#gestures summary::-webkit-details-marker{display:none}
#gestures summary>span{display:grid;flex:1;min-width:0;gap:2px;overflow-wrap:anywhere}
#gestures summary>ha-icon:first-child{color:var(--a)}
#gestures details[open]>summary>ha-icon:last-child{transform:rotate(180deg)}
#gestures .gestureBody{padding:12px 14px 16px;border-top:1px solid #ffffff20}
#gestures .gestureBody label:not(.line){display:grid;gap:5px;margin:12px 0}
#gestures .gestureBody select{width:100%;min-width:0;text-overflow:ellipsis}
#gestures .gestureBody a{display:block;color:var(--a);margin:10px 0}
#gestures [data-enabled="yes"]{color:var(--a)}
#gestures .gestureBody .hint{overflow-wrap:anywhere}
</style>
<div class="box">
 <h3 id="gestureMode">Управление реле</h3>
 <div class="hint" id="gestureStatus"></div>
 <button class="outline wide gap" id="localOnly" hidden>Вернуть все касания на реле</button><div class="hint" id="localHint" hidden>Все жесты отключатся. Созданные автоматизации останутся в HA.</div>
 <div class="hint" id="lastSwipe"></div>
</div>
<div id="gestureControls"><div id="gestureActions">
${gestures.map(dir=>`<details class="box gestureRow" name="touch-menu" id="gestureBox${dir}">
 <summary>${icon(gestureIcons[dir])}<span><b>${directionName[dir]}</b><span class="hint" id="summary${dir}"></span></span>${icon("chevron-down")}</summary>
 <div class="gestureBody" id="${dir==="tap"?"tapControls":"controls"+dir}">
 ${toggle(dir,dir==="tap"?"Касание без реле":"Включить жест")}
 <p class="hint" id="explain${dir}"></p>
 ${timing[dir]?`<div id="timing${dir}">${slider(...timing[dir],50)}</div>`:""}
 <div id="form${dir}">
 <label>Что сделать при жесте<select class="wide" id="kind${dir}">
 <option value="event">Только событие в HA</option>
 <option value="toggleLight">Переключить светильник</option>
 <option value="toggleSwitch">Переключить выключатель</option>
 <option value="down">Уменьшить яркость</option><option value="up">Увеличить яркость</option>
 <option value="script">Запустить сценарий</option><option value="scene">Включить сцену</option>
 <option value="custom">Своё действие в HA</option></select></label>
 <label id="pick${dir}">Устройство или сценарий<select class="wide" id="target${dir}"></select></label>
 <label id="amount${dir}">Шаг яркости<select class="wide" id="step${dir}">${[1,5,10,15,20,25,50].map(n=>`<option value="${n}" ${n===10?"selected":""}>${n}%</option>`).join("")}</select></label>
 <button class="wide gap" id="save${dir}">Создать автоматизацию</button>
 <details id="eventHelp${dir}"><summary>Событие для своей автоматизации</summary><code id="eventId${dir}"></code></details></div>
 <a id="edit${dir}" style="color:inherit" hidden>Открыть автоматизацию в HA ↗</a>
 <div class="hint gap" role="status" id="hint${dir}"></div>
 <div class="feedbackHeading">Отклик жеста <small>Сохраняется сразу</small></div>
 <details class="response" id="buzzBox${dir}" hidden>
  <summary>${icon("vibrate")} Вибрация <small id="pulseSummary${dir}"></small>${icon("chevron-down")}</summary>
  ${toggle("buzzOn"+dir,"Вибрация жеста")}
  <div id="buzzSetup${dir}">
   <label>Рисунок вибрации<select id="pulse${dir}"></select></label>
   ${strengthControl(dir)}
   <button class="outline wide" id="feel${dir}">Попробовать вибрацию</button>
  </div>
  <p class="hint" id="pulseHint${dir}"></p>
 </details>
 ${soundFields(gestureSlots[dir])}
 <details class="response gestureLight" id="animation${gestureSlots[dir]}" hidden>
  <summary>${icon("palette-outline")} Подсветка <small id="lightSummary${dir}"></small>${icon("chevron-down")}</summary>
  ${transitionFields(gestureSlots[dir],"Подсветка жеста")}
  <p class="hint" id="animationHint${gestureSlots[dir]}"></p>
  ${jump("studio","Создать анимацию")}
 </details>
</div></details>`).join("")}</div></div></section>`;
function swipeAutomation(entity,dir,alias,kind,target,step){
 const actions=[];
 if(kind==="toggleLight"||kind==="toggleSwitch"){
  actions.push({action:kind==="toggleLight"?"light.toggle":"switch.toggle",target:{entity_id:target}})
 }else if(kind==="down"||kind==="up"){
  actions.push({action:"light.turn_on",target:{entity_id:target},data:{brightness_step_pct:kind==="down"?-step:step}})
 }else if(kind==="script"||kind==="scene"){
  actions.push({action:kind+".turn_on",target:{entity_id:target}})
 }
 return {alias,mode:"queued",max:10,
  triggers:[{trigger:"state",entity_id:entity,not_from:["unavailable"],not_to:["unknown","unavailable"]}],
  conditions:[{condition:"template",value_template:"{{ trigger.from_state is not none and trigger.to_state is not none and trigger.to_state.attributes.event_type == '"+dir+"' }}"}],
  actions}
}
function setupSwipes(card){
 const $=card.$,unit=card.cfg.unit;
 const automationId=dir=>"tx_swipe_"+unit.mac+"_"+dir;
 const eventId=dir=>card.id(dir==="tap"?"tapEvent":directions.includes(dir)?"swipeEvent":"extraEvent");
 const supported=dir=>!!eventId(dir)&&["on","off"].includes(card.state(dir));
 const saved=new Set();
 const ready=()=>card.id("swipeEvent")&&directions.every(dir=>["on","off"].includes(card.state(dir)));
 function form(dir){
  const kind=$("kind"+dir).value;
  const dim=kind==="up"||kind==="down",event=kind==="event",custom=kind==="custom";
  const select=$("target"+dir),prev=select.value;
  $("amount"+dir).hidden=!dim;
  $("pick"+dir).hidden=event||custom;
  $("save"+dir).hidden=event;
  $("eventHelp"+dir).hidden=!event;
  $("eventId"+dir).textContent=eventId(dir)+" · "+dir;
  $("save"+dir).textContent=custom?"Создать и открыть в HA":"Создать автоматизацию";
  const domain=dim||kind==="toggleLight"?"light":kind==="toggleSwitch"?"switch":kind;
  const options=Object.values(card.h.states).filter(s=>s.entity_id.startsWith(domain+".")&&
    !Object.values(unit.entities).includes(s.entity_id)&&
    (!dim||s.attributes.supported_color_modes?.some(m=>!["onoff","unknown"].includes(m))));
  options.sort((a,b)=>(a.attributes.friendly_name||a.entity_id).localeCompare(b.attributes.friendly_name||b.entity_id,"ru"));
  select.replaceChildren(new Option("Выбери из списка",""),...options.map(s=>new Option(s.attributes.friendly_name||s.entity_id,s.entity_id)));
  if(options.some(s=>s.entity_id===prev))select.value=prev;
  $("save"+dir).disabled=!custom&&!select.value;
  $("hint"+dir).textContent=event?"Чтобы управлять устройством, выбери действие из списка. Само событие ничего не переключает.":custom?"В HA останется добавить действие и сохранить изменения.":!options.length?"Нет подходящих устройств или сценариев.":dim?"Один жест меняет яркость на выбранный шаг.":"Сохранение не запускает действие."
 }
 for(const dir of gestures){
  const i=gestureSlots[dir],sound="gestureSound"+i,level="gestureLevel"+i;
  const clipSize=()=>Number(card.state("gestureClips")?.split(",")[i-2]);
  $(sound).onchange=()=>{
   const value=$(sound).checked?"on":"off";
   card.run(async()=>{await card.send(sound,"turn_"+value);await card.wait(()=>card.state(sound)===value)})
  };
  $(level).oninput=()=>$(level+"Val").textContent=$(level).value+"%";
  $(level).onchange=()=>{
   const value=Number($(level).value);
   card.run(async()=>{await card.send(level,"set_value",{value});await card.wait(()=>Number(card.state(level))===value)})
  };
  $("hearGesture"+i).onclick=()=>card.run(()=>card.h.callService("esphome",unit.base+"preview_gesture",{slot:i}));
  $("gestureTone"+i).onchange=()=>{
   const option=$("gestureTone"+i).value;
   card.run(()=>card.chooseTone(i,option))
  };
  $("loadSound"+i).onclick=()=>$("file"+i).click();
  $("file"+i).onchange=()=>{
   const file=$("file"+i).files[0];
   $("file"+i).value="";
   if(file&&(!clipSize()||confirm("Заменить файл для жеста «"+directionName[dir]+"»?")))card.run(()=>card.upload(i,file))
  };
  $("removeSound"+i).onclick=()=>{
   if(confirm("Удалить только файл для жеста «"+directionName[dir]+"»?"))card.run(()=>card.upload(i,null))
  };
  const key="haptic_"+dir,pulse=$("pulse"+dir);
  const options=()=>card.h.states[card.id(key)]?.attributes.options||[];
  const savePulse=index=>card.run(async()=>{
   const option=options()[index];
   if(!option)throw Error("Рисунок недоступен");
   await card.send(key,"select_option",{option});
   await card.wait(()=>card.state(key)===option)
  });
  $("buzzOn"+dir).onchange=()=>savePulse($("buzzOn"+dir).checked?hapticDefaults[dir]:0);
  pulse.onchange=()=>savePulse(Number(pulse.value));
  $("feel"+dir).onclick=()=>card.run(async()=>{
   const pattern=Number(pulse.value);
   if(pattern<1||pattern>=10)return;
   if(card.id("strength_"+dir)){
    const strength=Number(card.state("strength_"+dir));
    if(strength>0)await card.h.callService("esphome",unit.base+"haptic_pwm",{pattern,strength})
   }else await card.h.callService("esphome",unit.base+"haptic",{pattern})
  });
  $(dir).onchange=()=>{
   const value=$(dir).checked?"on":"off";
   card.run(async()=>{await card.send(dir,"turn_"+value);await card.wait(()=>card.state(dir)===value)})
  };
  $("kind"+dir).onchange=$("target"+dir).onchange=()=>form(dir);
  $("save"+dir).onclick=()=>card.run(async()=>{
   if(!ready()||!supported(dir)||saved.has(dir))return;
   const kind=$("kind"+dir).value,target=$("target"+dir).value;
   if(kind==="event"||(!target&&kind!=="custom"))return;
   const id=automationId(dir),path="config/automation/config/"+id;
   const exists=await card.h.callApi("GET",path).then(()=>true,e=>{
    if(e.message==="Resource not found"||e.status_code===404||e.status===404||e.error==="not_found")return false;
    throw e
   });
   if(!exists){
    const alias=unit.name+" · "+unit.short+" · "+directionName[dir];
    await card.h.callApi("POST",path,swipeAutomation(eventId(dir),dir,alias,kind,target,Number($("step"+dir).value)))
   }
   saved.add(dir);
   if(kind==="custom"||exists)location.assign("/config/automation/edit/"+id)
  })
 }
 for(const [dir,[key]] of Object.entries(timing)){
  const input=$(key);
  input.oninput=()=>$(key+"Val").textContent=Number(input.value).toLocaleString("ru")+" мс";
  input.onchange=()=>{
   const value=Number(input.value);
   card.run(async()=>{await card.send(key,"set_value",{value});await card.wait(()=>Number(card.state(key))===value)})
  };
 }
 $("localOnly").onclick=()=>card.run(async()=>{
  for(const dir of gestures){
   if(card.state(dir)!=="on")continue;
   await card.send(dir,"turn_off");
   await card.wait(()=>card.state(dir)==="off")
  }
 });
 card.drawSwipes=(open=false)=>{
  const ok=ready();
  $("gestureControls").hidden=$("gestureActions").hidden=!ok;
  $("tapControls").hidden=$("gestureBoxtap").hidden=!supported("tap");
  const active=gestures.filter(dir=>supported(dir)&&card.state(dir)==="on");
  const detached=active.includes("tap");
  const wait=active.includes("double_tap"),held=active.includes("hold");
  $("gestureMode").textContent=!ok?"Жесты недоступны":detached?"Касание управляет HA":active.length?"Реле и жесты HA":"Только реле";
  $("localHint").hidden=$("localOnly").hidden=!ok||!active.length;
  const delay=wait?`Одиночное касание ждёт второго ${card.state("doubleWindow")} мс после отпускания.`:held?"Короткое касание срабатывает при отпускании.":active.some(d=>directions.includes(d))?"Касание срабатывает при отпускании или через 300 мс.":"Касание срабатывает сразу.";
  $("gestureStatus").textContent=!ok?"Проверь доступность панели и поддержку жестов в прошивке.":active.length?delay+" Для назначенных жестов нужна связь с HA.":"Свет переключается сразу, даже без HA. Раскрой жест, выбери действие и включи его отдельно.";
  if(!ok)return;
  const last=[...new Set(gestures.map(eventId))].map(id=>card.h.states[id]).filter(s=>s&&directionName[s.attributes.event_type]&&Number.isFinite(Date.parse(s.state))).sort((a,b)=>Date.parse(b.state)-Date.parse(a.state))[0];
  $("lastSwipe").textContent=last?"Последний жест · "+directionName[last.attributes.event_type]+" · "+new Date(last.state).toLocaleTimeString("ru"):"";
  const automations=new Map(Object.values(card.h.states).filter(s=>s.entity_id.startsWith("automation.")).map(s=>[s.attributes.id,s]));
  for(const dir of gestures){
   const available=supported(dir);
   $("gestureBox"+dir).hidden=!available;
   if(!available)continue;
   const enabled=active.includes(dir);
   $(dir).checked=enabled;
   const i=gestureSlots[dir],sound="gestureSound"+i,level="gestureLevel"+i;
   const tone=card.h.states[card.id("tone"+i)],opts=tone?.attributes.options;
   const supportedAudio=opts?.length===8&&["on","off"].includes(card.state(sound))&&Number.isFinite(Number(card.state(level)));
   $("gestureAudio"+i).hidden=!supportedAudio;
   if(supportedAudio){
    const isOn=card.state(sound)==="on";
    $(sound).checked=isOn;
    $("soundOptions"+i).hidden=!isOn;
    const size=Number(card.state("gestureClips")?.split(",")[i-2]);
    const selector=$("gestureTone"+i);
    if(!selector.options.length)selector.replaceChildren(...opts.map(text=>new Option(text,text)));
    selector.options[7].disabled=!size;
    selector.value=tone.state;
    const hear=$("hearGesture"+i),player=card.h.states[card.id("speech")];
    hear.hidden=!card.h.services?.esphome?.[unit.base+"preview_gesture"];
    const reason=player?.attributes.is_volume_muted?"Плеер без звука":Number(card.state(level))===0?"Громкость 0%":
      !player||player.state==="unavailable"?"Плеер недоступен":["playing","buffering","announcing"].includes(player.state)?"Плеер занят":!selector.value||selector.selectedOptions[0]?.disabled?"Выбери доступный звук":"";
    hear.disabled=!!reason;
    hear.textContent=reason||"Прослушать на выключателе";
    if(card.shadowRoot?.activeElement!==$(level)){$(level).value=card.state(level);$(level).oninput()}
    $("customBox"+i).hidden=!Number.isFinite(size);
    $("loadSound"+i).textContent=size?"Заменить файл":"Загрузить свой звук";
    $("removeSound"+i).hidden=!size;
    $("clipLength"+i).textContent=size?"Сохранено на панели · "+(size/32000).toLocaleString("ru",{maximumFractionDigits:2})+" с":"Берутся первые 1,5 с файла до 8 МБ. Загрузка без воспроизведения.";
    $("soundNote"+i).textContent=!enabled?(dir==="tap"?"Отдельный звук действует в режиме «Касание без реле». Звуки реле настраиваются в разделе «Переходы».":"Звук будет доступен после включения жеста."):isOn?"Учитывается ночной лимит и отключение звука плеера.":"";
   }
   const preset=$("transition"+i);
   $("animationHint"+i).textContent=!enabled?(dir==="tap"?"Для реле действуют «Переходы». Отдельная анимация работает при касании без реле.":"Чтобы анимация запускалась, включи жест.") :
     preset.options[1]&&[...preset.options].slice(1).every(o=>o.disabled)?"Сначала сохрани пресет в студии анимаций.":"После эффекта вернётся текущая подсветка.";
   const pulseKey="haptic_"+dir,options=card.h.states[card.id(pulseKey)]?.attributes.options||[];
   const selected=options.indexOf(card.state(pulseKey));
   $("buzzBox"+dir).hidden=selected<0;
   if(selected>=0){
    const pulse=$("pulse"+dir);
    if(!pulse.options?.length)pulse.replaceChildren(...options.slice(1).map((text,i)=>new Option(text,String(i+1))));
    pulse.value=String(selected);
    $("buzzOn"+dir).checked=selected!==0;
    $("buzzSetup"+dir).hidden=selected===0;
    const pwm=card.id("strength_"+dir);
    $("feel"+dir).hidden=selected===10||!card.h.services?.esphome?.[unit.base+(pwm?"haptic_pwm":"haptic")];
    $("feel"+dir).disabled=!!pwm&&!(Number(card.state("strength_"+dir))>0);
    if(selected===10)$("powerBox_"+dir).hidden=true;
    const hint=pwm?motorHint(selected):pulseHints[selected]||"Выключена";
    $("pulseHint"+dir).textContent=hint+(enabled?".":dir==="tap"?". Для реле действует раздел «Переходы».":". Сработает при включённом жесте.")
   }
   const extra=dir==="double_tap"||dir==="hold";
   const fallback=dir==="tap"?"Реле":extra?"Выключено":detached?"Как обычное касание · HA":"Как обычное касание · реле";
   const id=automationId(dir);
   const rule=automations.get(id);
   const exists=saved.has(dir)||!!rule;
   const summary=$("summary"+dir);
   summary.textContent=enabled?(rule?.state==="off"?"Автоматизация выключена":exists?"Автоматизация в HA":"Событие в HA"):fallback;
   if(!enabled&&exists)summary.textContent+=" · действие сохранено";
   const strength=card.state("strength_"+dir);
   $("pulseSummary"+dir).textContent=selected>0?(selected===10?"Как у реле":options[selected]+(card.id("strength_"+dir)?" · "+strength+"%":"")):"Выкл";
   $("soundSummary"+i).textContent=supportedAudio&&$(sound).checked?card.state(level)+"%":"Выкл";
   $("lightSummary"+dir).textContent=preset.selectedIndex>0?preset.selectedOptions[0].text:"Без эффекта";
   summary.setAttribute?.("data-enabled",enabled?"yes":"no");
   $("explain"+dir).textContent=dir==="tap"?enabled?"Касание отправляет событие в HA. Чтобы снова переключать свет напрямую, выключи этот режим.":"Сейчас касание переключает реле. В режиме без реле оно отправит событие в HA и оставит свет как есть.":dir==="hold"?"Подержи палец и отпусти. Действие выполняется один раз при отпускании. Если отпустить позже 6 с, жест отменяется.":dir==="double_tap"?"Два быстрых касания дают одно действие. Одиночное касание подождёт указанный интервал.":"Включённый свайп отправляет событие в HA. Выключенный работает как обычное касание.";
   if(timing[dir]){
    const [key]=timing[dir],value=Number(card.state(key));
    $("timing"+dir).hidden=!Number.isFinite(value);
    if(Number.isFinite(value)&&card.shadowRoot?.activeElement!==$(key)){
     $(key).value=value;
     $(key).oninput()
    }
   }
   $("form"+dir).hidden=exists;
   $("edit"+dir).hidden=!exists;
   $("edit"+dir).href="/config/automation/edit/"+id;
   $("edit"+dir).textContent=rule?.attributes.friendly_name?"Изменить в HA · "+rule.attributes.friendly_name+" ↗":"Открыть автоматизацию в HA ↗";
   if(exists)$("hint"+dir).textContent=enabled?"Действие можно изменить в Home Assistant.":dir==="tap"?"Автоматизация сохранена. Включи «Касание без реле», чтобы её использовать.":"Автоматизация сохранена. Включи жест выше, чтобы её использовать.";
   else if(open || !$("target"+dir).options?.length)form(dir)
  }
 }
}
const toggle=(id,title)=>'<label class="line">'+title+'<input type="checkbox" id="'+id+'"></label>';
const slider=(id,title,min=0,max=100,step=1)=>'<label class="line" for="'+id+'">'+title+'<output id="'+id+'Val"></output></label><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'">';
function studio(card,add){
 const $=card.$,pick=new Set(all),enc=new TextEncoder(),dec=new TextDecoder();
 let frames,idx=0,dirty=false,raf=0,history=[],lib=[],lastDir="";
 let original=null,editingColor=false,advanced=false,chosen=0,baseTimes=[],backwards=false;
 const auto=()=>{if(!raf&&!advanced&&!$("studio").hidden&&!matchMedia("(prefers-reduced-motion: reduce)").matches)$("play").click()};
 const title=()=>$("sceneName").value.trim()||"Без названия";
 function header(){
   $("frameLabel").textContent=advanced?"Кадр "+(idx+1):title();
   $("previewTag").textContent=advanced?"Точная настройка":"Предпросмотр";
   $("mixControls").hidden=chosen!==10||advanced;
   $("standardColors").hidden=chosen===10&&!advanced;
   $("reverse").hidden=chosen===10&&$("mixStyle").value==="ring";
   $("reverse").textContent=backwards?"← Назад":"Вперёд →";
   $("rateVal").textContent=($("rate").value/100).toLocaleString("ru-RU")+"×";
   $("rate").disabled=advanced;$("reverse").disabled=advanced;
   $("advanced").textContent=advanced?"Готово":"По кадрам";
   $("fine").hidden=!advanced;
   $("board").classList.toggle("simple",!advanced);
   for(const b of $("moves").children)b.classList.toggle("active",Number(b.dataset.index)===chosen);
 }
 function controls(){
   baseTimes=frames.map(f=>f.ms);
   const maxRate=Math.min(300,Math.max(100,5*Math.floor(Math.min(...baseTimes)/5)));
   $("rate").min=Math.max(25,5*Math.ceil(Math.max(...baseTimes)/500));
   $("rate").max=maxRate;
   backwards=false;$("rate").value=100;
   $("toneMode").selectedIndex=0;mode();
   $("destination").value="";
   const colors=frames.flatMap(f=>f.rgb);
   const peak=p=>Math.max(...p);
   const brightest=colors.reduce((a,b)=>peak(a)>peak(b)?a:b);
   $("headColor").value=peak(brightest)?hex(brightest):"#42dacc";
   advanced=false;pick.clear();all.forEach(i=>pick.add(i));
 }
 $("advanced").onclick=()=>{
   advanced=!advanced;scope(!advanced);draw();auto()
 };
 $("rate").oninput=()=>{
   const value=Number($("rate").value);
   let elapsed=0,used=0;
   frames.forEach((f,i)=>{
     elapsed+=baseTimes[i]*100/value;
     f.ms=Math.min(10000,Math.max(100,50*Math.round((elapsed-used)/50)));
     used+=f.ms
   });
   mark();draw();auto()
 };
 $("reverse").onclick=()=>{
   if(chosen===10){backwards=!backwards;updateMix();return}
   edit(true);backwards=!backwards;
   frames.reverse();baseTimes.reverse();if(original)original=[...original].reverse();
   idx=0;draw();auto()
 };
 const styles=["#6251ff,#27c4c0,#66fac6","#171923,#9f411b,#ffb048,#fff4ce","#ff7b32,#c93a63,#493675","#10479e,#46fbff,#156bb4","","#152351,#3588fa,#1bc9e1,#193785","#102038,#2d74eb,#d9ffff","#242436,#d48bfa,#242436","#ff706c,#ffc442,#34dfa5,#418cff,#cf65ff","#55fae3,#1e5078,#55fae3","#ff922e,#ffd679"];
 for(const k of [10,1,6,7,5,0,8,2,3,9]){
   const b=add("moves",["Сияние","Комета","Закат","Прилив","","Озеро","Метеор","Дыхание","Радуга","Две волны","От цвета к цвету"][k],()=>startTemplate(k));
   b.dataset.index=k;b.style.setProperty("--colors",styles[k])
 }
 function startTemplate(k){
   if(dirty&&!discard())return;
   const free=lib.findIndex(x=>!x.count);
   if(free>=0)$("slot").value=free;
   $("library").value="";template(k);buttons();dirty=false;$("draft").dataset.dirty="false";$("draft").textContent="Пример";auto()
 }
 $("blank").onclick=()=>startTemplate(4);
 card.preview=auto;card.stopPreview=stop;
 function profileColor(bank){
   const map=card.maps?.[bank];
   if(!map)return bank?"#ffd679":"#ff922e";
   const colors=new Map();
   for(const i of all){
     const pixel=map[i+1]||map[0];
     if(pixel.on&&pixel.v){
       const color=hex(pixel.rgb);
       colors.set(color,(colors.get(color)||0)+1)
     }
   }
   return [...colors].sort((a,b)=>b[1]-a[1])[0]?.[0]||hex(map[0].rgb)
 }
 function initMix(){
   chosen=10;idx=0;history=[];resetPalette();
   frames=Array.from({length:16},()=>({ms:200,curve:1,rgb:all.map(()=>[0,0,0])}));
   controls();scope(true);
   $("sceneName").value="Два цвета";$("mixStyle").value="flight";
   $("mixFrom").value=profileColor(0);$("mixTo").value=profileColor(1);
   updateMix()
 }
 function mixFrame(style,rev,j,a,b){
   return all.map(i=>{
     const x=rev?1-i:i,d=(x-j*28/16+70)%28-14;
     if(style==="point"&&j===15&&(rev?i<=2||i>=26:i<=3||i===27))return [0,0,0];
     const tail=Math.exp(-((28-d)%28)/4.2)*(.86+.14*Math.cos(((x+28)%28)*7+j*Math.PI/4));
     const light=style==="ring"?1:rev&&j<=5&&i>=12&&i<20?0:Math.round(255*Math.max(Math.exp(-.5*d*d),tail))/255;
     const t=style==="ring"?0.5-0.5*Math.cos(j*Math.PI/8):style==="point"?Math.min(1,Math.max(0,(1.55-d)/1.15)):Math.min(1,j/12);
     const u=style==="ring"?t:t*t*(3-2*t);
     return a.map((v,c)=>Math.round(light*((1-u)*v**1.6+u*b[c]**1.6)**.625))
   })
 }
 const mixRGB=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16));
 function mixLabels(){
   const style=$("mixStyle").value;
   $("mixBar").style.background="linear-gradient(90deg,"+$("mixFrom").value+","+$("mixTo").value+")";
   $("mixNote").textContent=(style==="ring"?"Контур плавно меняет цвет и возвращается к началу.":style==="point"?"Каждая точка меняет цвет при прохождении метеора.": "Метеор меняет оттенок по ходу движения. Новый круг начинается с первого цвета.")+
    (style!=="ring"&&backwards?" Финиш на № 20 рассчитан на 1 с движения и 0,3 с возврата.":"")
 }
 // The device stores only frames. Recognise a template only when every pixel matches.
 function restoreMix(){
   if(frames.length!==16||frames.some(f=>f.curve!==1))return;
   for(const style of ["flight","ring","point"])for(const rev of [false,true]){
     const first=frames[0].rgb[rev?1:0];
     const b=style==="point"?first:style==="ring"?frames[8].rgb[0]:frames[12].rgb[rev?8:21];
     let a=first;
     if(style==="point"){
       const preferred=mixRGB(profileColor(rev?1:0));
       // Frame 3 has a leading pixel at distance 1.75, entirely in the start colour.
       const sample=frames[3].rgb[rev?22:7];
       a=sample.map((v,c)=>{
         const choices=[preferred[c]];
         for(let n=Math.max(0,Math.floor((v-.5)*255/55));n<=Math.min(255,Math.ceil((v+.5)*255/55));n++)choices.push(n);
         return choices.find(n=>frames.every((f,j)=>mixFrame(style,rev,j,[n],[b[c]]).every((p,i)=>p[0]===f.rgb[i][c])))
       });
       if(a.includes(undefined))continue
     }
     if(!frames.every((f,j)=>mixFrame(style,rev,j,a,b).every((p,i)=>p.every((v,c)=>v===f.rgb[i][c]))))continue;
     chosen=10;backwards=rev;$("mixStyle").value=style;
     $("mixFrom").value=hex(a);$("mixTo").value=hex(b);mixLabels();return
   }
 }
 function updateMix(){
   const style=$("mixStyle").value,a=mixRGB($("mixFrom").value),b=mixRGB($("mixTo").value);
   mixLabels();
   frames.forEach((f,j)=>{f.rgb=mixFrame(style,backwards,j,a,b)});
   idx=0;mark();draw();auto()
 }
 for(const id of ["mixFrom","mixTo"])$(id).oninput=updateMix;
 $("mixStyle").onchange=updateMix;
 $("mixSwap").onclick=()=>{
   const a=$("mixFrom").value;$("mixFrom").value=$("mixTo").value;$("mixTo").value=a;updateMix()
 };
 for(const bank of [0,1])$(bank?"mixOn":"mixOff").onclick=()=>{
   $("mixFrom").value=profileColor(1-bank);$("mixTo").value=profileColor(bank);
   backwards=!bank;updateMix()
 };

 function scope(whole){
   $("allColors").hidden=!whole;$("frameColors").hidden=whole;

   dots.forEach(b=>b.tabIndex=whole?-1:0);if(!raf)show(frames[idx].rgb)
 }

 function resetPalette(){
   original=null;editingColor=false;$("hue").value=0;$("hueVal").textContent="0°";
   $("revertColors").disabled=true;
 }
 function mode(){
   const k=$("toneMode").selectedIndex;
   $("tailPair").hidden=k!==1;$("headText").textContent=k===1?"Яркие":"Цвет";
   $("colorTools").hidden=k===2;$("hueTools").hidden=k!==2;
   $("paletteHelp").textContent=["Нажми на цвет, чтобы перекрасить все кадры. Яркость точек и движение сохранятся.","Задай цвет ярких и тусклых точек, например головки и хвоста метеора.","Сдвинь все оттенки вместе, сохранив различия между цветами."][k]
 }
 $("toneMode").onchange=mode;mode();resetPalette();
 function recolor(restore=false){
   if(!original)original=structuredClone(frames);
   if(!editingColor)edit(true);
   const k=$("toneMode").selectedIndex,angle=Number($("hue").value);
   $("hueVal").textContent=angle+"°";
   const colors=["headColor","tailColor"].map(id=>$(id).value.slice(1).match(/../g).map(x=>parseInt(x,16)));
   frames.forEach((f,j)=>{f.rgb=original[j].rgb.map(p=>{
     const hi=Math.max(...p),lo=Math.min(...p);
     if(restore||!hi)return p;
     if(k===2){
       if(!angle||hi===lo)return p;
       const [r,g,b]=p,d=hi-lo;
       const h=(hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d)+angle/60+12;
       return [0,4,2].map(n=>Math.round(hi-d*Math.max(0,Math.min((h+n)%6,4-(h+n)%6,1))))
     }
     const t=k===1?hi/255:1;
     const mix=colors[0].map((v,c)=>v*t+colors[1][c]*(1-t));
     const peak=Math.max(...mix);
     return peak?mix.map(v=>Math.round(v*hi/peak)):[0,0,0]
   })});
   $("revertColors").disabled=restore;$("undoFrame").disabled=false;
   if(restore)resetPalette();
   if(raf){
     [...$("timeline").children].forEach((el,i)=>el.style.setProperty("--strip","linear-gradient(90deg,"+frames[i].rgb.map(hex).join(",")+")"))
   }else draw()
 }
 $("revertColors").onclick=()=>recolor(true);
 $("colorize").onclick=()=>recolor();
 for(const id of ["headColor","tailColor","hue"]){
   $(id).oninput=()=>{recolor();editingColor=true};
   $(id).onchange=()=>{if(!editingColor)recolor();editingColor=false};
   $(id).onblur=()=>{editingColor=false}
 }
 card.colors.forEach(orig=>{
   const b=orig.cloneNode();b.onclick=()=>{$("headColor").value=b.title;recolor()};$("quickColors").append(b)
 });
 const brush=()=>$("brush").value.slice(1).match(/../g).map(x=>parseInt(x,16));
 const dots=card.dots.map((orig,i)=>{
   const b=orig.cloneNode(true);$("board").append(b);
   b.onclick=()=>{if(!advanced)return;scope(false);if(pick.size===28)pick.clear();pick.has(i)?pick.delete(i):pick.add(i);draw()};
   return b
 });
 [all,...sides,[]].forEach((a,i)=>add("areas",["Все",...names,"Снять"][i],()=>{pick.clear();a.forEach(k=>pick.add(k));draw()}));
 card.colors.forEach(orig=>{const b=orig.cloneNode();b.onclick=()=>{$("brush").value=b.title;paint(brush())};$("swatches").append(b)});
 const mini=all.map(()=>{const el=document.createElement("i");$("mini").append(el);return el});
 function show(rgb){
   dots.forEach((b,i)=>{
     const x=rgb[i],h=hex(x);mini[i].style.background=h;
     b.style.setProperty("--led",h);b.style.setProperty("--glow",h);
     b.style.setProperty("--ink",x[0]*.3+x[1]*.6+x[2]*.1>135?"#08131d":"white");
     b.classList.toggle("active",!raf&&$("allColors").hidden&&pick.size<28&&pick.has(i))
   })
 }
 function stop(){cancelAnimationFrame(raf);raf=0;$("play").textContent="▶ Смотреть"}
 function mark(){dirty=true;$("draft").dataset.dirty="true";$("draft").textContent="Черновик";$("sceneStatus").textContent=""}
 function edit(color=false){
   history.push({idx,frames:structuredClone(frames),original,baseTimes:[...baseTimes],backwards,rate:$("rate").value});
   if(!color){if(chosen===10)chosen=-1;resetPalette()}
   if(history.length>25)history.shift();
   mark()
 }
 function paint(rgb){
   if(!pick.size)return;
   edit();pick.forEach(i=>frames[idx].rgb[i]=rgb);draw()
 }
 $("paint").onclick=()=>paint(brush());$("dark").onclick=()=>paint([0,0,0]);$("brush").onchange=()=>paint(brush());
 function draw(){
   stop();
   const f=frames[idx];
   if(advanced){baseTimes=frames.map(f=>f.ms);$("rate").value=100;$("rate").max=Math.min(300,Math.min(...baseTimes))}
   $("count").textContent=frames.length+" / 16";
   header();
   $("chosen").textContent=pick.size+" LED";
   $("cycle").textContent="Цикл · "+(frames.reduce((n,x)=>n+x.ms,0)/1000).toFixed(2)+" с";
   $("durationFrame").value=f.ms;$("durationFrameVal").textContent=f.ms+" мс";$("curve").selectedIndex=f.curve;
   $("copyFrame").disabled=frames.length>=16;$("removeFrame").disabled=frames.length===1;
   $("undoFrame").disabled=!history.length;
   $("timeline").replaceChildren();
   frames.forEach((frame,i)=>{
     const b=add("timeline",i+1,()=>{idx=i;draw()});
     b.style.setProperty("--strip","linear-gradient(90deg,"+frame.rgb.map(hex).join(",")+")");
     b.classList.toggle("active",i===idx)
   });
   show(f.rgb)
 }
 $("play").onclick=()=>{
   if(raf)return draw();
   const start=performance.now(),period=frames.reduce((n,f)=>n+f.ms,0);
   $("play").textContent="Ⅱ Пауза";
   const tick=stamp=>{
     if(!card.isConnected||$("studio").hidden)return draw();
     let at=Math.max(0,stamp-start)%period,i=0;
     while(at>=frames[i].ms)at-=frames[i++].ms;
     const a=frames[i],b=frames[(i+1)%frames.length],x=at/a.ms,t=[x*x*(3-2*x),x,0][a.curve];
     if(advanced)$("frameLabel").textContent="Кадр "+(i+1);
     [...$("timeline").children].forEach((el,k)=>el.classList.toggle("active",i===k));
     show(a.rgb.map((p,j)=>p.map((v,k)=>Math.round(((1-t)*v**1.6+t*b.rgb[j][k]**1.6)**.625))));
     idx=i;raf=requestAnimationFrame(tick)
   };
   raf=requestAnimationFrame(tick)
 };
 $("copyFrame").onclick=()=>{edit();frames.splice(idx+1,0,structuredClone(frames[idx]));idx++;draw()};
 $("removeFrame").onclick=()=>{edit();frames.splice(idx,1);idx=Math.max(0,idx-1);draw()};
 $("undoFrame").onclick=()=>{const snapshot=history.pop();({frames,idx,original,baseTimes,backwards}=snapshot);$("rate").value=snapshot.rate;editingColor=false;$("revertColors").disabled=!original;mark();draw()};
 for(const [id,d] of [["shiftL",1],["shiftR",27]])$(id).onclick=()=>{edit();frames[idx].rgb=all.map(i=>frames[idx].rgb[(i+d)%28]);draw()};

 $("durationFrame").oninput=()=>{$("durationFrameVal").textContent=$("durationFrame").value+" мс"};
 $("durationFrame").onchange=()=>{edit();frames[idx].ms=Number($("durationFrame").value);draw()};
 $("curve").onchange=()=>{edit();frames[idx].curve=$("curve").selectedIndex;draw()};
 $("sceneName").oninput=()=>{mark();header()};
 function template(k){
   if(k===10){
     initMix();return
   }
   chosen=k;const count=[12,14,4,14,1,16,16,12,16,14][k];
   frames=Array.from({length:count},(_,j)=>({ms:[700,180,1600,340,500,450,125,400,300,250][k],curve:k===1||k===3||k>=5?1:0,rgb:all.map(i=>{
     const x=(i/28-j/count+1)%1;
     const u=.5+.5*Math.cos(x*2*Math.PI),v=.5+.5*Math.cos((2*x+j/count)*2*Math.PI);
     if(k===0)return [122*v*v,22+210*u,120+117*v].map(Math.round);
     if(k===1)return [255,163,65].map(c=>Math.round(c*Math.exp(-((28-28*x)%28)/3)));
     if(k===2)return [[255,69,26],[255,160,52],[153,32,115],[54,22,130]][j];
     if(k===3)return [8,42+190*u*u,115+138*u].map(Math.round);
     if(k===5){
       const a=2*Math.PI*i/28,t=2*Math.PI*j/count;
       const ripple=.5+.25*Math.sin(a*2+t)+.25*Math.sin(3*a-2*t);
       const light=ripple**1.5;
       return [5+42*light,22+196*light,78+177*ripple].map(Math.round)
     }
     if(k===6){
       const d=(j*28/count-i+28)%28;
       const head=Math.exp(-.5*Math.min(d,28-d)**2);
       const tail=Math.exp(-d/4.2)*(.86+.14*Math.cos(i*7+j*Math.PI/4));
       return [180*head,170*head+70*tail,255*Math.max(head,tail)].map(Math.round)
     }
     if(k===7)return [198,118,255].map(c=>Math.round(c*(.12+.88*(.5+.5*Math.cos(j/count*2*Math.PI)))));
     if(k===8)return [0,1,2].map(c=>Math.round(255*Math.max(0,Math.cos((x-c/3)*Math.PI*2))));
     if(k===9)return [65,245,219].map(c=>Math.round(c*(.04+.96*(.5+.5*Math.cos(4*Math.PI*x))**3)));
     return [0,0,0]
   })}));
   $("sceneName").value=k===4?"":$("template").options[k+1].text;
   idx=0;history=[];resetPalette();controls();advanced=k===4;scope(!advanced);mark();draw()
 }
 const discard=()=>!dirty||confirm("Заменить несохранённый черновик?");
 $("template").onchange=()=>{const k=$("template").selectedIndex-1;$("template").selectedIndex=0;if(k>=0&&discard())template(k)};
 template(0);dirty=false;$("draft").dataset.dirty="false";$("draft").textContent="Пример";

 const slot=()=>Number($("slot").value);
 $("goStudio").onclick=()=>card.shadowRoot.querySelector('[data-tab="studio"]').click();
 const seconds=ms=>(ms/1000).toLocaleString("ru-RU",{maximumFractionDigits:2})+" с";
 function timing(i,dragging=false){
   const hold=Number($("hold"+i).value),fade=$("transition"+i).value===profileFade?0:Number($("fade"+i).value);
   $("hold"+i+"Val").textContent=seconds(hold);
   const softEnd=!fade && $("transition"+i).value!==profileFade && !!card.id("stopLast0");
   const returnMs=softEnd?120:fade;
   $("fade"+i+"Val").textContent=softEnd?"Авто · 120 мс":fade?seconds(fade):"Сразу";
   $("intensity"+i+"Val").textContent=$("intensity"+i).value+"%";
   let lead=0;
   if(i<2){
     const key="lead"+i,range=$(key),supported=!!card.id(key);
     $("leadBox"+i).hidden=!supported;
     if(supported){
       const limit=Math.min(hold,fade),requested=Number(card.state(key));
       range.max=limit;
       range.disabled=!fade;
       if(!dragging&&card.shadowRoot.activeElement!==range&&Number.isFinite(requested))range.value=requested;
       lead=Number(range.value);
       $(key+"Val").textContent=lead+" мс";
       $("leadHint"+i).textContent=!fade?(softEnd?"После анимации яркость плавно изменится за 120 мс. Для опережения увеличь время возврата.":"Увеличь плавный возврат, чтобы подсветка начала проявляться раньше."):(lead?"Основная подсветка начнёт проявляться через "+seconds(hold-lead)+" от старта.":"Подсветка появится после анимации.")+" Весь переход — "+seconds(hold+returnMs-lead)+"."+(requested>limit?" Опережение ограничено длительностью анимации и возврата.":"")
     }
   }
   $("total"+i).textContent=$("timing"+i).disabled?"Выкл":seconds(hold+returnMs-lead);
   $("blend"+i).style.width=(100*returnMs/(hold+returnMs-lead))+"%"
 }
 for(const i of transitionSlots){
   const k="transition"+i;
   if(i<2){
     const stop="stopLast"+i;
     $(stop).onchange=()=>{
       const enabled=$(stop).checked;
       card.run(async()=>{await card.send(stop,enabled?"turn_on":"turn_off");await card.wait(()=>card.state(stop)===(enabled?"on":"off"))})
     };
     const key="lead"+i,range=$(key);
     range.oninput=()=>timing(i,true);
     range.onchange=()=>{
       const value=Number(range.value);
       range.blur();
       card.run(async()=>{await card.send(key,"set_value",{value});await card.wait(()=>Number(card.state(key))===value)})
     }
   }
   $(k).onchange=()=>{
     const option=$(k).value;
     card.run(async()=>{await card.send(k,"select_option",{option});await card.wait(()=>card.state(k)===option)})
   };
   for(const name of ["hold","fade","intensity"]){
     const key=name+i;
     $(key).oninput=()=>timing(i);
     $(key).onchange=()=>{
       const value=Number($(key).value);
       card.run(async()=>{await card.send(key,"set_value",{value});await card.wait(()=>Number(card.state(key))===value)})
     }
   }
   $("test_transition"+i).onclick=()=>card.run(()=>i<2?card.send("test_transition"+i,"press"):
     card.h.callService("esphome",card.cfg.unit.base+"preview_animation",{slot:i}))
 }
 function buttons(){
   const i=slot();
   $("openScene").disabled=$("removeSlot").disabled=!$("library").value;
   $("saveScene").disabled=lib.length!==16;
   const dest=$("destination").value;
   $("destHint").textContent=lib[i]?.count?"Все места, где используется этот пресет, получат новую анимацию.":dest.startsWith("fx")?"Заменит постоянный эффект выбранного профиля.":dest.startsWith("transition")?
    (gestures.some(dir=>dest==="transition"+gestureSlots[dir])?"Назначит анимацию жесту. Сам жест включается отдельно.":"Сработает один раз при переключении света."):"Анимация появится в списках пресетов. Подсветка останется прежней." ;
   $("saveScene").textContent=($("destination").value?"Сохранить и применить":"Сохранить")+(lib[i]?.count?" вместо «"+lib[i].name+"»":"")
 }
 $("slot").onchange=buttons;$("library").onchange=()=>{$("slotStatus").textContent="";buttons()};$("destination").onchange=buttons;
 async function exchange(i,page,payload=""){
   const token=1+Math.floor(Math.random()*2000000000),tag=token+":";
   await card.h.callService("esphome",card.cfg.unit.base+"scene",{slot:i,page,token,payload});
   await card.wait(()=>card.state("reply")?.startsWith(tag));
   const result=card.state("reply").slice(tag.length);
   if(result==="error")throw Error("Sonoff не принял пресет. Проверь ячейку и повтори.");
   return result
 }
 const userKey="tx_studio_"+card.cfg.unit.key;
 let book=[];
 const message=t=>$("bookMsg").textContent=t;
 function encodeScene(){
   const name=title(),bytes=enc.encode(name);
   if(bytes.length>30)throw Error("Название слишком длинное. Уместится до 15 русских букв.");
   const data=new Uint8Array(32+86*frames.length);data.set([1,frames.length]);data.set(bytes,2);
   frames.forEach((f,j)=>data.set([f.ms/50,f.curve,...f.rgb.flat()],32+j*86));
   return btoa(String.fromCharCode(...data))
 }
 card.exchangeTx=exchange;card.decodeTx=decodeScene;
 function decodeScene(value){
   if(typeof value!=="string"||value.length>1880)throw Error("Неверный размер анимации");
   const data=Uint8Array.from(atob(value),c=>c.charCodeAt(0));
   if(data[0]!==1||!data[1]||data[1]>16||data.length!==32+data[1]*86)throw Error("Неизвестный формат анимации");
   const name=new TextDecoder("utf-8",{fatal:true}).decode(data.slice(2,32)).replace(/\0+$/,"");
   if(!name.trim()||name.includes("\0"))throw Error("Некорректное имя анимации");
   const list=[];
   for(let p=32;p<data.length;p+=86){
     if(data[p]<2||data[p]>200||data[p+1]>2)throw Error("Неверное время или тип перехода");
     list.push({ms:data[p]*50,curve:data[p+1],rgb:all.map(k=>[...data.slice(p+2+k*3,p+5+k*3)])})
   }
   return {name,list,value}
 }
 function chooseFree(){
   const free=lib.findIndex(x=>!x.count);
   $("slot").selectedIndex=free;buttons();
   if(free<0)message("Нет свободных мест. Выбери замену вручную или сохрани в HA.")
 }
 function openCopy(entry){
   frames=entry.list;idx=0;history=[];resetPalette();chosen=-1;controls();restoreMix();scope(true);mark();
   $("sceneName").value=entry.name;$("library").value="";chooseFree();draw();auto()
 }
 const ws=(type,data={})=>card.h.callWS({type:"frontend/"+type+"_user_data",key:userKey,...data});
 async function refreshBook(){
   const {value}=await ws("get");
   book=(value??[]).map(decodeScene);
   $("book").replaceChildren(...book.map((item,i)=>new Option(item.name,i)));
   if(!book.length)$("book").add(new Option("Пока пусто",""));
   $("loadBook").disabled=$("removeBook").disabled=!book.length
 }
 $("archive").ontoggle=()=>{if($("archive").open)card.run(refreshBook,true)};
 $("toBook").onclick=()=>card.run(async()=>{
   const value=encodeScene(),name=title();
   await refreshBook();
   const existing=book.findIndex(v=>v.name===name);
   if(existing>=0&&!confirm("Обновить «"+name+"» в библиотеке HA?"))return;
   const values=book.map(o=>o.value);
   values[existing<0?values.length:existing]=value;
   await ws("set",{value:values});await refreshBook();
   $("book").selectedIndex=book.findIndex(o=>o.value===value);
   message("Сохранено в HA · "+name)
 });
 $("loadBook").onclick=()=>{if(discard()){message("Открыта копия из HA");openCopy(structuredClone(book[$("book").selectedIndex]))}};
 $("duplicate").onclick=()=>{
   let name=title();
   while(enc.encode(name+" 2").length>30)name=Array.from(name).slice(0,-1).join("");
   $("sceneName").value=name+" 2";$("library").value="";mark();message("Копия готова к сохранению");chooseFree();header()
 };
 $("removeBook").onclick=()=>card.run(async()=>{
   const item=book[$("book").selectedIndex];
   if(!confirm("Удалить «"+item.name+"» только из библиотеки HA?"))return;
   await refreshBook();await ws("set",{value:book.filter(x=>x.value!==item.value).map(x=>x.value)});
   await refreshBook();message("Удалено из HA")
 });
 $("removeSlot").onclick=()=>card.run(async()=>{
   if(!$("library").value)return;
   const i=Number($("library").value),entry=lib[i];
   const assigned=gestures.filter(dir=>$("transition"+gestureSlots[dir]).selectedIndex===i+1);
   if(assigned.length)throw Error("Сначала смени пресет в настройках жестов · "+assigned.map(dir=>directionName[dir]).join(", "));
   if([0,1].some(b=>$("assign"+b).selectedIndex===i+4||card.state("transition"+b)===card.h.states[card.id("transition"+b)].attributes.options[i+1]))throw Error("Пресет используется. Сначала смени его в подсветке или переходах.");
   const notice=await card.noticeUsesSlot(i+1);
   if(notice)throw Error("Сначала смени анимацию в уведомлении «"+notice.name+"».");
   if(entry!==lib[i]||$("library").value!==String(i))throw Error("Список изменился. Выбери пресет ещё раз.");
   if(!confirm("Удалить пресет № "+(i+1)+" «"+entry.name+"» с выключателя? Копии в библиотеке HA останутся."))return;
   await exchange(i,-1,btoa(String.fromCharCode(1,...new Uint8Array(31))));
   await card.wait(()=>lib[i]?.count===0);
   $("library").value="";if(slot()===i)chooseFree();buttons();$("slotStatus").textContent="Пресет «"+entry.name+"» удалён. Место № "+(i+1)+" свободно."
 });
 $("exportOne").onclick=()=>card.run(async()=>{
   const json=JSON.stringify({format:"tx-animation-1",scene:encodeScene()});
   const link=document.createElement("a");
   link.href=URL.createObjectURL(new Blob([json],{type:"application/json"}));
   link.download=title()+".json";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
 });
 $("importOne").onclick=()=>$("jsonFile").click();
 $("jsonFile").onchange=()=>card.run(async()=>{
   const file=$("jsonFile").files[0];$("jsonFile").value="";
   if(!file||!discard())return;
   if(file.size>8192)throw Error("Нужен JSON одной анимации");
   const value=JSON.parse(await file.text());
   if(value?.format!=="tx-animation-1")throw Error("Выбери файл анимации TX Ultimate");
   const entry=decodeScene(value.scene);message("Файл открыт в редакторе");openCopy(entry)
 });
 $("saveScene").onclick=()=>{
   const i=slot(),name=title();
   if($("slot").selectedIndex<0){$("sceneStatus").textContent="Выбери место для сохранения";return}
   if(lib[i].count&&!confirm("Заменить «"+lib[i].name+"»? Изменятся все профили, переходы, жесты и уведомления с этим пресетом."))return;
   card.run(async()=>{
     const encoded=encodeScene();
     $("sceneStatus").textContent="Сохранение…";
     if(await exchange(i,-1,encoded)!=="ok")throw Error("Нет подтверждения записи");
     await card.wait(()=>lib[i]?.name===name&&lib[i].count===frames.length);
     $("library").value=i;buttons();
     dirty=false;$("draft").dataset.dirty="false";$("draft").textContent="Сохранено";
     const dest=$("destination").value;
     if(dest){
       const option=card.h.states[card.id(dest)].attributes.options[i+(dest.startsWith("fx")?4:1)];
       $("sceneStatus").textContent="Сохранено. Назначаю…";
       await card.send(dest,"select_option",{option});await card.wait(()=>card.state(dest)===option)
     }
     const gesture=gestures.find(dir=>dest==="transition"+gestureSlots[dir]);
     $("sceneStatus").textContent=dest?"Назначено · "+$("destination").selectedOptions[0].text:"Сохранено на выключателе";
     if(gesture&&card.state(gesture)!=="on")$("sceneStatus").textContent+=". Чтобы анимация срабатывала, включи "+(gesture==="tap"?"«Касание без реле»":"жест")+" в разделе «Жесты»."
   })
 };
 $("openScene").onclick=()=>{
   if(!discard())return;
   card.run(async()=>{
     const i=Number($("library").value),entry=lib[i],loaded=[];stop();
     for(let j=0;j<entry.count;j+=2){
       $("sceneStatus").textContent="Загрузка · "+(j+1)+" / "+entry.count;
       const data=Uint8Array.from(atob(await exchange(i,j/2)),c=>c.charCodeAt(0));
       if(data.length!==86*Math.min(2,entry.count-j))throw Error("Размер кадра не совпал");
       for(let p=0;p<data.length;p+=86)loaded.push({ms:data[p]*50,curve:data[p+1],rgb:all.map(k=>[...data.slice(p+2+k*3,p+5+k*3)])})
     }
     frames=loaded;idx=0;history=[];resetPalette();chosen=-1;controls();restoreMix();scope(true);dirty=false;$("draft").dataset.dirty="false";$("draft").textContent="Из памяти";
     $("sceneName").value=entry.name;$("sceneStatus").textContent="Можно изменить и сохранить как копию."; $("slot").value=i;buttons();draw();auto()
   })
 };
 for(const bank of [0,1])$("assign"+bank).onchange=()=>{
   const option=$("assign"+bank).value;
   card.run(async()=>{await card.send("fx"+bank,"select_option",{option});await card.wait(()=>card.state("fx"+bank)===option)})
 };
 return ()=>{
   const pages=["dirA","dirB","dirC","dirD"].map(k=>card.state(k)),dir=pages.join("");
   if(lastDir!==dir){
     lastDir=dir;const current=$("slot").value,wasEmpty=!lib[current]?.count;
     lib=pages.every(p=>/^S1([A-Za-z0-9+/]{43}=){4}$/.test(p))?pages.flatMap(p=>p.slice(2).match(/.{44}/g).map(word=>{
       const a=Uint8Array.from(atob(word),c=>c.charCodeAt(0));
       return {count:a[1],name:dec.decode(a.slice(2)).replace(/\0+$/,"")}
     })):[];
     $("emptyScenes").hidden=lib.length!==16||lib.some(x=>x.count);
     const selected=$("library").value;
     $("library").replaceChildren(new Option("Мои анимации · "+lib.filter(x=>x.count).length+" из 16",""),...lib.flatMap((x,i)=>x.count?[new Option((i+1)+" · "+x.name,i)]:[]));
     if(selected)$("library").value=selected;
     $("slot").replaceChildren(...lib.map((x,i)=>new Option(x.count?"Заменить · "+x.name:"Новое место "+(i+1),i)));
     if(current&&(card.busy||!wasEmpty||!lib[current]?.count))$("slot").value=current;else $("slot").selectedIndex=Math.max(0,lib.findIndex(x=>!x.count));
     buttons()
   }
   for(const i of transitionSlots){
     const key="transition"+i,sel=$(key),entity=card.h.states[card.id(key)];
     if(i>=2){
       const supported=entity?.attributes.options?.length===17&&["hold","fade","intensity"].every(k=>Number.isFinite(Number(card.state(k+i))));
       $("animation"+i).hidden=!supported;
       $("destination").querySelector('[value="'+key+'"]').disabled=!supported;
       if(!supported)continue;
       $("test_transition"+i).hidden=!card.h.services?.esphome?.[card.cfg.unit.base+"preview_animation"]
     }
     const options=entity?.attributes.options||[],version=dir+"|"+options.join("/");
     if(sel.dataset.version!==version){
       sel.dataset.version=version;
       sel.replaceChildren(...options.map((value,j)=>{
         if(value===profileFade)return new Option(value,value);
         const item=lib[j-1],o=new Option(j?j+" · "+(item?.name||"Свободно"):"Без эффектов",value);
         o.disabled=j>0&&!item?.count;return o
       }));
       const smooth=Array.from(sel.options).find(o=>o.value===profileFade);
       if(smooth)sel.insertBefore(smooth,sel.options[1])
     }
     sel.value=entity?.state||"";
     sel.disabled=sel.selectedIndex<0;
     const smooth=sel.value===profileFade;
     $("fadeHint"+i).hidden=!smooth;
     $("presetSettings"+i).hidden=smooth;
     $("timing"+i).disabled=!smooth&&!lib[options.indexOf(sel.value)-1]?.count;
     for(const name of ["hold","fade","intensity"]){
       const k=name+i;
       if(card.shadowRoot.activeElement!==$(k))$(k).value=card.state(k)
     }
     $("timing"+i).hidden=$("timing"+i).disabled;
     if(i<2){
       const stop="stopLast"+i;
       $("stopBox"+i).hidden=!card.id(stop);
       $(stop).checked=card.state(stop)==="on";
       $(stop).disabled=!["on","off"].includes(card.state(stop))
     }
     timing(i)
   }
   for(const [id,b] of [["assign0",0],["assign1",1],["effect",card.bank]]){
     const fx=card.h.states[card.id("fx"+b)],s=$(id);
     const opts=fx?.attributes.options||[];
     const version=dir+"|"+opts.join("/");
     if(s.dataset.version!==version){
       s.dataset.version=version;
       s.replaceChildren(...opts.map((x,i)=>{
         const item=lib[i-4],o=new Option(i<4?x:(i-3)+" · "+(item?.name||"Свободно"),x);
         o.disabled=i>=4&&!item?.count;return o
       }))
     }
     s.value=fx?.state||""
   }
 }
}

function extras(card){
 const $=card.$,state=k=>card.state(k),entity=k=>card.h.states[card.id(k)],svc=(key,data)=>card.h.callService("esphome",card.cfg.unit.base+key,data);
 const fail=msg=>{throw Error(msg)},num=k=>Number($(k).value),checked=k=>Number($(k).checked),color=k=>parseInt($(k).value.slice(1),16),rgb=n=>"#"+n.toString(16).padStart(6,"0");
 const saveUser=(key,value)=>card.h.callWS({type:"frontend/set_user_data",key,value}),readUser=async key=>(await card.h.callWS({type:"frontend/get_user_data",key})).value??[];
 const task=(id,fn)=>$(id).onclick=()=>card.run(fn);
 const validInt=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 const dailyKeys=["enabled","start_min","end_min","dim","color","quiet","night_color","wake","level"];
 const dailyValid=x=>Array.isArray(x)&&x.length===9&&x[1]!==x[2]&&x.every((n,i)=>validInt(n,0,[1,1439,1439,100,16777215,100,1,1,100][i]));
 const timeString=m=>[Math.floor(m/60),m%60].map(n=>String(n).padStart(2,"0")).join(":");
 const mins=k=>$(k).valueAsNumber/60000;
 let seenDaily,seenHealth,seenSlots,seenMask,nightMask;
 const fullMask=0xfffffff;
 const nightDots=card.dots.map((orig,i)=>{
  const b=orig.cloneNode(true);
  b.type="button";b.setAttribute("aria-label",orig.title);
  b.onclick=()=>changeNight(nightMask^(1<<i));
  $("nightMap").append(b);
  return b
 });
 const nightSides=[...sides,all,[]].map((points,i)=>{
  const b=document.createElement("button"),mask=points.reduce((m,n)=>m|(1<<n),0);
  b.type="button";b.textContent=[...names,"Все 28","Снять все"][i];
  b.onclick=()=>changeNight(i>=4?mask:(nightMask&mask)===mask?nightMask&~mask:nightMask|mask);
  $("nightSides").append(b);
  return {b,mask}
 });
 function changeNight(mask){
  nightMask=mask;
  showNight();nightEdited()
 }
 async function saveMask(mask){
  if(mask===seenMask||mask===undefined)return;
  await svc("night_leds",{mask});
  await card.wait(()=>state("nightLeds")===String(mask))
 }
 function showNight(){
  $("nightFields").hidden=!$("nightOn").checked;
  $("nightPicker").hidden=!$("overrideNight").checked;
  $("nightSelection").hidden=!$("overrideNight").checked||nightMask===undefined;
  if(nightMask!==undefined){
   const tint=$("nightColor").value,n=color("nightColor");
   const ink=((n>>16)*.3+((n>>8)&255)*.6+(n&255)*.1)>143?"#07131d":"white";
   let count=0;
   nightDots.forEach((b,i)=>{
    const on=!!(nightMask&(1<<i));
    if(on)count++;
    b.setAttribute("aria-pressed",on);
    b.style.setProperty("--led",on?tint:"#121922");
    b.style.setProperty("--glow",on?tint:"transparent");
    b.style.setProperty("--ink",on?ink:"#9baabd");
    b.classList.toggle("active",on)
   });
   for(const {b,mask} of nightSides){
    const on=mask?(nightMask&mask)===mask:!nightMask;
    b.classList.toggle("active",on);b.setAttribute("aria-pressed",on)
   }
   $("nightCount").textContent=count+" из 28";
   $("nightStatus").textContent=count?"Выбор действует только на ночник. Анимации и уведомления используют свою подсветку.":"Ночник не будет светиться. Выбери хотя бы одну точку, чтобы он светился."
  }
  for(const k of ["dim","quiet","noticeLevel"])$(k+"Out").value=$(k).value+"%";
 }
 const nightValues=()=>[checked("nightOn"),mins("nightStart"),mins("nightEnd"),num("dim"),color("nightColor"),num("quiet"),checked("overrideNight"),checked("wake"),num("noticeLevel")];
 function nightEdited(){
  card.nightDirty=nightValues().join(",")!==seenDaily||nightMask!==seenMask;
  $("saveNight").disabled=!card.nightDirty;
  $("nightReset").hidden=!card.nightDirty;
  $("nightHint").textContent=card.nightDirty?"Изменения пока видны только здесь.":""
 }
 $("nightMenu").oninput=()=>{showNight();nightEdited()};
 $("nightReset").onclick=()=>{
  seenDaily=undefined;seenMask=undefined;
  update()
 };
 async function applyDaily(x,mask){
  if(!dailyValid(x))fail("Проверь время начала и окончания. Они должны отличаться.");
  await saveMask(mask);
  if(seenDaily===x.join(","))return;
  await svc("daily",Object.fromEntries(dailyKeys.map((k,i)=>[k,x[i]])));
  await card.wait(()=>state("daily")===x.join(","))
 }
 task("saveNight",async()=>{
  await applyDaily(nightValues(),nightMask);
  nightEdited();
  $("nightHint").textContent="Настройки сохранены на панели"
 });
 function update(){
  if(!$("notices").hidden)updateVibration();
  const sp=entity("speech")?.attributes;
  $("noticeMute").textContent=sp?.is_volume_muted?"Плеер без звука. Включи звук в разделе «Речь и записи».":supportsLevel()?"Только для этого сценария. Ночной лимит сохраняется.":"Для отдельной громкости нужна прошивка с поддержкой звука сценариев.";
  $("noticeGain").hidden=!supportsLevel();
  const mask=Number(state("nightLeds"));
  if(validInt(mask,0,fullMask)&&mask!==seenMask){
   seenMask=nightMask=mask;showNight()
  }
  const raw=state("daily"),daily=raw?.split(",").map(Number);
  if(seenDaily!==raw&&dailyValid(daily)){
   seenDaily=raw;
   $("info_night").textContent=daily[0]?"Ночной режим · "+timeString(daily[1])+"–"+timeString(daily[2]):"Расписание и ночник · выкл";
   $("nightOn").checked=!!daily[0];$("nightStart").value=timeString(daily[1]);$("nightEnd").value=timeString(daily[2]);
   $("dim").value=daily[3];$("nightColor").value=rgb(daily[4]);$("quiet").value=daily[5];
   $("overrideNight").checked=!!daily[6];$("wake").checked=!!daily[7];$("noticeLevel").value=daily[8];showNight();
   if(!card.busy)nightEdited()
  }
  const health=state("health");
  if(health!==seenHealth){
   seenHealth=health;
   const [sec,db,temp,reason,free,low,night,sync,mode,left]=(health||"").split(",").map(Number);
   const reasons=["Неизвестно","Подача питания","Внешний сброс","Перезапуск ПО","Ошибка программы","Контроль прерываний","Зависание задачи","Сторожевой таймер","Пробуждение","Просадка питания","Сброс через SDIO","USB","JTAG","Сбой питания","Блокировка"];
   $("health").replaceChildren();
   const fmt=n=>Math.round(n/1024)+" КБ";
   for(const [k,v] of [["Связь Wi-Fi",Number.isFinite(db)?db+" дБм":"—"],["Чип ESP32",Number.isFinite(temp)?temp+" °C":"Нет данных"],["Без перезагрузки",Number.isFinite(sec)?Math.floor(sec/86400)+" д "+Math.floor(sec/3600)%24+" ч "+Math.floor(sec/60)%60+" мин":"—"],["Причина запуска",reasons[reason]||"—"],["Свободно ОЗУ",free?fmt(free):"—"],["Минимум с запуска",low?fmt(low):"—"],["Сейчас",!sync?"Жду время HA":night?"Ночь":"День"],["Оповещение",mode===4?"Таймер":mode?"Активно":"Нет"]]){
    const d=document.createElement("div"),b=document.createElement("b");b.textContent=v;d.append(k,b);$("health").append(d)
   }
  $("timerView").textContent=mode===4?"Таймер · "+Math.ceil(left/60)+" мин":"Таймер";
  $("timerHint").textContent=mode===4?"Осталось около "+Math.ceil(left/60)+" мин":"";
  }
  const slots=$("library");
  const sig=slots.innerHTML;
  if(seenSlots!==sig){
   seenSlots=sig;
   const sel=$("noticeScene"),cur=sel.value;
   sel.replaceChildren(...Array.from(slots.options).filter(o=>o.value!=="").map(o=>new Option(o.text,Number(o.value)+1)));
   if([...sel.options].some(o=>o.value===cur))sel.value=cur
  }
 }
 const stopData={kind:0,color:0,seconds:1,scene:0,tone:0,buzz:false};
 for(const id of ["notice","timer"])$(id+"View").onclick=()=>{
  for(const name of ["notice","timer"]){
   $(name+"Form").hidden=id!==name;
   $(name+"View").classList.toggle("active",id===name);
   $(name+"View").setAttribute("aria-pressed",id===name)
  }
 };
 task("startTimer",async()=>{
  if(!validInt(num("timerMin"),1,1440))fail("Укажи от 1 до 1440 минут");
  await svc("notice",{...stopData,kind:4,seconds:num("timerMin")*60,color:color("timerColor")});
  $("timerHint").textContent="Таймер запущен"
 });
 task("cancelTimer",()=>svc("notice",stopData));
 task("stopNotice",async()=>{
  await svc("notice",stopData);
  if(state("speech")==="playing")await card.send("speech","media_stop")
 });

 const uid=card.cfg.unit.key,scriptPrefix="tx"+uid+"_",legacy=uid.length===6;
 const clipPrefix=legacy?"":"tx"+uid+".",mediaDir=legacy?"tx-"+uid:"tx-ultimate";
 const folder="media-source://media_source/local/"+mediaDir,scriptsKey=scriptPrefix+"notices16",bookKey="tx_studio_"+uid;
 const format="tx-"+uid+"-16";
 let tracks=[],notices=[],pcm,localUrl;
 const mediaName=id=>id.slice(folder.length+1),pretty=id=>mediaName(id).slice(clipPrefix.length).replace(/-\d{13}\.wav$/,"");
 const belongs=id=>typeof id==="string"&&id.startsWith(folder+"/"+clipPrefix)&&/^[\p{L}\p{N} _-]{1,60}-\d{13}\.wav$/u.test(mediaName(id).slice(clipPrefix.length));
 async function refreshSounds(){
  const data=await card.h.callWS({type:"media_source/browse_media",media_content_id:folder}).catch(()=>({children:[]}));
  tracks=data.children.map(o=>o.media_content_id).filter(belongs).sort((a,b)=>a.localeCompare(b,"ru"));
  for(const id of ["track","sounds"]){
   const el=$(id),v=el.value;
   el.replaceChildren(...tracks.map(id=>new Option(pretty(id),id)));
   if(tracks.includes(v))el.value=v;
   if(!tracks.length)el.add(new Option("Пока нет записей",""))
  }
  $("openSound").disabled=$("deleteSound").disabled=!tracks.length;
 }
 async function fileOf(id){
  const res=await card.h.fetchWithAuth("/media/local/"+mediaDir+"/"+encodeURIComponent(mediaName(id)));
  if(!res.ok)fail("Не удалось открыть запись HA");
  return res.blob()
 }
 async function putFile(name,blob){
  const body=new FormData();body.append("media_content_id",folder);body.append("file",blob,name);
  const res=await card.h.fetchWithAuth("/api/media_source/local_source/upload",{method:"POST",body});
  if(!res.ok)fail("Проверь, что есть папка /media/"+mediaDir+" и права на загрузку медиа.");
  return (await res.json()).media_content_id
 }
 async function editAudio(file,title){
  if(file.size>32*1024*1024)fail("Выбери запись до 32 МБ");
  const ctx=new OfflineAudioContext(1,1,16000);
  const src=await ctx.decodeAudioData(await file.arrayBuffer());
  const dest=new OfflineAudioContext(1,src.length,16000),node=dest.createBufferSource();
  node.buffer=src;node.connect(dest.destination);node.start();
  pcm=(await dest.startRendering()).getChannelData(0);
  $("cutFrom").value=0;$("cutTo").value=Math.min(60,src.duration).toFixed(2);
  $("audioTitle").value=title.slice(0,60);$("trim").hidden=false;
  $("soundHint").textContent="Длина "+src.duration.toFixed(2)+" с. Выбери до минуты для HA или до 1,5 с для касания.";
  $("localPlayer").pause();$("localPlayer").removeAttribute("src");$("localPlayer").load()
 }
 function cut(max){
  const a=Math.round(num("cutFrom")*16000),b=Math.min(pcm.length,Math.round(num("cutTo")*16000));
  if(!validInt(a,0,b-160)||b-a>16000*max)fail("Выбери начало и конец фрагмента длиной до "+String(max).replace(".",",")+" с");
  const n=b-a,buf=new ArrayBuffer(44+n*2),view=new DataView(buf);
  new Uint8Array(buf).set(new TextEncoder().encode("RIFF    WAVEfmt                     data"));
  for(const [off,v] of [[4,36+n*2],[16,16],[24,16000],[28,32000],[40,n*2]])view.setUint32(off,v,true);
  for(const [off,v] of [[20,1],[22,1],[32,2],[34,16]])view.setUint16(off,v,true);
  for(let i=0;i<n;i++)view.setInt16(44+2*i,Math.round(32767*Math.min(1,i/48,(n-1-i)/80)*Math.max(-1,Math.min(1,pcm[i+a]))),true);
  return new Blob([buf],{type:"audio/wav"})
 }
 $("soundShelf").ontoggle=()=>{if($("soundShelf").open)card.run(refreshSounds,true)};
 $("sourceAudio").onchange=()=>{const f=$("sourceAudio").files[0];if(f)card.run(()=>editAudio(f,f.name.replace(/\.[^.]*$/,"")))};
 task("openSound",async()=>{const id=$("sounds").value;await editAudio(await fileOf(id),pretty(id))});
 task("playCut",async()=>{
  const player=$("localPlayer");if(localUrl)URL.revokeObjectURL(localUrl);
  player.src=localUrl=URL.createObjectURL(cut(60));await player.play()
 });
 task("addSound",async()=>{
  const name=$("audioTitle").value.replace(/[^\p{L}\p{N} _-]/gu,"").trim();
  if(!name)fail("Дай записи название");
  const id=await putFile(clipPrefix+name+"-"+Date.now()+".wav",cut(60));
  await refreshSounds();$("sounds").value=$("track").value=id;$("soundHint").textContent="Готово. Запись можно выбрать в уведомлениях."
 });
 task("deleteSound",async()=>{
  const id=$("sounds").value;
  if((await readUser(scriptsKey)).some(s=>s.file===id))fail("Сначала смени звук в уведомлении, где он используется");
  if(!confirm("Удалить «"+pretty(id)+"» из HA? В других автоматизациях запись тоже перестанет работать."))return;
  await card.h.callWS({type:"media_source/local_source/remove",media_content_id:id});await refreshSounds()
 });
 for(const i of [0,1])task("cut"+i,async()=>{
  const file=cut(1.5);
  if(Number(state("clips").split(",")[i])&&!confirm("Заменить твой файл на выключателе?"))return;
  await card.upload(i,file);$("soundHint").textContent="Фрагмент сохранён на панели"
 });

 const templates=[
 ["Звонок в дверь",2,0x32bcff,5,"4","",false],
 ["Протечка",3,0xff351f,12,"speech","Обнаружена протечка",true],
 ["Стирка завершена",2,0x25ef96,8,"speech","Стирка завершена",false],
 ["Нет сети",1,0xff8910,15,"0","",false],
 ["Рассвет",5,0xff994a,300,"0","",false]];
 for(let i=1;i<=7;i++)$("chime").add(new Option("Sonoff "+i,String(i)));
 $("noticeForm").oninput=e=>{
  if(e.target.id==="savedNotice")return;
  card.noticeDirty=true;
  $("noticeHint").textContent="Черновик. Нажми «Сохранить сценарий в HA», чтобы использовать его в автоматизации."
 };
 $("noticeVol").oninput=()=>$("noticeVolVal").textContent=num("noticeVol")+"%";
 const supportsLevel=()=>!!card.id("noticeAudio")&&!!card.h?.services?.esphome?.[card.cfg.unit.base+"notice_sound"];
 const defaultLevel=()=>Math.round(100*(card.h?.states[card.id("speech")]?.attributes.volume_level??.75));
 function fields(){
  updateVibration();
  $("noticeSoundLevel").hidden=$("chime").value==="0";
  let k=$("kind").selectedIndex,j=$("chime").value;
  $("sceneLine").hidden=k!==6;$("colorLine").hidden=!k||k===6;$("noticeTime").hidden=!k;
  $("fileLine").hidden=j!=="file";$("speechLine").hidden=j!=="speech";
  $("delNotice").hidden=!$("savedNotice").value
 }
 $("kind").onchange=$("chime").onchange=$("noticeBuzz").onchange=fields;
 const supportsPWM=()=>!!card.h?.services?.esphome?.[card.cfg.unit.base+"haptic_pwm"];
 const selectedVibration=()=>({pattern:num("noticePattern"),strength:num("noticeStrength")});
 function updateVibration(){
  const enabled=$("noticeBuzz").checked;
  const pwm=supportsPWM();
  $("noticePower").hidden=!enabled||!pwm;
  $("noticeLegacy").hidden=!enabled||pwm;
  const {pattern,strength}=selectedVibration();
  $("noticeStrengthVal").textContent=strength+"%";
  $("noticeMotorHint").textContent=motorHint(pattern)+". "+(strength===0?"Выбери силу выше нуля или отключи вибрацию.":strength<40?"При малой мощности мотор может не запуститься.":"Сохраняется только для этого сценария.");
  $("tryNoticeMotor").disabled=!strength||!pwm
 }
 $("noticeStrength").oninput=$("noticePattern").onchange=updateVibration;
 $("tryNoticeMotor").onclick=()=>{
  const vibration=selectedVibration();
  card.run(()=>svc("haptic_pwm",vibration))
 };
 function fill({id,name,kind,color,seconds,chime,text,buzz,file,scene,vibration,level}){
  $("noticeVol").value=level??defaultLevel();$("noticeVol").oninput();
  $("oldVolume").hidden=!id||level!==undefined||chime==="0";
  $("noticePattern").value=vibration?.pattern??1;
  const old=Number(card.h?.states[card.id("strength_notice")]?.state);
  $("noticeStrength").value=vibration?.strength??(Number.isFinite(old)?old:100);
  $("noticeLegacyHint").hidden=!id||!buzz||!!vibration;
  $("noticeName").value=name;$("kind").selectedIndex=kind;$("noticeColor").value=rgb(color);
  $("units").value=seconds%60?"1":"60";$("seconds").value=seconds/num("units");
  $("chime").value=chime;$("words").value=text;$("noticeBuzz").checked=buzz;
  if(file)$("track").value=file;
  if(scene)$("noticeScene").value=scene;
  fields()
 }
 function example(i){
  card.noticeDirty=false;
  const [name,kind,color,seconds,chime,text,buzz]=templates[i];
  $("savedNotice").value="";fill({name,kind,color,seconds,chime,text,buzz});
  $("noticeHint").textContent="Сохрани в HA, чтобы запускать из автоматизаций."
 }
 const replaceNotice=()=>!card.noticeDirty||confirm("Заменить несохранённый черновик уведомления?");
 card.shadowRoot.querySelectorAll("[data-eg]").forEach(b=>b.onclick=()=>{
  if(!replaceNotice())return;
  example(+b.dataset.eg);activeNotice=""
 });
 example(0);
 let activeNotice="";
 function refreshList(id){
  $("savedNotice").replaceChildren(new Option("Новое уведомление",""),...notices.map(x=>new Option(x.name,x.id)));
  $("savedNotice").value=id||"";activeNotice=$("savedNotice").value;fields()
 }
 $("savedNotice").onchange=()=>{
  if(!replaceNotice()){$("savedNotice").value=activeNotice;return}
  activeNotice=$("savedNotice").value;card.noticeDirty=false;
  const item=notices.find(x=>x.id===$("savedNotice").value);
  if(!item)return example(0);
  fill(item);$("noticeHint").textContent="Сценарий HA · Sonoff · "+card.cfg.label+" — "+item.name
 };
 card.noticeUsesSlot=async slot=>(await readUser(scriptsKey)).find(n=>n.kind===6&&n.scene===slot);
 card.openNotices=()=>card.run(async()=>{
  const id=$("savedNotice").value;
  if(!card.noticeDirty&&!id){
   $("noticeStrength").value=Number(state("strength_notice"))||100;
   $("noticeVol").value=defaultLevel();$("noticeVol").oninput()
  }
  await refreshSounds();notices=await readUser(scriptsKey);refreshList(id)
 },true);
 function validateNotice(n){
  if(!new RegExp("^"+scriptPrefix+"[0-9]{13}$").test(n.id)||typeof n.name!=="string"||!n.name.trim()||n.name.length>50||!validInt(n.kind,0,6)||!validInt(n.color,0,16777215)||!validInt(n.seconds,1,86400)||typeof n.buzz!=="boolean"||!validInt(n.scene,n.kind===6?1:0,16)||!["speech","file","0","1","2","3","4","5","6","7"].includes(n.chime))fail("Проверь название, длительность и выбранную анимацию");
  if(n.chime==="speech"&&(typeof n.text!=="string"||!n.text.trim()||n.text.length>240||/\{[\{%#]/.test(n.text)))fail("Введи обычный текст без шаблонов HA");
  if(n.chime==="file"&&!belongs(n.file))fail("Выбери запись в библиотеке звуков");
  if(n.level!==undefined&&!validInt(n.level,0,100))fail("Проверь громкость уведомления.");
  if(n.vibration!==undefined&&(!validInt(n.vibration?.pattern,1,noticePatterns.length)||!validInt(n.vibration.strength,1,100)))fail("Выбери рисунок и силу вибрации от 1 до 100%.");
  if(!n.kind&&!n.buzz&&n.chime==="0")fail("Выбери подсветку, звук или вибрацию")
 }
 function draft(){
  const kind=$("kind").selectedIndex,chime=$("chime").value;
  const n={id:$("savedNotice").value||scriptPrefix+Date.now(),name:$("noticeName").value.trim(),kind,color:color("noticeColor"),seconds:kind?num("seconds")*num("units"):1,scene:kind===6?num("noticeScene"):0,chime,text:chime==="speech"?$("words").value.trim():"",file:chime==="file"?$("track").value:"",buzz:$("noticeBuzz").checked};
  if(chime!=="0"&&supportsLevel())n.level=num("noticeVol");
  else if(chime!=="0"&&card.id("noticeAudio"))fail("Подожди подключения команды громкости уведомлений.");
  if(!n.kind&&!n.buzz&&n.level===0)fail("Добавь громкость, подсветку или вибрацию.");
  if(n.buzz&&supportsPWM())n.vibration=selectedVibration();
  else if(n.buzz&&card.id("strength_notice"))fail("Подожди подключения команды вибрации ESPHome.");
  validateNotice(n);return n
 }
 function sequence(n){
  const player=card.id(n.level===undefined?"speech":"noticeAudio");
  const steps=noticeSteps(card.cfg.unit.base,n);
  if(n.level===0)return steps;
  if(n.chime==="speech")steps.push({action:"tts.speak",data:{entity_id:card.voice,media_player_entity_id:player,message:n.text}});
  if(n.chime==="file")steps.push({action:"media_player.play_media",data:{entity_id:player,media_content_type:"music",media_content_id:n.file,announce:true}});
  return steps
 }
 const route=id=>"config/script/config/"+id;
 async function saveScript(n){
  const cfg={alias:"Sonoff · "+card.cfg.label+" — "+n.name,mode:"restart",icon:"mdi:bell-ring-outline",sequence:sequence(n)};
  await card.h.callApi("POST",route(n.id),cfg)
 }
 task("tryNotice",async()=>{
  for(const s of sequence(draft()))await card.h.callService(...s.action.split("."),s.data)
 });
 task("saveNotice",async()=>{
  const n=draft(),list=await readUser(scriptsKey);
  if(list.some(x=>x.id!==n.id&&x.name===n.name))fail("Такое имя уже есть. Выбери его в списке или дай другое название.");
  await saveScript(n);
  notices=[...list.filter(x=>x.id!==n.id),n];await saveUser(scriptsKey,notices);
  $("oldVolume").hidden=true;$("noticeLegacyHint").hidden=true;card.noticeDirty=false;refreshList(n.id);$("noticeHint").textContent="Готово. В автоматизации добавь действие «Сценарий» и выбери «Sonoff · "+card.cfg.label+" — "+n.name+"»."
 });
 task("delNotice",async()=>{
  const id=$("savedNotice").value;
  if(!confirm("Удалить сценарий из HA? В автоматизациях он перестанет работать."))return;
  await card.h.callApi("DELETE",route(id));
  notices=(await readUser(scriptsKey)).filter(x=>x.id!==id);await saveUser(scriptsKey,notices);refreshList();example(0)
 });

 const knobs=["speed0","speed1","intensity0","intensity1","hold0","hold1","fade0","fade1","duration","volume"];
 const picks=["tone0","tone1","transition0","transition1","fx0","fx1","editBank","editZone"],toggles=["audio","remote","motor"];
 const hint=t=>$("copyHint").textContent=t;
 const binary=u=>{let s="";for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const clipSizes=()=>state("clips").split(",").slice(0,2).map(Number);
 function validate(b){
  if(b.transitionStops!==undefined&&(!Array.isArray(b.transitionStops)||b.transitionStops.length!==2||!b.transitionStops.every((v,i)=>card.id("stopLast"+i)&&["on","off"].includes(v))))fail("Проверь остановку переходов и версию прошивки");
  if(b.transitionLeads!==undefined&&(!Array.isArray(b.transitionLeads)||b.transitionLeads.length!==2||!b.transitionLeads.every((v,i)=>card.id("lead"+i)&&validInt(v,0,5000)&&v%10===0)))fail("Проверь опережение переходов и версию прошивки");
  if(b.relayVolumes!==undefined&&(!Array.isArray(b.relayVolumes)||b.relayVolumes.length!==2||!b.relayVolumes.every((v,i)=>card.id("relayVol"+i)&&validInt(v,-1,100))))fail("Проверь громкость переходов и версию прошивки");
  if(b.relayPulses!==undefined&&(!Array.isArray(b.relayPulses)||b.relayPulses.length!==2||!b.relayPulses.every((v,i)=>card.h.states[card.id("relayPulsePattern"+i)]?.attributes.options.includes(v?.pattern)&&validInt(v.strength,0,100)&&validInt(v.duration,10,120)&&v.duration%5===0)))fail("Проверь вибрацию переходов и версию прошивки");
  if(b.strengths!==undefined&&(!Array.isArray(b.strengths)||b.strengths.length!==strengthKeys.length||!b.strengths.every(v=>validInt(v,0,100))))fail("Проверь уровни вибрации в копии");
  if(b.nightMask!==undefined&&!validInt(b.nightMask,0,fullMask))fail("Повреждён выбор светодиодов ночника");
  if(b.format!==format||!dailyValid(b.daily)||b.maps.length!==2||b.scenes.length!==16||b.clips.length!==2||!Array.isArray(b.media)||!Array.isArray(b.notices)||!Array.isArray(b.book))fail("Это не резервная копия этой панели");
  for(const s of b.maps){
   const parts=decode(s);
   if(!parts?.[0]||parts.map(pack).join("")!==s.slice(3))fail("Повреждён профиль подсветки")
  }
  for(const s of [...b.scenes.filter(s=>s!==null),...b.book])card.decodeTx(s);
  for(const k of knobs){
   const {min,max,step}=entity(k).attributes,v=b.settings[k];
   if(!Number.isFinite(v)||v<min||v>max||(v-min)%step!==0)fail("Неверная настройка "+k)
  }
  for(const k of picks)if(!entity(k).attributes.options.includes(b.settings[k]))fail("Недоступен вариант "+k);
  for(const k of toggles)if(!["on","off"].includes(b.settings[k]))fail("Повреждена настройка "+k);
  if(!(b.speech.volume>=0&&b.speech.volume<=1&&Number.isFinite(b.speech.volume))||typeof b.speech.mute!=="boolean")fail("Проверь настройки плеера");
  for(const c of b.clips){const n=atob(c).length;if(n>48000||n%2)fail("Неверная длина звука касания")}
  for(const {id,data} of b.media){
   if(!belongs(id)||data.length>2560060||!atob(data).startsWith("RIFF"))fail("Повреждена запись HA")
  }
  for(const n of b.notices)validateNotice(n)
 }
 async function collect(){
  const settings=Object.fromEntries([...knobs,...picks,...toggles].map(k=>[k,knobs.includes(k)?Number(state(k)):state(k)]));
  const attr=entity("speech").attributes,speech={volume:attr.volume_level,mute:attr.is_volume_muted};
  const maps=[state("map0"),state("map1")],daily=state("daily").split(",").map(Number),scenes=[],clips=[],media=[];
  const directory=()=>["dirA","dirB","dirC","dirD"].flatMap(k=>state(k).slice(2).match(/.{44}/g));
  const headers=directory();
  for(const [i,s] of headers.entries()){
   hint("Читаю анимации · "+(i+1)+" из 16");
   let raw=atob(s);const n=raw.charCodeAt(1);
   for(let j=0;j<n;j+=2)raw+=atob(await card.exchangeTx(i,j/2));
   scenes.push(n?btoa(raw):null)
  }
  if(headers.join("")!==directory().join(""))fail("Анимации изменились. Повтори сохранение.");
  for(const [slot,n] of clipSizes().entries()){
   let data="";
   for(let pos=0;pos<n;pos+=128){
    hint("Звук касания "+(slot+1)+" · "+Math.floor(pos/n*100)+"%");
    const token=1+Math.floor(Math.random()*2000000000),tag=token+":";
    await svc("read_clip",{slot,page:pos/128,token});
    await card.wait(()=>state("audioReply")?.startsWith(tag));
    data+=atob(state("audioReply").slice(tag.length))
   }
   if(data.length!==n)fail("Не удалось прочитать файл с панели");
   clips.push(btoa(data))
  }
  hint("Сохраняю библиотеку HA…");await refreshSounds();
  for(const id of tracks)media.push({id,data:binary(new Uint8Array(await (await fileOf(id)).arrayBuffer()))});
  const data={format:format,date:new Date().toISOString(),settings,maps,daily,speech,scenes,clips,book:await readUser(bookKey),notices:await readUser(scriptsKey),media};
  if([0,1].every(i=>card.id("stopLast"+i)))data.transitionStops=[0,1].map(i=>state("stopLast"+i));
  if(card.id("lead0"))data.transitionLeads=[0,1].map(i=>Number(state("lead"+i)));
  if(card.id("relayVol0"))data.relayVolumes=[0,1].map(i=>Number(state("relayVol"+i)));
  if(card.id("relayPulsePattern0"))data.relayPulses=[0,1].map(i=>({pattern:state("relayPulsePattern"+i),strength:Number(state("relayPulseStrength"+i)),duration:Number(state("relayPulseDuration"+i))}));
  if(card.id("strength_relay"))data.strengths=strengthKeys.map(k=>Number(state(k)));
  if(card.id("nightLeds"))data.nightMask=Number(state("nightLeds"));
  validate(data);return data
 }
 function download(b){
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(b)],{type:"application/json"}));
  a.download="Sonoff-"+uid+"-"+b.date.slice(0,19).replaceAll(":","-")+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 task("makeCopy",async()=>{
  const b=await collect();download(b);hint("Готово. Анимаций на панели — "+b.scenes.filter(Boolean).length+", уведомлений — "+b.notices.length+".")
 });
 $("loadCopy").onclick=()=>$("copyFile").click();
 $("copyFile").onchange=()=>card.run(async()=>{
  const f=$("copyFile").files[0];$("copyFile").value="";
  if(!f)return;
  const b=JSON.parse(await f.text());validate(b);
  if(b.notices.some(n=>n.level!==undefined)&&!supportsLevel())fail("Для этих сценариев нужна прошивка с отдельной громкостью.");
  if(b.notices.some(n=>n.vibration)&&!supportsPWM())fail("Для этих уведомлений нужна прошивка с регулировкой вибрации.");
  if(b.strengths&&!strengthKeys.every(k=>card.id(k)))fail("Обнови прошивку для восстановления силы вибрации");
  if(b.nightMask!==undefined&&!card.id("nightLeds"))fail("Обнови прошивку для восстановления настроек ночника");
  if(state("speech")==="playing")fail("Сначала останови воспроизведение");
  if(!confirm("Заменить настройки, звуки касаний и 16 ячеек панели? Сначала скачается текущая копия. Библиотеки HA будут объединены."))return;
  const old=await collect();download(old);
  for(const {id,data} of b.media)if(!tracks.includes(id))await putFile(mediaName(id),new Blob([bytes(data)],{type:"audio/wav"}));
  for(const [i,s] of b.scenes.entries()){
   if(s===old.scenes[i])continue;
   hint("Восстанавливаю анимацию "+(i+1));
   await card.exchangeTx(i,-1,s||btoa(String.fromCharCode(1,...new Uint8Array(31))))
  }
  for(const i of [0,1]){
   if(b.clips[i]!==old.clips[i]){
    hint("Восстанавливаю звук "+(i+1));
    await card.writePCM(i,bytes(b.clips[i]),$("copyHint"))
   }
   const key=i?"on":"off",map=b.maps[i],m=decode(map)[0];
   if(state("map"+i).slice(3,9)!==map.slice(3,9)){
    await card.send(key,"turn_on",{brightness:Math.max(1,m.v),rgb_color:m.rgb,transition:0});
    if(!m.on)await card.send(key,"turn_off",{transition:0})
   }
   if(state("map"+i).slice(9)!==map.slice(9))await svc("paint",{profile:i,pixels:map.slice(9)});
  }
  hint("Применяю параметры…");
  if(b.transitionStops)for(const [i,v] of b.transitionStops.entries())if(state("stopLast"+i)!==v)await card.send("stopLast"+i,"turn_"+v);
  if(b.transitionLeads)for(const [i,value] of b.transitionLeads.entries())if(Number(state("lead"+i))!==value)await card.send("lead"+i,"set_value",{value});
  if(b.relayVolumes)for(const [i,value] of b.relayVolumes.entries())if(Number(state("relayVol"+i))!==value)await card.send("relayVol"+i,"set_value",{value});
  if(b.relayPulses)for(const [i,v] of b.relayPulses.entries()){
   for(const [field,value] of [["Strength",v.strength],["Duration",v.duration]]){
    const key="relayPulse"+field+i;
    if(Number(state(key))!==value)await card.send(key,"set_value",{value})
   }
   const key="relayPulsePattern"+i;
   if(state(key)!==v.pattern)await card.send(key,"select_option",{option:v.pattern})
  }
  if(b.strengths)for(const [i,key] of strengthKeys.entries()){
   const value=b.strengths[i];
   if(Number(state(key))!==value)await card.send(key,"set_value",{value})
  }
  for(const k of knobs)if(Number(state(k))!==b.settings[k])await card.send(k,"set_value",{value:b.settings[k]});
  for(const k of picks)if(state(k)!==b.settings[k])await card.send(k,"select_option",{option:b.settings[k]});
  for(const k of toggles)if(state(k)!==b.settings[k])await card.send(k,"turn_"+b.settings[k]);
  if(state("daily")!==b.daily.join(","))await applyDaily(b.daily,b.nightMask);
  else await saveMask(b.nightMask);
  if(old.speech.volume!==b.speech.volume)await card.send("speech","volume_set",{volume_level:b.speech.volume});
  if(old.speech.mute!==b.speech.mute)await card.send("speech","volume_mute",{is_volume_muted:b.speech.mute});
  const book=[...new Set([...old.book,...b.book])];
  if(book.length!==old.book.length)await saveUser(bookKey,book);
  const merged=new Map(old.notices.map(n=>[n.id,n]));
  for(const n of b.notices){
   if(!merged.has(n.id))n.id=scriptPrefix+(Date.now()+merged.size);
   await saveScript(n);merged.set(n.id,n)
  }
  if(b.notices.length)await saveUser(scriptsKey,[...merged.values()]);
  await new Promise(r=>setTimeout(r,700));
  const verify=await collect();
  if(b.transitionStops&&b.transitionStops.some((v,i)=>v!==verify.transitionStops[i]))fail("Не совпала остановка переходов");
  if(b.transitionLeads&&b.transitionLeads.some((v,i)=>v!==verify.transitionLeads[i]))fail("Не совпало опережение переходов");
  if(b.relayVolumes&&b.relayVolumes.some((v,i)=>v!==verify.relayVolumes[i]))fail("Не совпала громкость переходов");
  if(b.relayPulses&&b.relayPulses.some((v,i)=>["pattern","strength","duration"].some(k=>v[k]!==verify.relayPulses[i][k])))fail("Не совпала вибрация переходов");
  if(b.strengths&&b.strengths.some((v,i)=>v!==verify.strengths[i]))fail("Не совпали уровни вибрации");
  if(b.nightMask!==undefined&&b.nightMask!==verify.nightMask)fail("Не совпал выбор светодиодов ночника");
  for(const key of ["settings","maps","daily","scenes","clips","speech"])if(JSON.stringify(b[key])!==JSON.stringify(verify[key]))fail("Не всё совпало после восстановления · "+key);
  hint("Настройки и записи панели восстановлены и сверены.")
 });
 return update
}

const pages=[
 ["leds","Подсветка","palette-outline","Цвет, яркость и отдельные точки","Выбери профиль, затем настрой весь контур или точки на схеме."],
 ["transitions","Переходы","lightbulb-auto-outline","Звук, вибрация и подсветка при переключении","Настрой включение и выключение отдельно. Проверка воспроизводит выбранные эффекты даже при выключенном отклике на касание."],
 ["gestures","Жесты","gesture-tap","Действия, звук и подсветка жестов","Сначала настрой действие, затем включи жест. Переключатели срабатывают сразу."],
 ["night","День и ночь","weather-night","Расписание, ночник и тихие часы","Изменения вступят в силу после сохранения. Время московское."],
 ["studio","Студия анимаций","creation","Шаблоны, цвета и свои пресеты","Посмотри результат здесь. На выключатель попадёт только сохранённая анимация."],
 ["notices","Уведомления","bell-outline","Сигналы для автоматизаций и таймер","Собери сигнал, сохрани в HA и выбери созданный сценарий в автоматизации."],
 ["voice","Речь и записи","microphone-outline","Озвучить текст или загрузить файл","Воспроизведение на панели слышно в комнате. Фрагменты можно слушать и на этом устройстве."],
 ["device","Устройство","cog-outline","Состояние и резервная копия","Данные выбранного выключателя, диагностика и перенос настроек."]
];
const jump=(key,label)=>`<button type="button" class="jump" data-go="${key}">${label} ${icon("arrow-right")}</button>`;
class TxCard extends HTMLElement{
 setConfig(c){this.cfg=c;if(this.shadowRoot)return;this.attachShadow({mode:'open'}); this.$=s=>this.shadowRoot.getElementById(s);this.sel=new Set();this.bank=0;
 this.shadowRoot.innerHTML=`<style>${css}
.tx16 label:not(.line){display:block;font-size:13px;font-weight:500;margin:13px 0;min-width:0}
.tx16 :is(input:not([type=checkbox]),select,audio){display:block;box-sizing:border-box;width:100%;max-width:100%;min-width:0;margin:6px 0}
.tx16 input:not([type=checkbox],[type=range]){min-height:42px;padding:8px 10px;border:1px solid #8885;border-radius:12px;background:var(--secondary-background-color);color:inherit;font:inherit}
.tx16 input[type=color]{height:46px;padding:3px;cursor:pointer}
.tx16 .pair,.txstats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:0 12px}
.tx16 .pair button,.tx16 .wide{padding:10px 6px;min-height:44px;margin:6px 0}
.tx16 .examples{display:flex;flex-wrap:wrap;gap:6px}.examples button{font-size:13px;padding:7px 10px}
.tx16 button:is(#saveNight,#saveNotice,#addSound,#makeCopy){background:var(--a);color:#14222c;font-weight:650}
.txstats>div{padding:12px 0;border-bottom:1px solid #8883}.txstats b{display:block;font-size:16px;margin-top:3px}
.tx16 .hint{overflow-wrap:anywhere;line-height:1.55}.tx16 summary{cursor:pointer}.tx16 [hidden]{display:none!important}

@container(max-width:370px){.tx16 .pair{grid-template-columns:minmax(0,1fr)}}header{gap:7px;flex-wrap:wrap}.unitHead{min-width:0;flex:1}
#unitPicker{display:block;width:100%;margin:4px 0 0;padding:7px 25px 7px 10px;overflow:hidden;text-overflow:ellipsis;font-size:17px;font-weight:650;cursor:pointer}
#editPanel,#scanPanels{padding:0;width:38px;height:40px;line-height:1;align-self:flex-end;background:transparent;color:var(--a);--mdc-icon-size:20px}
#panelAlias{padding:0 20px 15px}#panelAlias .row{margin-top:8px}#aliasText{min-width:0;flex:1;background:#1f2936;border:1px solid #ffffff20;border-radius:10px;padding:10px;color:inherit;font:inherit}
@container(max-width:550px){#unitPicker{font-size:15px}.unitHead{flex-basis:calc(100% - 100px)}header #relay{width:100%;margin-top:4px}#panelAlias .row{flex-wrap:wrap}}

:host{scroll-margin-top:68px;--dim:#b3c1cf;--shell:#101720;--edge:#ffffff15}
ha-card{overflow:clip;max-width:980px;background:var(--shell);border-radius:22px;box-shadow:none}
header{gap:6px;align-items:center;padding:18px 22px 14px}
.unitHead{flex:1;min-width:0}
#panelId{letter-spacing:1.35px;font-size:10px;line-height:1.6;margin-left:2px;color:var(--dim)}
#unitPicker{background-color:transparent;border-color:transparent;margin:0;padding:2px 6px 3px 0;font-size:20px;letter-spacing:-.3px;max-width:100%;width:auto;field-sizing:content}
#unitPicker option,.pageChoice option{background:#1b2634}
#editPanel,#scanPanels{width:40px;height:40px;align-self:center;background:#1a2532;color:#c3d2e1;border-radius:12px}
#editPanel:hover,#scanPanels:hover{background:#2c3b4e}
#home{padding:0 22px 22px}
#mainControl{display:flex;align-items:center;gap:14px;padding:17px 19px;background:linear-gradient(112deg,#253344,#1d2938);border:1px solid #ffffff0f;border-radius:18px}
#mainControl.lit{background:linear-gradient(112deg,#38352e,#282c32);border-color:#eaba6333}
#lampIcon,.tileIcon{width:40px;height:40px;flex-shrink:0;display:grid;place-items:center;border-radius:13px}
#lampIcon{background:#ffffff10;color:#cbd9e9;width:46px;height:46px}
#lampIcon ha-icon{--mdc-icon-size:26px}
.lit #lampIcon{background:#ffcf771c;color:#ffd691}
#mainControl b{font-size:17px}
#lampState{color:#c3cdd9;font-size:13px}
.lit #lampState{color:#ffdc9a}
header+#panelAlias{margin:0 0 8px}
#mainControl #relay{flex:none;margin:0 0 0 auto;display:flex;align-items:center;width:58px;height:34px;background:#53657a;padding:4px;border:none;border-radius:30px}
#relay span{height:26px;width:26px;border-radius:50%;background:white;box-shadow:0 1px 3px #0005}
#mainControl #relay[aria-checked=true]{background:var(--a)}
#relay[aria-checked=true] span{margin-left:auto;background:#14332d}
.homeTitle{margin:14px 0 9px}
.homeTitle h2{font-size:18px;letter-spacing:-.25px}
#connection{font-size:12px;color:var(--dim)}
#connection:before{content:"";display:inline-block;width:7px;height:7px;background:#ffb19b;border-radius:50%;margin-right:7px;vertical-align:1px}
#connection.online:before{background:var(--a)}
#home nav{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0}
#home [data-tab]{display:grid;grid-template-columns:1fr auto;align-content:start;align-items:center;padding:16px;background:#1a2330;text-align:left;border:1px solid #ffffff0d;white-space:normal;border-radius:16px;gap:12px;--tint:var(--a);min-width:0}
#home [data-tab]:is(:hover,:focus-visible){border-color:var(--tint);background:#222f3e}
#home [data-tab]:is([data-tab=night],[data-tab=transitions],[data-tab=voice]){--tint:#bcb0ff}
#home [data-tab]:is([data-tab=studio],[data-tab=leds]){--tint:#ffd08c}
#home [data-tab]:is([data-tab=notices],[data-tab=device]){--tint:#90caff}
#home .tileIcon{grid-area:1/1;background:color-mix(in srgb,var(--tint) 11%,transparent);color:var(--tint)}
.tileIcon ha-icon{--mdc-icon-size:22px}
#home [data-tab]>ha-icon{grid-area:1/2;color:#96a9be}
.tileText{grid-area:2/1/3/3;min-width:0}
.tileText b,.tileText small{display:block}
.tileText b{font-size:16px;line-height:1.25;font-weight:630;letter-spacing:-.15px}
.tileText small{margin-top:5px;font-weight:400;font-size:13px;line-height:1.36}
.tileText output{font-size:12px;color:#ffce86}
#pageBar,#endNav{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 22px;border-top:1px solid var(--edge)}
#pageBar{justify-content:flex-start;gap:15px}
#pageBar button,#endNav button,.jump{display:flex;align-items:center;gap:4px;padding:9px 10px 9px 6px;flex-shrink:0;font-size:13px;color:var(--a)}
.pageChoice{position:relative;max-width:100%;min-width:0}
.pageChoice select{display:block;width:100%;field-sizing:content;max-width:100%;border:0;background:transparent;appearance:none;padding:6px 28px 6px 0;font-size:19px;font-weight:650;letter-spacing:-.3px;text-overflow:ellipsis}
.pageChoice ha-icon{position:absolute;top:50%;right:0;transform:translateY(-50%);pointer-events:none;color:var(--dim)}
.pageIntro{padding:0 22px 2px;color:var(--dim);font-size:13px}
#endNav button,.jump{border:none;background:transparent;min-height:40px}
section{padding:15px 22px 20px}
#statusLine{display:flex;align-items:center;justify-content:space-between;position:sticky;bottom:10px;z-index:5;gap:8px;background:#213b3a;color:#c7fff2;box-shadow:0 4px 16px #0004;border-radius:14px;font-size:14px;padding:5px 8px 5px 16px;margin:0 14px 12px;overflow-wrap:anywhere}
#statusLine.error{background:#512e2c;color:#ffd9cc}
#statusLine #msg{color:inherit}
#dismiss{padding:6px;background:transparent;border:none}
#paintActions{display:flex;gap:10px;margin-top:12px}
#paintActions button{min-height:44px}
#paintActions button:disabled{opacity:.55}

#gestures .response{border-top:1px solid var(--edge);margin-top:12px}
#gestures .response summary{padding:14px 0 0;color:var(--a);gap:8px;font-size:14px}
#gestures .response summary ha-icon:last-child{margin-left:auto}
#gestures .gestureRow>summary .hint{margin-top:2px}
#gestures .gestureRow>summary b{font-size:15px}
#gestures .gestureBody .wide{margin-top:4px}
#gestures .gestureRow>summary>ha-icon,#gestures .response summary>ha-icon{flex-shrink:0}
#gestures .gestureBody .gap{margin:8px 0}
#gestures .gestureBody [id^=save],#saveScene,#speak{background:var(--a);color:#08241f}
#gestures .gestureBody button[id^=save]:disabled,#speak:disabled{opacity:.55}
#transitions .grid{margin-top:10px}
#transitions .tag,.gestureLight .tag,.saveMode{font-size:13px;color:var(--a)}
#night .grid{margin-top:0;gap:14px}
#night .grid{align-items:center}
#nightSelection,#nightMenu .pair{margin:10px 0}
#nightSelection .tools{justify-content:flex-start}
#transitions .directions{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.directions h3{margin:0;color:var(--a)}
.directions select{min-width:0;max-width:65%}
.directions [id^=tone]{max-width:100%}
.directionTabs{display:none}
@container(max-width:720px){
 .directionTabs{display:flex;gap:6px;margin-top:16px}
 .directionTabs button{flex:1;padding:12px 4px;font-size:13px}
 .directionTabs button[aria-pressed=true]{background:var(--a);color:#101820}
 #transitions .directions{grid-template-columns:minmax(0,1fr)}
 .directions [data-current=false],.directions h3{display:none}
}
#studio .fields select{max-width:100%;width:100%}
#studio #destination{min-width:0}
#studio #sceneStatus,#nightHint{color:var(--a)}
#studio #saveBox h3{margin-bottom:6px}
#studio #archive{margin:0 0 16px}
#studio #saveScene{min-height:46px}
#voice button:disabled{opacity:.55}
#voice #speechVol{margin:4px 0}
#voice #talk .row{align-items:stretch}
#voice #silence{max-width:100px}
#device .box{overflow-wrap:anywhere}
#device .grid{gap:14px}
#device .info a{display:block;margin:8px 0}
#device summary,#soundShelf summary,#archive summary{cursor:pointer}
#nightMenu #saveNight:disabled{opacity:.5}
#home .tileText small,.pageIntro,.hint{line-height:1.45}
.hint{font-size:13px}
@container(max-width:720px){
 #home nav{grid-template-columns:repeat(2,minmax(0,1fr))}
 #home nav [data-tab]{padding:13px;gap:10px}
 #home nav [data-tab]:last-child{grid-column:span 2;display:flex}
 #home nav [data-tab]:last-child>ha-icon{margin-left:auto}
 #home .tileText small{font-size:12px}
 .grid>*{min-width:0}
}
@container(max-width:550px){
 #home{padding:0 12px 12px}
 header{padding:12px 13px}
 #unitPicker{font-size:17px}
 #home nav{display:block;background:#1a2330;border-radius:16px}
 #home nav [data-tab]:nth-child(n){display:flex;width:100%;align-items:center;gap:12px;padding:12px;border-radius:0;border:none;border-bottom:1px solid #ffffff0e;background:transparent}
 #home nav [data-tab]:last-child{border-bottom:none}
 #home nav [data-tab]>ha-icon{margin-left:auto;flex-shrink:0}
 #home nav [data-tab]:hover{background:#ffffff05}
 #home .tileIcon{width:36px;height:36px}
 #home .tileText small{margin-top:2px;font-size:12px}
 #home .tileText b{font-size:15px}
 #mainControl{padding:13px 14px;gap:10px}
 #mainControl b{font-size:15px}
 #mainControl #lampIcon{width:38px;height:38px}
 .homeTitle{margin:7px 3px 5px}
 .homeTitle h2{font-size:16px}
 #pageBar,#endNav{padding:10px 12px;gap:10px}
 .pageIntro{padding:0 14px}
 .pageChoice select{font-size:16px;letter-spacing:-.3px}
 section{padding:14px 12px}
 #gestures .gestureRow>summary{gap:8px;padding:12px}
 #gestures .response summary{font-size:13px}
 #gestures .gestureBody{padding:10px 12px 14px}
 #voice #silence{max-width:72px}
 #nightSelection .tools{justify-content:center}
 #studio #library{font-size:13px}
 #homeButton{font-size:13px}
 .line select{max-width:65%}
 #nightMenu{padding:13px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
#overrideHint{color:#ffd49f}
.center>ha-icon{align-self:center}
#gestures .response summary{padding:12px 0;min-height:44px;color:#e3eef8;font-size:14px}
#gestures .response summary small{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right;font-size:12px}
#gestures .response>summary>ha-icon{color:var(--a)}
#gestures .response[open]{padding-bottom:10px}
#gestures .feedbackHeading{margin-top:16px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:600;padding:8px 0}
#gestures .feedbackHeading small{font-weight:400}
#gestures [id^=eventHelp] summary{font-size:13px;color:var(--a);padding:4px 0;min-height:32px}
#gestures [id^=eventHelp] code{overflow-wrap:anywhere;user-select:all;font-size:12px}
#gestures #localOnly{margin:12px 0 0}
#gestures #lastSwipe:empty{display:none}
#studio .shelf{margin-bottom:10px}
#studio #panelPresets{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px}
#studio #library,#studio #mixStyle{width:100%;max-width:100%;min-width:0}
#studio #moves [data-index="10"]{grid-column:1/-1}
#mixControls .mixRow{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:end;gap:10px;margin:12px 0}
#mixControls input[type=color]{display:block;width:100%;height:44px;margin-top:6px;cursor:pointer}
#mixControls #mixBar{height:7px;border-radius:6px;margin-bottom:12px}
#mixControls .mixActions{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
#mixControls .mixActions button{flex:1}
#slotStatus:empty{display:none}
@container(max-width:480px){
 #studio #panelPresets{grid-template-columns:1fr 1fr}
 #studio #library{grid-column:1/-1}
}
.related{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px}
#nightSides{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
#nightSides button{min-height:40px;padding:5px}
#nightMenu #nightSelection>.bar:last-child{display:none}
#nightCount{font-variant-numeric:tabular-nums}
#apply[disabled]{color:#aab8c7;background:#253142;opacity:1}
#gestures .response .line{flex-wrap:wrap}
#gestures .response .line button{flex:auto}
@container(max-width:370px){
 #paintActions,.palette{gap:5px}
 #paintActions button{font-size:13px;padding:8px}
 #studio #sceneName,#studio #destination,.tx16 input{font-size:14px}
 #pageBar #homeButton{padding-inline:6px}
 #pageBar .pageChoice select{font-size:15px}
 #mainControl{padding-inline:10px}
 #home .tileText small{font-size:12px}
}
</style><ha-card>
 <header><div class="unitHead"><div class="eyebrow" id="panelId"></div>
 <select id="unitPicker" aria-label="Выбрать выключатель"></select></div>
 <button id="editPanel" aria-label="Название выключателя" title="Название в карточке">${icon("pencil-outline")}</button>
 <button id="scanPanels" aria-label="Обновить список" title="Обновить список">${icon("refresh")}</button>
 </header>
 <div id="panelAlias" hidden><label for="aliasText">Название в моей карточке</label>
 <div class="row"><input id="aliasText" maxlength="42" placeholder="Например, спальня"><button id="aliasSave">Сохранить</button></div>
 <p class="hint">Оставь пустым для имени из Home Assistant.</p></div>
 <div id="home">
  <div id="mainControl">
   <div id="lampIcon">${icon("lightbulb-outline")}</div>
   <div><b>Основной свет</b><div id="lampState" aria-live="polite">Подключение…</div></div>
   <button id="relay" aria-label="Основной свет" role="switch" aria-checked="false" disabled><span></span></button>
  </div>
  <div class="line homeTitle"><h2>Настройки</h2><span id="connection" role="status">Подключение…</span></div>
  <nav aria-label="Настройки выключателя">${pages.map(([id,title,ico,help])=>`<button data-tab="${id}"><span class="tileIcon">${icon(ico)}</span><span class="tileText"><b>${title}</b><small id="info_${id}">${help}</small><output id="badge_${id}" hidden></output></span>${icon("chevron-right")}</button>`).join("")}</nav>
 </div>
 <div id="pageBar" hidden>
  <button class="outline" id="homeButton">${icon("chevron-left")} Меню</button>
  <label class="pageChoice"><select id="pageSelect" aria-label="Перейти в другой раздел">${pages.map(([id,title])=>`<option value="${id}">${title}</option>`).join("")}</select>${icon("chevron-down")}</label>
 </div>
 <p class="pageIntro" id="pageIntro" hidden></p>
 <fieldset id="controls"><section id="night" hidden><div class="box tx16" id="nightMenu">
<label class="line">Ночной режим по времени<input type="checkbox" id="nightOn"></label>
<div id="nightFields" hidden><div class="pair"><label>Начало<input type="time" id="nightStart"></label><label>Конец<input type="time" id="nightEnd"></label></div>
<label>Яркость подсветки ночью · <output id="dimOut"></output><input type="range" min="0" max="100" id="dim"></label>
<label>Максимальная громкость ночью · <output id="quietOut"></output><input type="range" min="0" max="100" id="quiet"></label>
<label class="line">Ночник при выключенном свете<input type="checkbox" id="overrideNight"></label>
<label id="nightPicker">Цвет ночника<input type="color" id="nightColor"></label>
<div id="nightSelection" hidden>
 <div class="bar"></div>
 <div class="grid">
  <div class="map" id="nightMap"><div class="center">${icon("weather-night")}<b id="nightCount"></b><small>Светодиоды ночника</small></div></div>
  <div><b>Где будет светить ночник</b>
   <p class="hint">Нажми «Снять все», затем выбери нужные точки или стороны.</p>
   <div class="tools" id="nightSides"></div>
   <p class="hint" id="nightStatus"></p>
  </div>
 </div>
 <div class="bar"></div>
</div></div>
<div class="bar"></div><h3>В любое время суток</h3><label class="line">Подсвечивать при касании<input type="checkbox" id="wake"></label>
<label>Яркость уведомлений · <output id="noticeLevelOut"></output><input type="range" min="0" max="100" id="noticeLevel"></label>
<button id="saveNight" disabled class="wide">Сохранить настройки</button>
<button id="nightReset" class="outline wide" hidden>Отменить правки</button><p class="hint" role="status" id="nightHint"></p></div></section>
 <section id="leds" hidden>
 <div class="group"><button id="off">Свет выключен</button><button id="on">Свет включён</button></div>
 <p class="hint" style="text-align:center">Точка отмечает текущий профиль. Выбор профиля не переключает свет.</p>
 <div class="grid"><div>
 <div class="map" id="map"><div class="center">${icon("gesture-tap")}<b id="target"></b><small id="live"></small><button id="base">К общему цвету</button></div></div>
 <div class="tools" id="parts"></div>
 <div class="hint" id="selected">Выбери точки на схеме или сторону</div>
 </div><div class="box">
 <div class="line"><strong id="scope"></strong><label class="row"><small id="enabledText"></small><input type="checkbox" aria-label="Подсветка" id="enabled"></label></div>
 <div class="line"><label for="color">Цвет</label><div class="row"><code id="hex"></code><input type="color" id="color"></div></div>
 <div class="palette" id="palette"></div>
 ${slider("level","Яркость",1)}
 <div class="hint" id="explain"></div><p class="hint" id="overrideHint" hidden></p>
 <div id="paintActions"><button class="outline" id="cancelPaint" hidden>Отменить</button><button class="primary grow" id="apply">Применить</button></div>
 <button id="inherit" class="outline wide compact">Вернуть общий цвет и яркость</button>
 <button id="undo" class="outline wide compact" hidden>Отменить последнюю правку точек</button>
 <div class="bar"></div><label class="line">Эффект профиля<select class="compact" id="effect"></select></label>
 <div class="hint" id="fxHint"></div>
 <div id="tempo">${slider("speed","Скорость эффекта",10,300,5)}</div>
 <p class="hint">Эффект и скорость меняются сразу.</p><button id="create" class="wide">Открыть студию анимаций</button>

 </div></div></section>
 <section id="studio" hidden>
<div class="line"><h3 style="margin:0">Мои анимации</h3><span id="draft"></span></div>
<div class="shelf row" id="panelPresets"><select id="library" aria-label="Сохранённые анимации" class="grow"></select><button id="openScene">Открыть</button><button id="removeSlot" class="outline">Удалить</button></div>
<div class="hint" role="status" id="slotStatus"></div>
<details id="archive" class="box">
<summary>Копии, импорт и экспорт</summary>
<p class="hint">В выключателе 16 мест. Библиотека хранится отдельно в твоём профиле HA. Чтобы изменить имя или сделать копию, открой анимацию, измени название и выбери, куда сохранить.</p>
<div class="row shelf"><select id="book" class="grow" aria-label="Библиотека HA"></select><button id="loadBook">Открыть</button></div>
<div class="bookTools"><button id="toBook">В библиотеку</button><button id="duplicate">Создать копию</button><button id="exportOne">Скачать JSON</button><button id="importOne">Из файла</button><button id="removeBook">Удалить из HA</button></div>
<input id="jsonFile" hidden type="file" accept=".json,application/json">
<div class="hint" role="status" id="bookMsg"></div></details>
<div class="grid studioGrid">
<div class="stage">
<div id="board" class="map"><div class="center"><small id="previewTag">Предпросмотр</small><b id="frameLabel"></b><small id="cycle"></small><button id="play">▶ Смотреть</button></div></div>
<div class="line toolsEdit"><button class="outline" id="undoFrame">↶ Отменить</button><button id="advanced">По кадрам</button></div>
<div id="fine" hidden><div id="frameColors" hidden>
<div id="areas" class="tools"></div>
<div class="line"><label for="brush" id="chosen"></label><input id="brush" type="color" value="#42dacc"><button id="paint">Залить</button><button id="dark">Погасить</button></div>
<div id="swatches" class="palette"></div>
<div class="hint">Выдели точки на схеме и выбери цвет. Чёрный гасит точку. Просмотр идёт только здесь, в темпе самой анимации.</div></div><div class="line"><b>Кадры</b><output id="count"></output></div><div id="timeline"></div>
<div class="row edits"><button id="copyFrame">+ Копия</button><button id="removeFrame">Удалить</button></div>
<div class="row edits"><button id="shiftL">↶ Сдвиг</button><button id="shiftR">Сдвиг ↷</button></div>
${slider("durationFrame","До следующего кадра",100,10000,50)}
<label class="line">Переход<select id="curve"><option>Плавный</option><option>Линейный</option><option>Скачок</option></select></label>
<button id="blank" class="outline wide">Начать с чистого кадра</button></div>
</div>
<div class="panelTools"><div id="mini" aria-hidden="true"></div>
<div id="motions"><h3>Шаблон движения</h3><div id="moves"></div><div hidden><select id="template"><option value="">Выбери шаблон</option><option>Полярное сияние</option><option>Комета</option><option>Закат</option><option>Морской прилив</option><option>Чистый кадр</option><option>Озеро</option><option>Метеор</option><option>Дыхание</option><option>Радуга</option><option>Две волны</option><option>Два цвета</option></select></div></div>
<div class="box toolsBox">
<div id="mixControls" hidden>
<label>Как меняется цвет<select id="mixStyle">
<option value="flight">Метеор за один оборот</option>
<option value="point">Метеор на каждой точке</option>
<option value="ring">Весь контур</option></select></label>
<div class="mixRow"><label>Начало<input type="color" id="mixFrom" value="#ff922e"></label>
<button id="mixSwap" class="outline" aria-label="Поменять цвета местами">⇄</button>
<label>Конец<input type="color" id="mixTo" value="#ffd679"></label></div>
<div id="mixBar"></div>
<div class="hint">Взять цвета подсветки</div>
<div class="mixActions"><button id="mixOn" class="outline compact">Для включения</button><button id="mixOff" class="outline compact">Для выключения</button></div>
<div id="mixNote" class="hint"></div></div>
<div id="standardColors"><div class="line"><strong>Цвета анимации</strong><button id="revertColors" class="outline compact">Сбросить</button></div>
<div id="allColors">
<div class="line" style="margin-top:10px"><label for="toneMode">Режим</label><select id="toneMode"><option>Один цвет</option><option>Градиент</option><option>Все оттенки</option></select></div>
<div id="colorTools">
<div class="line"><label class="row"><input type="color" id="headColor" value="#42dacc"><span id="headText">Цвет</span></label>
<label id="tailPair" class="row" hidden>Тусклые<input type="color" id="tailColor" value="#5637ff"></label>
<button id="colorize">Перекрасить</button></div>
<div class="palette" id="quickColors"></div>
</div>
<div id="hueTools" hidden>${slider("hue","Сдвиг оттенка", -180,180,1)}</div>
<div class="hint" id="paletteHelp"></div></div>

</div>

<div class="bar"></div>
${slider("rate","Скорость",25,300,5)}
<div class="line"><span>Направление</span><button id="reverse">Вперёд →</button></div>
</div>
</div></div>
<div class="box gap" id="saveBox"><h3>Сохранить на выключателе</h3>
<div class="fields"><label>Название<input id="sceneName" placeholder="Название" maxlength="30"></label>
<label>Куда сохранить<select id="slot"></select></label>
<label>Где использовать<select id="destination"><option value="">Только сохранить</option><optgroup label="Постоянная подсветка"><option value="fx1">Пока свет включён</option><option value="fx0">Пока свет выключен</option></optgroup><optgroup label="Короткий переход"><option value="transition1">В момент включения</option><option value="transition0">В момент выключения</option></optgroup><optgroup label="Жесты">${gestures.map(dir=>`<option value="transition${gestureSlots[dir]}" disabled>${directionName[dir]}</option>`).join("")}</optgroup></select></label></div>
<p id="destHint" class="hint"></p>
<button id="saveScene" class="wide">Сохранить</button><div class="hint" id="sceneStatus" role="status"></div>
</div>
<details class="box" id="assigned"><summary>Текущие анимации подсветки</summary><label class="line">Свет выключен<select id="assign0"></select></label><label class="line">Свет включён<select id="assign1"></select></label>
<p class="hint">Изменения применяются сразу. Яркость и скорость каждого профиля можно менять в «Подсветке».</p></details>
</section>
<section id="transitions" hidden>
<div class="saveMode">${icon("check-circle-outline")} Изменения сохраняются сразу</div>
<div class="box">
${toggle("audio","Звук при касании")}${toggle("remote","Звук при управлении из HA")}${toggle("motor","Вибрация при касании")}
<p id="relayPulseTip" class="hint"></p>
<details class="gap"><summary>Общая громкость и вибрация</summary>
<p class="hint">Эти значения действуют для переходов без своих настроек. Ночью действует ограничение из раздела «День и ночь».</p>
${slider("volume","Общая громкость")}${strengthControl("relay")}${slider("duration","Длительность",10,120,5)}
<button class="wide outline" id="buzz">Проверить общую вибрацию</button></details></div>
<p class="hint" id="emptyScenes" hidden>Чтобы добавить свои анимации, открой студию ниже и сохрани шаблон на выключателе.</p>
<div class="directionTabs">${[1,0].map(i=>`<button class="outline" aria-pressed="${!!i}" id="dir${i}">${i?"При включении":"При выключении"}</button>`).join("")}</div>
<div class="grid directions">${[1,0].map(i=>`<div class="box" id="direction${i}" data-current="${!!i}">
<h3>${i?"При включении":"При выключении"}</h3>
<div id="previewGroup${i}" hidden>
<button type="button" class="wide gap" id="previewAll${i}" aria-label="Проверить весь переход · ${i?"Включение":"Выключение"}">Проверить весь переход</button>
<small>Звук, вибрация и подсветка без переключения света.</small>
<div class="bar"></div></div>
<label for="tone${i}" class="line">Звук</label>
 <select class="wide" style="width:100%;min-width:0" id="tone${i}" aria-label="Сигнал · ${i?"При включении":"При выключении"}"></select>
 <div id="relayVolBox${i}" hidden>
 ${slider("relayVol"+i,"Громкость")}
 <div class="line"><small id="volSource${i}"></small><button class="outline compact" id="volReset${i}">Вернуть общую</button></div>
 </div>
 <button class="wide outline" id="listen${i}">Послушать на панели</button>
 <div class="hint" id="saved${i}"></div>
 <details><summary>Свой файл</summary>
 <p class="hint">WAV, MP3 или другой формат браузера до 8 МБ. Сохранятся первые 1,5 с. После загрузки сигнал станет активным.</p>
 <input type="file" id="file${i}" accept="audio/*,.wav,.mp3" style="width:100%;margin:16px 0">
 <button class="wide" id="upload${i}">Загрузить в выключатель</button>

 <button class="wide outline compact" id="reset${i}">Удалить свой файл</button></details>
 <div class="hint" role="status" id="progress${i}"></div>
<div id="relayPulseBox${i}" hidden><div class="bar"></div>
<label class="line">Вибрация<select id="relayPulsePattern${i}" aria-label="Вибрация · ${i?"При включении":"При выключении"}"></select></label>
<div id="relayPulseControls${i}">${slider("relayPulseStrength"+i,"Сила вибрации")}
<div id="relayPulseLength${i}">${slider("relayPulseDuration"+i,"Длительность импульса",10,120,5)}</div></div>
<p id="relayPulseHint${i}" class="hint"></p>
<button type="button" class="outline wide" id="relayPulseTest${i}">Проверить только вибрацию</button></div>
<div class="bar"></div>${transitionFields(i,"Подсветка")}</div>`).join("")}</div>
<p class="hint gap">Чем больше опережение, тем раньше проявится основная подсветка. При 0 мс возврат начнётся после анимации.</p>
<button id="goStudio" class="outline wide">Открыть студию анимаций</button>

</section>
${gestureFields()}
 <section id="voice" hidden><div class="box" id="talk">
 <div class="line"><h3 style="margin:0">Произнести текст</h3><output id="speaking"></output></div>
 <p class="hint">Русская речь · Google Translate. Текст отправляется в сервис озвучки только по кнопке. Не вводи конфиденциальные данные.</p>
 <textarea id="phrase" rows="2" maxlength="240" aria-label="Текст объявления" placeholder="Например, стирка завершена" style="resize:vertical;width:100%;margin-top:12px;padding:12px;font:inherit;color:inherit;border:1px solid #ffffff26;background:#101721;border-radius:12px"></textarea>
 ${toggle("mutePlayer","Без звука")}
 ${slider("speechVol","Общая громкость плеера")}
 <div class="row"><button id="speak" class="wide">Произнести на панели</button><button id="silence" class="wide outline">Стоп</button></div><div class="hint" id="ttsHint" role="status"></div>
 <details class="gap"><summary>Пример для автоматизации</summary><pre id="sampleTTS" style="white-space:pre-wrap;overflow-wrap:anywhere;user-select:text"></pre></details>
 </div>
 <details class="box gap tx16" id="soundShelf"><summary>Загрузить файл и открыть библиотеку HA</summary>
<p class="hint">Здесь хранятся записи для уведомлений. Для обычных касаний выбери фрагмент до 1,5 секунды.</p>
<label>Мои записи<select id="sounds"></select></label>
<div class="pair"><button id="openSound">Открыть запись</button><button id="deleteSound">Удалить из HA</button></div>
<label>Или выбери файл с устройства<input type="file" id="sourceAudio" accept="audio/*,.wav,.mp3"></label>
<div id="trim" hidden><label>Название<input id="audioTitle" maxlength="60"></label>
<audio controls id="localPlayer" preload="metadata"></audio>
<div class="pair"><label>Начало, с<input id="cutFrom" type="number" min="0" step="0.01"></label><label>Конец, с<input id="cutTo" type="number" min="0" step="0.01"></label></div>
<button class="wide" id="playCut">Послушать фрагмент здесь</button><button class="wide" id="addSound">Сохранить фрагмент в HA</button>
<div class="pair"><button id="cut0">На выключение</button><button id="cut1">На включение</button></div></div>
<p class="hint" id="soundHint" role="status"></p></details></section>
 <section id="notices" hidden>
 <details id="legacyPower" class="box gap" hidden><summary>Вибрация старых уведомлений</summary>${strengthControl("notice")}</details>
 <div class="group" id="noticeTabs"><button id="noticeView" class="active">Уведомление</button><button id="timerView">Таймер</button></div>
<div class="box tx16 gap" id="noticeForm"><h3>Сигнал для автоматизации</h3>
<div class="row"><select id="savedNotice" aria-label="Мои уведомления" class="grow"><option value="">Новое уведомление</option></select><button id="delNotice" hidden>Удалить</button></div>
<p class="hint">Примеры заполняют форму без запуска сигнала.</p>
<div class="examples"><button data-eg="0">Звонок</button><button data-eg="1">Протечка</button><button data-eg="2">Стирка</button><button data-eg="3">Нет сети</button><button data-eg="4">Рассвет</button></div>
<label>Название<input id="noticeName" maxlength="50" value="Звонок в дверь"></label>
<div class="pair"><label>Подсветка<select id="kind"><option>Без подсветки</option><option>Ровный свет</option><option>Дыхание</option><option>Мигание</option><option>Обратный отсчёт</option><option>Рассвет</option><option>Анимация</option></select></label>
<label id="colorLine">Цвет<input id="noticeColor" type="color" value="#32bcff"></label>
<label id="sceneLine" hidden>Анимация<select id="noticeScene"></select></label></div>
<div class="pair" id="noticeTime"><label>Длительность<input type="number" min="1" max="86400" id="seconds" value="5"></label><label>Единицы<select id="units"><option value="1">секунды</option><option value="60">минуты</option></select></label></div>
<label>Звук<select id="chime"><option value="0">Без звука</option><option value="speech">Произнести текст</option><option value="file">Из библиотеки HA</option></select></label>
<label hidden id="speechLine">Что произнести<input id="words" maxlength="240" placeholder="Стирка завершена"></label>
<label hidden id="fileLine">Запись<select id="track"></select></label>
<div id="noticeSoundLevel"><div id="noticeGain">${slider("noticeVol","Громкость сценария")}<p class="hint" id="oldVolume" hidden>Сейчас используется общая громкость. Сохрани сценарий, чтобы назначить ему отдельную.</p></div><div class="hint" id="noticeMute"></div></div><label class="line">Вибрация<input type="checkbox" id="noticeBuzz"></label>
<div id="noticePower" hidden>
<label>Рисунок вибрации<select id="noticePattern">${noticePatterns.map((name,i)=>`<option value="${i+1}">${name}</option>`).join("")}</select></label>
${slider("noticeStrength","Сила вибрации")}
<p id="noticeMotorHint" class="hint"></p>
<p id="noticeLegacyHint" class="hint" hidden>Сейчас действует общая сила. После сохранения у этого сценария будет своя настройка.</p>
<button type="button" class="outline wide" id="tryNoticeMotor">Проверить только вибрацию</button></div>
<p class="hint" id="noticeLegacy" hidden>Для выбора рисунка и силы обнови прошивку с поддержкой ШИМ.</p>
<div class="pair"><button id="tryNotice">Проверить на панели</button><button id="stopNotice">Остановить</button></div>
<button id="saveNotice" class="wide">Сохранить сценарий в HA</button><p class="hint" id="noticeHint" role="status">После сохранения выбери этот сценарий в действиях автоматизации HA.</p></div>
<div class="box gap tx16" id="timerForm" hidden><h3>Таймер на контуре</h3><p class="hint">Контур гаснет по кругу. По окончании вернётся обычная подсветка.</p>
<div class="pair"><label>Минуты<input type="number" id="timerMin" min="1" max="1440" value="5"></label><label>Цвет<input id="timerColor" type="color" value="#28c6ef"></label></div>
<div class="pair"><button id="startTimer">Запустить</button><button id="cancelTimer">Отменить</button></div><div class="hint" id="timerHint"></div></div></section><section id="device" hidden><details open class="box tx16"><summary>Состояние выключателя</summary><div class="hint">TX Ultimate Card · v${cardVersion}</div><div id="health" class="txstats"></div></details>
<details class="box gap tx16"><summary>Резервная копия</summary>
<p class="hint">В копию входят профили, анимации, звуки реле, записи из HA, расписание и уведомления. Сила вибрации сохраняется. Остальные настройки жестов, их звуки и автоматизации в копию не входят. Файл может содержать личные записи.</p>
<button class="wide" id="makeCopy">Скачать копию</button>
<input hidden id="copyFile" type="file" accept=".json,application/json"><button class="wide outline" id="loadCopy">Восстановить из файла</button>
<div id="copyHint" class="hint" role="status"></div></details><div class="grid"><div class="box"><h3>Диагностика касаний</h3><div class="stats" id="counters"></div><button id="zero" class="wide">Начать отсчёт</button><p class="hint">Сброс только для этой карточки. Серия без новых сообщений означает, что прошивка не получила распознанных кадров панели.</p></div>
 <div class="box info"><h3>Память ESP32</h3><div id="heapReport" class="hint"></div><div class="bar"></div><a id="openDevice">Открыть устройство в HA ↗</a></div></div></section>
 </fieldset>
 <div id="endNav" hidden><button data-go="home">${icon("arrow-left")} Все настройки</button><button id="toTop">Наверх ${icon("arrow-up")}</button></div>
 <footer id="statusLine" hidden><span id="msg" role="status" aria-live="polite"></span><button aria-label="Скрыть сообщение" id="dismiss">${icon("close")}</button></footer></ha-card>`;
 const $=this.$;
 $("openDevice").href="/config/devices/device/"+encodeURIComponent(c.unit.id);
 setupSwipes(this);
 this.page="home";
 $("homeButton").onclick=()=>this.navigate("home");
 $("pageSelect").onchange=()=>this.navigate($("pageSelect").value);
 $("toTop").onclick=()=>this.scrollIntoView({block:"start"});
 $("dismiss").onclick=()=>$("statusLine").hidden=true;
 for(const el of this.shadowRoot.querySelectorAll("[data-tab],[data-go]")){
   el.onclick=()=>this.navigate(el.dataset.tab||el.dataset.go)
 }
 const add=(parent,txt,fn)=>{const b=document.createElement("button");b.textContent=txt;b.onclick=fn;$(parent).append(b);return b};
 this.dots=all.map(i=>{let s=sides.findIndex(a=>a.includes(i)),k=sides[s].indexOf(i)+2;
 const b=add("map","",()=>{const set=new Set(this.sel);set.has(i)?set.delete(i):set.add(i);this.choose(set)});
 b.className="led";b.style.gridArea=[1,k,9,k][s]+" / "+[k,9,k,1][s];b.title="Точка "+i+" · "+names[s];b.setAttribute("aria-label",b.title);b.innerHTML="<span>"+String(i).padStart(2,"0")+"</span>";return b});
 this.parts=[all,...sides].map((a,i)=>add("parts",["Все 28",...names][i],()=>this.choose(new Set(a))));
 this.colors=["#ff5868","#ff922e","#ffd679","#fffdfa","#2ae3ac","#268cff","#965aff","#fc55c5"].map(c=>{let b=add("palette","",()=>{$("color").value=c;this.change("rgb")});b.className="swatch";b.title=c;b.setAttribute("aria-label","Цвет "+c);b.style.setProperty("--c",c);return b});
 this.refreshStudio=studio(this,add);this.refreshExtras=extras(this);$("create").onclick=$("goStudio").onclick;
 this.voice=this.cfg.voice||"tts.google_translate_ru_com";
 $("sampleTTS").textContent=["action: tts.speak","target:","  entity_id: "+this.voice,"data:","  media_player_entity_id: "+this.id("speech"),'  message: "Стирка завершена"'].join("\n");
 $("mutePlayer").onchange=()=>{
   const is_volume_muted=$("mutePlayer").checked;
   this.run(()=>this.send("speech","volume_mute",{is_volume_muted}))
 };
 $("speechVol").oninput=()=>$("speechVolVal").textContent=$("speechVol").value+"%";
 $("speechVol").onchange=()=>{const volume_level=Number($("speechVol").value)/100;this.run(()=>this.send("speech","volume_set",{volume_level}))};
 $("phrase").oninput=()=>this.draw();
 $("speak").onclick=()=>this.run(()=>this.h.callService("tts","speak",{entity_id:this.voice,media_player_entity_id:this.id("speech"),message:$("phrase").value.trim()}));
 $("silence").onclick=()=>this.run(()=>this.send("speech","media_stop"));

 $("base").onclick=()=>this.choose(new Set());
 for(const [i,id] of ["off","on"].entries())$(id).onclick=()=>this.choose(new Set(),i);
 $("color").oninput=()=>this.change("rgb");$("level").oninput=()=>this.change("v");$("enabled").onchange=()=>this.change("on");
 $("apply").onclick=()=>this.run(()=>this.apply());
 $("cancelPaint").onclick=()=>{this.changes={};this.draw()};
 $("inherit").onclick=()=>{
  if(confirm("Сбросить цвет и яркость выбранных точек до общих настроек профиля?"))this.run(()=>this.patch(()=>null))
 };
 $("undo").onclick=()=>this.run(()=>this.patch(i=>this.undo.before[i+1],true));
 $("speed").oninput=()=>$("speedVal").textContent=$("speed").value+"%";
 $("speed").onchange=()=>{const k="speed"+this.bank,value=Number($("speed").value);this.run(async()=>{await this.send(k,"set_value",{value});await this.wait(()=>Number(this.state(k))===value)})};
 for(const i of [0,1]){
   $("tone"+i).onchange=()=>{
     const option=$("tone"+i).value;
     $("progress"+i).textContent="";
     this.run(()=>this.chooseTone(i,option))
   };
   $("listen"+i).onclick=()=>this.run(()=>this.send("preview"+i,"press"));
   $("file"+i).onchange=()=>{$("progress"+i).textContent="";this.draw()};
   $("upload"+i).onclick=()=>{
     const file=$("file"+i).files[0];
     if(file&&(!Number(this.state("clips").split(",")[i])||confirm("Заменить твой сохранённый файл новым?")))this.run(()=>this.upload(i,file))
   };
   $("reset"+i).onclick=()=>{if(confirm("Удалить твой файл из памяти выключателя?"))this.run(()=>this.upload(i,null))};
 }
 $("effect").onchange=()=>{const option=$("effect").value;this.run(()=>this.send("fx"+this.bank,"select_option",{option}))};
 $("relay").onclick=()=>this.run(()=>this.send("relay","toggle"));
 for(const k of ["audio","motor","remote"])$(k).onchange=()=>{const action=$(k).checked?"turn_on":"turn_off";this.run(()=>this.send(k,action))};
 for(const k of ["volume","duration"]){$(k).oninput=()=>$(k+"Val").textContent=$(k).value+(k==="volume"?"%":" мс");$(k).onchange=()=>{const value=Number($(k).value);this.run(()=>this.send(k,"set_value",{value}))}}
 for(const key of strengthKeys){
  const input=$(key);
  input.oninput=()=>$(key+"Val").textContent=input.value+"%";
  input.onchange=()=>{
   const value=Number(input.value);
   this.run(async()=>{
    await this.send(key,"set_value",{value});
    await this.wait(()=>Number(this.state(key))===value)
   })
  }
 }
 for(const i of [0,1]){
  $("dir"+i).onclick=()=>{
   for(const j of [0,1]){
    $("dir"+j).setAttribute("aria-pressed",String(i===j));
    $("direction"+j).dataset.current=String(i===j)
   }
  };
  const vol="relayVol"+i;
  const setVolume=value=>this.run(async()=>{await this.send(vol,"set_value",{value});await this.wait(()=>Number(this.state(vol))===value)});
  $(vol).oninput=()=>$(vol+"Val").textContent=$(vol).value+"%";
  $(vol).onchange=()=>{const value=Number($(vol).value);$(vol).blur();setVolume(value)};
  $("volReset"+i).onclick=()=>setVolume(-1);
  const key="relayPulsePattern"+i;
  $(key).onchange=()=>{
   const option=$(key).value;
   this.run(async()=>{await this.send(key,"select_option",{option});await this.wait(()=>this.state(key)===option)})
  };
  for(const field of ["Strength","Duration"]){
   const k="relayPulse"+field+i;
   $(k).oninput=()=>$(k+"Val").textContent=$(k).value+(field==="Strength"?"%":" мс");
   $(k).onchange=()=>{
    const value=Number($(k).value);
    this.run(async()=>{await this.send(k,"set_value",{value});await this.wait(()=>Number(this.state(k))===value)})
   }
  }
  $("previewAll"+i).onclick=()=>this.run(()=>this.h.callService("esphome",this.cfg.unit.base+"preview_transition",{lit:!!i}));
  $("relayPulseTest"+i).onclick=()=>this.run(()=>this.h.callService("esphome",this.cfg.unit.base+"preview_relay_pulse",{lit:!!i}))
 }
 $("buzz").onclick=()=>this.run(()=>this.send("buzz","press"));
 $("zero").onclick=()=>{this.start=this.stats;this.draw()};
 }
 navigate(key,scroll=true){
  const $=this.$,home=key==="home";
  if(this.page==="studio"&&key!=="studio")this.stopPreview();
  if(this.page==="voice"&&key!=="voice")$("localPlayer").pause();
  const previous=this.page;
  this.page=key;
  $("home").hidden=!home;
  $("pageBar").hidden=$("pageIntro").hidden=$("endNav").hidden=home;
  $("panelAlias").hidden=true;
  $("statusLine").hidden=true;
  for(const [id,,,,intro] of pages){
   $(id).hidden=key!==id;
   if(key===id){$("pageIntro").textContent=intro;$("pageSelect").value=id}
  }
  if(key==="gestures"&&this.ready)this.drawSwipes(true);
  if(key==="notices"&&this.ready)this.openNotices();
  if(key==="studio"&&this.ready)this.preview();
  if(home)this.updateMenu();
  if(!this.ready)this.say("Панель недоступна. Настройки временно отключены.",true);
  if(scroll){
   const focus=home?this.shadowRoot.querySelector('[data-tab="'+previous+'"]'):$("homeButton");
   focus?.focus({preventScroll:true});
   if(this.getBoundingClientRect().top<60)this.scrollIntoView({block:"start"})
  }
 }
 updateMenu(){
  const $=this.$;
  const badge=(id,text)=>{const el=$("badge_"+id);el.textContent=text;el.hidden=!text};
  badge("leds",Object.keys(this.changes||{}).length?"Не применено":"");
  badge("night",this.nightDirty?"Не сохранено":"");
  badge("notices",this.noticeDirty?"Черновик":"");
  if(this.ready){
   const active=this.maps[Number(this.state("relay")==="on")][0];
   $("info_leds").textContent="Цвет, точки и яркость · "+(active.on?Math.round(active.v/2.55)+"%":"выкл");

   const count=gestures.filter(dir=>this.state(dir)==="on").length;
   $("info_gestures").textContent=this.id("tap")?(count?"Действия и отклик · "+count+" из 5":"Все касания управляют реле"):"Действия и отклик";
   $("info_studio").textContent="Шаблоны и пресеты · "+Math.max(0,$("library").options.length-1)+" из 16"
  }
  badge("studio",$("draft").dataset.dirty==="true"?"Черновик":"");
 }
 getCardSize(){return 10}
 getGridOptions(){return {columns:12,rows:"auto"}}

 id(k){return this.cfg.unit.entities[k]}
 pausePanel(){this.stopPreview();this.$("localPlayer").pause();this.$("panelAlias").hidden=true}

 state(k){return this.h.states[this.id(k)]?.state}
 set hass(h){this.h=h;if(!this.$)return;
 const speech=h.states[this.id("speech")]?.attributes;
 const key=[...Object.keys(ids).map(k=>this.state(k)),speech?.volume_level,speech?.is_volume_muted,h.states[this.voice]?.state].join("|"); if(key===this.last)return;this.last=key;
 this.maps=[decode(this.state("map0")),decode(this.state("map1"))];
 this.ready=this.maps.every(a=>a&&a[0])&&["on","off"].includes(this.state("relay"));
 if(this.ready&&!this.init){this.bank=Number(this.state("relay")==="on");this.init=true}
 this.stats=(this.state("stats")||"").split(",").map(Number);
 this.draw()}
 say(s,err=false){
  const el=this.$("statusLine");
  clearTimeout(this.hideStatus);
  el.hidden=false;this.$("msg").textContent=s;el.classList.toggle("error",err);
  if(!err&&!this.busy)this.hideStatus=setTimeout(()=>el.hidden=true,2300)
 }
 choose(set,b=this.bank){
  if(this.busy)return;
  if(Object.keys(this.changes||{}).length&&!confirm("Правки ещё не применены. Сбросить их и сменить выбор?"))return;
  this.sel=set;this.bank=b;this.changes={};this.draw()
 }
 get map(){return this.maps[this.bank]}
 get profile(){return this.bank?"on":"off"}
 item(i){return this.map[i+1]||{...this.map[0],v:255,on:true}}
 change(k){const $=this.$;
 this.changes[k]=k==="on"?$("enabled").checked:k==="v"?Math.round(255/100*Number($("level").value)):$("color").value.slice(1).match(/../g).map(x=>parseInt(x,16));
 if(k==="rgb"){const a=this.changes.rgb;const peak=Math.max(...a);if(peak)this.changes.rgb=a.map(v=>Math.round(v*255/peak));else{delete this.changes.rgb;this.changes.on=false;this.draw();return}} if(k!=="on"&&(k==="rgb"||this.sel.size<2))this.changes.on=true;
 this.draw()}
 draw(){
 const $=this.$,lit=this.state("relay")==="on";
 $("controls").disabled=this.busy||!this.ready;$("relay").disabled=$("controls").disabled;
 $("lampState").textContent=this.ready?(lit?"Включён":"Выключен"):"Нет связи";
 $("relay").setAttribute("aria-checked",String(this.ready&&lit));
 $("mainControl").classList.toggle("lit",this.ready&&lit);
 $("connection").textContent=this.ready?"На связи":"Нет связи";
 $("connection").classList.toggle("online",this.ready);
 const stats=this.stats?.length===4;
 $("zero").disabled=!stats;
 $("counters").innerHTML=stats?["Кадры панели","Нажатия","Переключения","Отфильтровано"].map((s,i)=>'<div><small>'+s+'</small><b>'+(this.stats[i]-(this.start?.[i]<=this.stats[i]?this.start[i]:0))+'</b></div>').join(""):"Ожидаю данные";
 if(!this.ready){this.wasReady=false;this.say("Нет связи с панелью. Проверь подключение ESPHome.",true);return}
 if(!this.wasReady)this.$("statusLine").hidden=true;
 this.wasReady=true;
 this.changes??={};
 const sel=this.sel, n=sel.size, m=this.map;
 const edited=Object.keys(this.changes).length>0;
 const master=n?m[0]:{...m[0],...this.changes};
 const vals=all.map(i=>({...this.item(i),...(sel.has(i)?this.changes:{})}));
 const val=n?vals[[...sel][0]]:master;
 const title=!n?"Весь контур":n===1?"Точка "+String([...sel][0]).padStart(2,"0"):"Выбрано "+n;
 $("scope").textContent=title;$("target").textContent=title;$("live").textContent=(this.bank===Number(lit)?"Активный":"Предпросмотр")+(master.on?" · "+Math.round(master.v/2.55)+"%":" · Выкл");
 $("base").hidden=!n;
 for(const k of ["off","on"]){$(k).classList.toggle("active",k===this.profile);$(k).classList.toggle("live",k===(lit?"on":"off"))}
 this.dots.forEach((b,i)=>{
 let p=vals[i];if(!m[i+1]&&!n)p={...master,v:255};
 const gain=master.on&&p.on?master.v*p.v/65025:0;
 const rgb=gain?p.rgb.map(x=>Math.round(x*(.32+.68*Math.sqrt(gain)))):[18,25,34];
 b.style.setProperty("--led",hex(rgb));b.style.setProperty("--glow",gain?hex(rgb):"transparent");b.style.setProperty("--ink",rgb[0]*.3+rgb[1]*.6+rgb[2]*.1>143?"#07131d":"#fff");
 b.classList.toggle("active",sel.has(i));b.setAttribute("aria-pressed",sel.has(i))});
 this.parts.forEach((b,i)=>{let a=[all,...sides][i];b.classList.toggle("active",a.length===n&&a.every(k=>sel.has(k)))});
 $("selected").textContent=n?("Выбрано "+n+" из 28 · нажми ещё раз, чтобы снять"):"Для точной настройки нажимай на точки или выбери сторону.";
 $("color").value=hex(val.rgb);$("hex").textContent=hex(val.rgb).toUpperCase();
 this.colors.forEach(b=>b.classList.toggle("active",b.title===hex(val.rgb)));
 $("level").value=Math.max(1,Math.round(val.v/2.55));$("levelVal").textContent=$("level").value+"%";
 $("enabled").checked=val.on;$("enabledText").textContent=val.on?"Вкл":"Выкл";
 const count=m.slice(1).filter(Boolean).length;
 $("explain").textContent=n?(new Set([...sel].map(i=>pack(vals[i]))).size>1?"Разные значения. Меняются только выбранные параметры.":"Яркость точек зависит от общей яркости профиля."):(count?"Общий цвет не меняет отдельные точки ("+count+" из 28). Для их перекраски нажми «Все 28».":"Цвет и яркость всего контура");
 $("inherit").hidden=edited||![...sel].some(i=>m[i+1]);
 $("undo").hidden=edited||this.undo?.bank!==this.bank;
 $("cancelPaint").hidden=!edited;
 $("apply").disabled=!edited;
 $("apply").textContent=edited?(n?"Применить к точкам":"Применить к профилю"):"Применить";
 if(n&&!master.on)$("explain").textContent+=" Подсветка профиля выключена.";
 for(const k of ["on","off"])$(k).setAttribute("aria-pressed",k===this.profile);
 const speed=this.state("speed"+this.bank);
 if(this.shadowRoot.activeElement!==$("speed")){$("speed").value=speed;$("speed").oninput()}
 const heap=this.state("heap")?.split(",").map(n=>Math.round(Number(n)/1024));
 $("heapReport").textContent=heap?.length===3?"Свободно "+heap[0]+" КиБ · минимум "+heap[1]+" КиБ · крупнейший блок "+heap[2]+" КиБ":"Ожидаю данные";
 const player=this.h.states[this.id("speech")],missing=!player||player.state==="unavailable";
 const talking=["playing","buffering","announcing"].includes(player?.state);
 const muted=player?.attributes.is_volume_muted;
 $("mutePlayer").checked=!!muted;$("mutePlayer").disabled=missing;
 $("speaking").textContent=missing?"Нет связи":muted?"Без звука":talking?"Говорит":"Готов";
 const reason=missing?"Плеер недоступен":muted?"Звук плеера выключен":!this.h.states[this.voice]||this.h.states[this.voice].state==="unavailable"?"Сервис озвучки недоступен":talking?"Идёт объявление. Его можно остановить.":!$("phrase").value.trim()?"Введи текст для озвучки":"";
 $("ttsHint").textContent=reason;$("speak").disabled=!!reason;
 $("silence").disabled=!talking;
 $("speechVol").disabled=missing;
 if(this.shadowRoot.activeElement!==$("speechVol")){$("speechVol").value=Math.round(100*(player?.attributes.volume_level??0));$("speechVol").oninput()}
 const info=this.state("clips")?.split(",").map(Number);
 for(const i of [0,1]){
   $("previewGroup"+i).hidden=!this.h.services.esphome?.[this.cfg.unit.base+"preview_transition"];
   $("previewAll"+i).disabled=this.busy||!this.ready;
   const selector=$("tone"+i),tone=this.h.states[this.id("tone"+i)],opts=tone?.attributes?.options??[];
   const ready=opts.length===8&&opts.includes(tone.state)&&info?.length===7;
   if(selector.options.length!==opts.length)selector.replaceChildren(...opts.map(x=>new Option(x,x)));
   const vol="relayVol"+i,level=Number(this.state(vol)),shared=!(level>=0),actual=shared?Number(this.state("volume")):level;
   $("relayVolBox"+i).hidden=!Number.isFinite(level);
   if(this.shadowRoot.activeElement!==$(vol)||this.busy){$(vol).value=actual;$(vol).oninput()}
   $("volSource"+i).textContent=shared?"Общая громкость":"Своя громкость";
   $("volReset"+i).hidden=shared;
   selector.disabled=!ready;
   $("listen"+i).disabled=!ready||actual===0;
   if(ready){
     selector.options[7].disabled=!info[i];
     selector.value=tone.state;
   }
   $("saved"+i).textContent=!ready?"Жду данные выключателя":info[i]?"Свой файл · "+(info[i]/32000).toFixed(2)+" с":selector.selectedIndex===7?"Файла нет. Звучит Sonoff "+(i?4:2):"Свой файл не загружен";
   $("reset"+i).disabled=!ready||!info[i];
   $("upload"+i).disabled=!ready||!$("file"+i).files.length;
 }
 this.refreshStudio();this.refreshExtras();
 const nightOverride=!this.bank&&this.state("health")?.split(",")[6]==="1"&&this.state("daily")?.split(",")[6]==="1";
 const preset=$("effect").selectedIndex>=4;
 $("overrideHint").hidden=!nightOverride&&!preset;
 $("overrideHint").textContent=nightOverride?"Сейчас действует ночник. Его цвет и точки меняются в разделе «День и ночь».":preset?"Цвета задаёт анимация. Выбери «Постоянный», чтобы видеть цвета профиля.":"";
 $("tempo").hidden=$("effect").selectedIndex<1;
 $("fxHint").textContent=["Рисунок без анимации","Плавное изменение яркости","Для движения задай разные цвета точек","Цвета меняются на всех включённых точках"][$("effect").selectedIndex]||"Цвета задаёт пресет из студии. Здесь регулируются яркость и скорость.";
 for(const key of strengthKeys){
  const power=Number(this.state(key)),scope=key.slice("strength_".length);
  const supported=Number.isFinite(power);
  $("powerBox_"+scope).hidden=!supported;
  if(!supported)continue;
  if(this.shadowRoot.activeElement!==$(key)){$(key).value=power;$(key).oninput()}
  const note=scope==="notice"?"Для старых сценариев без своего рисунка. Меняется сразу. ":"";
  $("powerNote_"+scope).textContent=note+(power===0?"Мотор отключён.":power<40?"При малой мощности мотор может не запуститься.":"");
 }
 $("relayPulseTip").textContent=this.state("tap")==="on"?"Касание отвязано от реле. Настрой его отклик в разделе «Жесты».":"При управлении из HA вибрации нет. Проверки звука и вибрации работают даже при выключенном отклике.";
 for(const i of [0,1]){
  const key="relayPulsePattern"+i, list=$(key), options=this.h.states[this.id(key)]?.attributes.options;
  $("relayPulseBox"+i).hidden=!options;
  if(!options)continue;
  if(!list.options.length)for(const option of options)list.add(new Option(option,option));
  list.value=this.state(key);
  const index=list.selectedIndex, inherit=index===10;
  $("relayPulseControls"+i).hidden=index<1||inherit;
  $("relayPulseLength"+i).hidden=index!==1;
  for(const field of ["Strength","Duration"]){
   const k="relayPulse"+field+i;
   if(this.shadowRoot.activeElement!==$(k)){$(k).value=this.state(k);$(k).oninput()}
  }
  const power=Number(this.state(inherit?"strength_relay":"relayPulseStrength"+i));
  $("relayPulseHint"+i).textContent=index<0?"Нет связи с панелью":index===0?"Без вибрации":inherit?"Общая вибрация · "+power+"% · "+Number(this.state("duration"))+" мс":power===0?"При силе 0% мотор выключен":index===1?"Один импульс выбранной длительности":motorHint(index);
  $("relayPulseTest"+i).hidden=!this.h.services.esphome?.[this.cfg.unit.base+"preview_relay_pulse"];
  $("relayPulseTest"+i).disabled=index<1||!power||this.busy
 }
 $("buzz").disabled=Number(this.state("strength_relay"))===0;
 $("legacyPower").hidden=!this.id("strength_notice");
 if(!$("gestures").hidden)this.drawSwipes();
 for(const k of ["audio","motor","remote"])$(k).checked=this.state(k)==="on";
 for(const k of ["volume","duration"])if(this.shadowRoot.activeElement!==$(k)){ $(k).value=this.state(k);$(k).oninput() }
 this.updateMenu();
 }
 async run(fn,quiet=false){
  if(this.busy)return;
  this.busy=true;
  const origin=this.page;
  this.onBusy();
  if(!quiet)this.say("Отправляю…");
  this.draw();
  const error=await Promise.resolve().then(fn).then(()=>null,e=>e?.message||String(e));
  this.busy=false;
  this.onBusy();
  this.draw();
  if(error){
   const status={device:"copyHint",notices:"noticeHint",voice:"soundHint",night:"nightHint",studio:"sceneStatus"}[origin];
   if(status)this.$(status).textContent=error;
   for(const i of [0,1])this.$("progress"+i).textContent=""
  }
  if(error||!quiet)this.say(error||"Готово",!!error)
 }
 send(k,action,data={}){const entity_id=this.id(k);return this.h.callService(entity_id.split(".")[0],action,{entity_id,...data})}
 async wait(test){
 for(let i=0;i<60;i++){if(test())return;await new Promise(r=>setTimeout(r,90))}
 throw Error("Нет подтверждения от Sonoff. Проверь соединение.")
 }
 async chooseTone(i,option){
 const key="tone"+i;
 if(this.state(key)===option)return;
 await this.send(key,"select_option",{option});
 await this.wait(()=>this.state(key)===option)
 }
 async writePCM(i,bytes,progress){
 const token=1+Math.floor(Math.random()*2000000000);
 for(let pos=0;pos<Math.max(1,bytes.length);pos+=1536){
   progress.textContent="Запись · "+Math.floor(100*pos/Math.max(1,bytes.length))+"%";
   const payload=btoa(String.fromCharCode(...bytes.subarray(pos,pos+1536)));
   await this.h.callService("esphome",this.cfg.unit.base+"clip",{slot:i,token,pos,size_bytes:bytes.length,payload});
   await this.wait(()=>{
     const ack=this.state("clips")?.split(",").map(Number);
     if(ack?.[2]!==token)return false;
     if(ack[3]===-1)throw Error("Выключатель отклонил запись");
     const stored=i<2?ack[i]:Number(this.state("gestureClips")?.split(",")[i-2]);
     return ack[3]===pos && (pos+1536<bytes.length || stored===bytes.length);
   })
 }
 }
 async upload(i,file){
 const progress=this.$("progress"+i);
 let bytes=new Uint8Array(0);
 if(file){
   if(file.size>8*1024*1024)throw Error("Выбери файл до 8 МБ");
   progress.textContent="Подготовка звука…";
   const ctx=new OfflineAudioContext(1,24000,16000);
   const sound=await ctx.decodeAudioData(await file.arrayBuffer());
   const n=Math.min(24000,sound.length);
   const source=ctx.createBufferSource();source.buffer=sound;source.connect(ctx.destination);source.start();
   const mono=(await ctx.startRendering()).getChannelData(0);
   bytes=new Uint8Array(n*2);
   const view=new DataView(bytes.buffer);
   for(let j=0;j<n;j++){
     const gain=Math.min(1,j/48,(n-1-j)/80);
     view.setInt16(j*2,Math.round(32767*Math.max(-1,Math.min(1,mono[j]))*gain),true);
   }
   if(!bytes.some(Boolean))throw Error("В начале файла тишина. Выбери другой фрагмент.");
 }
 await this.writePCM(i,bytes,progress);
 this.$("file"+i).value="";
 const opts=this.h.states[this.id("tone"+i)].attributes.options;
 if(file)await this.chooseTone(i,opts[7]);
 else if(this.state("tone"+i)===opts[7])await this.chooseTone(i,opts[i>=2?i-2:i?3:1]);
 progress.textContent=file?"Файл сохранён и выбран":"Файл удалён";
 }
 async apply(){
 if(this.sel.size)return this.patch(i=>({...this.item(i),...this.changes}));
 const p={...this.map[0],...this.changes};
 if(p.on)await this.send(this.profile,"turn_on",{brightness:p.v,rgb_color:p.rgb,transition:0});
 else await this.send(this.profile,"turn_off",{transition:0});
 await this.wait(()=>{let x=this.map?.[0];return x&&x.on===p.on&&(!p.on||Math.abs(x.v-p.v)<2&&x.rgb.every((v,i)=>Math.abs(v-Math.round(p.rgb[i]*255/Math.max(1,...p.rgb)))<=1))});
 this.changes={};
 }
 async patch(paint,undo=false){
 const set=undo?this.undo.set:this.sel;
 const before=this.map;
 const words=all.map(i=>set.has(i)?pack(paint(i)):"......");
 if(undo&&[...set].some(i=>pack(before[i+1])!==this.undo.words[i]))throw Error("Зона уже изменена с другого устройства");
 await this.h.callService("esphome",this.cfg.unit.base+"paint",{profile:this.bank,pixels:words.join("")});
 await this.wait(()=>this.map&&[...set].every(i=>pack(this.map[i+1])===words[i]));
 this.undo=undo?null:{bank:this.bank,before,words,set:new Set(set)};
 this.changes={};
 }
}
const unitTag="tx-ultimate-unit-v17";
const keysByName={"TX Notice Audio":"noticeAudio","TX Night LEDs":"nightLeds","TX Gesture Clips":"gestureClips","Звук жеста · касание":"gestureSound2","Сигнал жеста · касание":"tone2","Громкость жеста · касание":"gestureLevel2","Звук жеста · влево":"gestureSound3","Сигнал жеста · влево":"tone3","Громкость жеста · влево":"gestureLevel3","Звук жеста · вправо":"gestureSound4","Сигнал жеста · вправо":"tone4","Громкость жеста · вправо":"gestureLevel4","Звук жеста · двойное касание":"gestureSound5","Сигнал жеста · двойное касание":"tone5","Громкость жеста · двойное касание":"gestureLevel5","Звук жеста · удержание":"gestureSound6","Сигнал жеста · удержание":"tone6","Громкость жеста · удержание":"gestureLevel6","Вибрация · касание":"haptic_tap","Вибрация · двойное касание":"haptic_double_tap","Вибрация · удержание":"haptic_hold","Вибрация · влево":"haptic_left","Вибрация · вправо":"haptic_right","Двойное касание":"double_tap","Удержание":"hold","Дополнительные жесты":"extraEvent","Интервал двойного касания":"doubleWindow","Порог удержания":"holdDuration","Касание без реле":"tap","Касание панели":"tapEvent","Свайп влево":"left","Свайп вправо":"right","Свайп панели":"swipeEvent","TX Daily": "daily", "TX Health": "health", "TX Audio Reply": "audioReply", "Профиль для настройки зон": "editBank", "Зона подсветки": "editZone", "TX Tone Off": "tone0", "TX Tone On": "tone1", "TX Studio C": "dirC", "TX Studio D": "dirD", "TX Speech": "speech", "TX Heap": "heap", "TX Transition Off": "transition0", "TX Hold Off": "hold0", "TX Fade Off": "fade0", "TX Intensity Off": "intensity0", "TX Test Transition Off": "test_transition0", "TX Transition On": "transition1", "TX Hold On": "hold1", "TX Fade On": "fade1", "TX Intensity On": "intensity1", "TX Test Transition On": "test_transition1", "TX Studio A": "dirA", "TX Studio B": "dirB", "TX Studio Reply": "reply", "TX Speed Off": "speed0", "TX Speed On": "speed1", "TX Clip Info": "clips", "TX Preview Off": "preview0", "TX Preview On": "preview1", "Свет": "relay", "Подсветка при выключенном свете": "off", "Подсветка при включённом свете": "on", "TX Map Off": "map0", "TX Map On": "map1", "TX Touch Stats": "stats", "Эффект при выключенном свете": "fx0", "Эффект при включённом свете": "fx1", "Звук касания": "audio", "Звук при управлении из HA": "remote", "Вибрация при касании": "motor", "Громкость сигнала": "volume", "Длительность вибрации": "duration", "Проверить звук": "beep", "Проверить вибрацию": "buzz"};
for(const key of strengthKeys){
 const suffix=key.slice("strength_".length).replace("double_tap","double");
 ids[key]="number.tx_vibration_"+suffix;
 keysByName["TX Vibration "+suffix[0].toUpperCase()+suffix.slice(1)]=key
}
for(const i of [0,1])for(const field of ["Pattern","Strength","Duration"]){
 const k="relayPulse"+field+i;
 ids[k]=(field==="Pattern"?"select":"number")+".tx_relay_"+(i?"on":"off")+"_"+field.toLowerCase();
 keysByName["TX Relay "+(i?"On":"Off")+" "+field]=k
}
for(const i of [0,1]){
 ids["stopLast"+i]="switch.tx_stop_last_"+(i?"on":"off");
 keysByName["TX Stop Last "+(i?"On":"Off")]="stopLast"+i;
 ids["lead"+i]="number.tx_lead_"+(i?"on":"off");
 keysByName["TX Lead "+(i?"On":"Off")]="lead"+i;
 ids["relayVol"+i]="number.tx_relay_"+(i?"on":"off")+"_volume";
 keysByName["TX Relay "+(i?"On":"Off")+" Volume"]="relayVol"+i
}
const gestureAnimationKeys=new Set();
for(const [dir,i] of Object.entries(gestureSlots)){
 const label=dir==="double_tap"?"Double":dir[0].toUpperCase()+dir.slice(1);
 for(const field of ["Transition","Hold","Fade","Intensity"]){
   const k=field.toLowerCase()+i;
   keysByName["TX Gesture "+label+" "+field]=k;
   ids[k]=(field==="Transition"?"select":"number")+".tx_gesture_"+label.toLowerCase()+"_"+field.toLowerCase();
   gestureAnimationKeys.add(k)
 }
}
function inventory(entries,devices,services,areas){
 const nodes=new Map();
 for(const e of entries){
  if(e.platform!=="esphome"||!e.device_id||e.disabled_by)continue;
  const [hardware,,,name]=e.unique_id.split("/");
  const key=keysByName[name];
  if(!key||!e.entity_id.startsWith(ids[key].split(".")[0]+"."))continue;
  const mac=hardware.replaceAll(":","").toLowerCase();
  if(!/^[a-f0-9]{12}$/.test(mac))continue;
  let unit=nodes.get(mac);
  if(!unit){unit={mac,id:e.device_id,entities:{}};nodes.set(mac,unit)}
  if(unit.id!==e.device_id||unit.entities[key])unit.ambiguous=true;
  unit.entities[key]=e.entity_id
 }
 const list=[];
 for(const n of nodes.values()){
  if(!n.entities.relay||!n.entities.map0||!n.entities.map1||!n.entities.dirA)continue;
  const d=devices.find(x=>x.id===n.id);
  if(!d)continue;
  n.short=n.mac.slice(-6);
  n.key=n.mac;
  n.name=d.name_by_user||areas?.[d.area_id]?.name||d.name||"TX Ultimate";
  const suffix="_"+n.short+"_tx_scene";
  const match=Object.keys(services.esphome||{}).filter(k=>k.endsWith(suffix));
  if(match.length===1)n.base=match[0].slice(0,-5);
  n.complete=Object.keys(ids).every(k=>k.startsWith("stopLast")||k.startsWith("lead")||k.startsWith("relayVol")||k.startsWith("relayPulse")||k==="noticeAudio"||k.startsWith("strength_")||k==="nightLeds"||gestureAnimationKeys.has(k)||k.startsWith("haptic_")||k.startsWith("gesture")||/^tone[2-6]$/.test(k)||[...gestures,"tapEvent","swipeEvent","extraEvent","doubleWindow","holdDuration"].includes(k)||n.entities[k]);
  n.actions=n.base&&["scene","clip","paint","daily","notice","read_clip"].every(k=>services.esphome[n.base+k]);
  list.push(n)
 }
 for(const n of list){
  if(list.some(x=>x!==n&&x.short===n.short))n.ambiguous=true;
  n.error=n.ambiguous?"Совпадают идентификаторы панелей":!n.complete?"Нужна полная прошивка TX Ultimate V16.1 и включённые сущности":!n.actions?"Не найдены команды ESPHome для этой панели":""
 }
 return list.sort((a,b)=>a.name.localeCompare(b.name,"ru")||a.mac.localeCompare(b.mac))
}
class TxFleet extends HTMLElement{
 setConfig(c){
  const legacy=String(c.legacy_panel??"").toLowerCase();
  if(legacy&&!/^[a-f0-9]{6}$/.test(legacy))throw Error("legacy_panel — последние шесть символов MAC");
  this.cfg={...c,legacy};
  if(this.shadowRoot){this.discover();return}
  this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML='<style>:host{display:block}#fallback{max-width:940px;margin:12px auto;padding:18px;border-radius:20px;background:#111720;color:#eff4fa}button,select{font:inherit;background:#24303f;border:0;border-radius:10px;padding:10px;color:inherit;margin:4px;max-width:100%}</style><div id="fallback"><span>Ищу выключатели…</span><select aria-label="Выключатель" hidden></select><button>Обновить</button></div><div id="unit"></div>';
  this.hostBox=this.shadowRoot.getElementById("unit");this.fallback=this.shadowRoot.getElementById("fallback");
  this.fallback.querySelector("button").onclick=()=>this.discover();
  this.fallback.querySelector("select").onchange=e=>this.select(e.target.value);
  this.cache=new Map();this.units=[];this.aliases={};
  if(this.h)this.discover()
 }
 getCardSize(){return 10}
 connectedCallback(){if(this.h&&this.hostBox)this.discover()}
 disconnectedCallback(){clearTimeout(this.timer);this.panel?.pausePanel()}
 set hass(h){
  const prev=this.h;this.h=h;
  if(!this.hostBox)return;
  if(!prev)this.discover();
  else if(prev.devices!==h.devices||prev.entities!==h.entities||prev.services!==h.services||prev.areas!==h.areas){
   clearTimeout(this.timer);this.timer=setTimeout(()=>this.discover(),500)
  }
  if(this.panel){
   this.panel.hass=h;
   this.controls()
  }
 }
 async discover(){
  if(!this.h||this.loading||this.panel?.busy)return;
  this.loading=true;
  const ws=type=>this.h.callWS({type});
  const result=await Promise.all([ws("config/entity_registry/list"),ws("config/device_registry/list"),ws("get_services"),
    this.h.callWS({type:"frontend/get_user_data",key:"tx_panel_names_v1"}).then(x=>x.value||{},()=>({}))]).catch(()=>null);
  this.loading=false;
  if(this.panel?.busy)return;
  if(!result){this.unavailable("Не удалось получить устройства HA. Проверь подключение.");return}
  const [entries,devices,services,aliases]=result;
  this.aliases=aliases;this.units=inventory(entries,devices,services,this.h.areas);
  for(const n of this.units)if(n.short===this.cfg.legacy)n.key=n.short;
  this.storageKey="tx-panel-"+(this.h.user?.id||"local");
  const saved=sessionStorage.getItem(this.storageKey);
  const mac=this.selected||this.units.find(x=>x.mac===saved)?.mac||this.units[0]?.mac;
  this.select(mac)
 }
 name(n){return this.aliases[n.mac]||n.name}
 options(el){
  const sig=JSON.stringify(this.units.map(n=>[n.mac,this.name(n),this.h.states[n.entities.relay]?.state==="unavailable",n.error]));
  if(el.dataset.list!==sig){
   el.dataset.list=sig;
   el.replaceChildren(...this.units.map(n=>{
    const same=this.units.filter(x=>this.name(x)===this.name(n)).length>1;
    const label=this.name(n)+(same?" · "+n.short.toUpperCase():"");
    return new Option(label+(n.error?" · недоступен":!["on","off"].includes(this.h.states[n.entities.relay]?.state)?" · нет связи":""),n.mac)
   }))
  }
  el.value=this.selected||""
 }
 unavailable(reason){
  this.panel?.pausePanel();this.panel=null;this.hostBox.replaceChildren();
  this.fallback.hidden=false;this.fallback.querySelector("span").textContent=reason;
  const el=this.fallback.querySelector("select");this.options(el);el.hidden=!this.units.length
 }
 select(mac){
  if(this.panel?.busy){this.controls();return}
  const n=this.units.find(x=>x.mac===mac);
  if(!n){this.unavailable(this.units.length?"Выбери доступный выключатель":"Совместимые выключатели пока не найдены");return}
  this.selected=mac;sessionStorage.setItem(this.storageKey,mac);
  if(n.error){this.unavailable(n.error);return}
  const old=this.panel,tab=old?.page;
  let p=this.cache.get(mac);
  const signature=JSON.stringify([n.base,n.key,this.cfg.voice,Object.entries(n.entities).sort()]);
  if(!p||p.signature!==signature){
   p=document.createElement(unitTag);p.signature=signature;
   p.setConfig({voice:this.cfg.voice,unit:n});
   p.$("unitPicker").onchange=e=>this.select(e.target.value);
   p.$("scanPanels").onclick=()=>this.discover();
   p.$("editPanel").onclick=()=>{
    const box=p.$("panelAlias");box.hidden=!box.hidden;
    if(!box.hidden){p.$("aliasText").value=this.aliases[mac]||"";p.$("aliasText").focus()}
   };
   p.$("aliasSave").onclick=()=>p.run(async()=>{
    const key="tx_panel_names_v1",value={...(await this.h.callWS({type:"frontend/get_user_data",key})).value};
    const name=p.$("aliasText").value.trim();
    if(name)value[mac]=name;else delete value[mac];
    await this.h.callWS({type:"frontend/set_user_data",key,value});
    this.aliases=value;p.$("panelAlias").hidden=true;this.controls()
   });
   p.onBusy=()=>this.controls();
   this.cache.set(mac,p)
  }
  this.fallback.hidden=true;
  if(old!==p){
   old?.pausePanel();this.panel=p;this.hostBox.replaceChildren(p)
  }
  p.cfg.unit=n;
  p.hass=this.h;this.controls();
  if(tab&&old!==p&&p.ready&&p.page!==tab)p.navigate(tab,false);
  if(!p.$("studio").hidden)p.preview()
 }
 controls(){
  const p=this.panel;if(!p)return;
  const n=p.cfg.unit,el=p.$("unitPicker");this.options(el);
  p.cfg.label=this.name(n);
  p.$("panelId").textContent="SONOFF TX Ultimate · "+n.short.toUpperCase();
  for(const k of ["unitPicker","scanPanels","editPanel","aliasSave"])p.$(k).disabled=!!p.busy;

 }
}
customElements.define(unitTag,TxCard);
customElements.define(tag,TxFleet);

(window.customCards??=[]).push({type:tag,name:"Sonoff TX Ultimate",description:"Выбор выключателя, подсветка, звук и уведомления · v"+cardVersion,preview:false});
})();

