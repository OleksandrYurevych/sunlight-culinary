/* Light of the Sun — shared Culinary button sounds. */
(()=>{
'use strict';
if(window.sunlightMenuTapInstalled)return;
window.sunlightMenuTapInstalled=true;
const Audio=window.AudioContext||window.webkitAudioContext;
if(!Audio)return;
let ctx=null,pending=null;
const last={gesture:{at:-Infinity,control:null},hover:{at:-Infinity,control:null}};
const controls='button,a[href],summary,select,input[type="button"],input[type="submit"],input[type="reset"],input[type="checkbox"],input[type="radio"],[role="button"],[role="tab"],[role="menuitem"],[role="link"],[onclick]';
function control(e){
 const b=e.target?.closest?.(controls);
 return b&&!b.disabled&&!b.matches(':disabled')&&b.getAttribute('aria-disabled')!=='true'&&!b.closest('[inert],[hidden]')?b:null;
}
function context(){return ctx||(ctx=new Audio());}
function unlock(){
 try{
  const a=context();
  if(a.state==='running')return Promise.resolve(a);
  if(!pending)pending=Promise.resolve(a.resume()).then(()=>a).finally(()=>{pending=null;});
  return pending;
 }catch(e){return Promise.reject(e);}
}
function tone(a,t,start,end,duration,volume){
 const o=a.createOscillator(),g=a.createGain();
 o.type='sine';o.frequency.setValueAtTime(start,t);
 o.frequency.exponentialRampToValueAtTime(end,t+duration);
 g.gain.setValueAtTime(.0001,t);
 g.gain.exponentialRampToValueAtTime(volume,t+.008);
 g.gain.exponentialRampToValueAtTime(.0001,t+duration);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+duration+.015);
 o.onended=()=>{o.disconnect();g.disconnect();};
}
function play(b,a,kind='gesture'){
 if(!a||a.state!=='running')return;
 const now=performance.now();
 const slot=last[kind];
 if(now-slot.at<65||(b===slot.control&&now-slot.at<220))return;
 slot.at=now;slot.control=b;
 try{const t=a.currentTime+.005;tone(a,t,520,290,.105,.055);tone(a,t+.035,870,490,.085,.023);}catch{}
}
function gesture(e){
 const b=control(e);
 if(ctx?.state==='running'){if(b)play(b,ctx);return;}
 unlock().then(a=>{if(b)play(b,a);}).catch(()=>{});
}
document.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'||e.pointerType==='pen')gesture(e);
},true);
document.addEventListener('pointerup',e=>{
 if(e.pointerType==='touch')gesture(e);
},true);
document.addEventListener('click',gesture,true);
document.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key==='Enter'||e.key===' '){gesture(e);}
 else if(e.key==='Tab'){unlock().catch(()=>{});}
},true);
document.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
 const b=control(e);
 if(!b||b.contains(e.relatedTarget))return;
 if(ctx?.state==='running')play(b,ctx,'hover');
 else if(navigator.userActivation?.hasBeenActive)unlock().then(a=>play(b,a,'hover')).catch(()=>{});
},true);
document.addEventListener('focusin',e=>{
 const b=control(e);
 if(b?.matches(':focus-visible')&&ctx?.state==='running')play(b,ctx,'hover');
},true);
})();
