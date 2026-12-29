/* Shared audio context, ambience and effects. Music lives in soundtrack.js. */
const sound12=(()=>{
let prefs={music:35,ambience:25,effects:50,muted:false};try{Object.assign(prefs,JSON.parse(localStorage.getItem('globeventure-audio')||'{}'))}catch{}
let ctx,master,buses={},ambience;
let soundtrack,details;
function scene(){return document.getElementById('home')?.hidden?(document.querySelector('.hudcity')?.textContent||'Stockholm'):'home'}
function apply(){if(!ctx)return;for(let k of ['music','ambience','effects'])buses[k].gain.setTargetAtTime(prefs.muted?0:Math.max(0,Math.min(100,+prefs[k]||0))/100,ctx.currentTime,.08)}
function store(){if(prefs.muted||!prefs.effects)details?.stop();try{localStorage.setItem('globeventure-audio',JSON.stringify(prefs))}catch{}apply()}
function tone(midi,t,d,amp,bus='music',type='sine'){if(!ctx)return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=440*2**((midi-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(buses[bus]);o.start(t);o.stop(t+d+.02)}
function schedule(){
  if(!ctx||ctx.state!=='running'||document.hidden)return;
  const sc=scene();
  soundtrack(sc,!prefs.muted&&Number(prefs.music)>0);
  ambience(sc,!prefs.muted&&Number(prefs.ambience)>0);
}
// Apply modal transitions immediately. Timers may be deferred in WebKit
// while city images and MP3s are being decoded.
const modalBody=document.getElementById('body');
if(modalBody){
  const observer=new MutationObserver(schedule);
  observer.observe(modalBody,{childList:true});
  observer.observe(document.getElementById('modal'),{attributes:true,attributeFilter:['open']});
}
function init(){if(document.hidden)return;if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=.9;master.connect(ctx.destination);for(let k of ['music','ambience','effects']){buses[k]=ctx.createGain();buses[k].connect(master)}details=effects242(ctx,buses.effects,()=>!document.hidden&&!prefs.muted&&prefs.effects>0);details.prepare();ambience=ambience241(ctx,buses.ambience);soundtrack=soundtrack240(ctx,buses.music);apply();ctx.resume().catch(()=>{});setInterval(schedule,100)}catch{}}
function effect(kind){
  if(!details||document.hidden||prefs.muted||!prefs.effects)return;
  // Preserve the approved mini-game feedback, including sorting misses.
  const notes={sort:[76,79],right:[72,76],wrong:[55,51]}[kind];
  if(!notes)return details.play(kind);
  details.stop();
  if(ctx.state==='running')notes.forEach((n,i)=>tone(n,ctx.currentTime+.01+i*.085,.25,.18,'effects','triangle'));
}
document.addEventListener('pointerdown',init,{passive:true});
document.addEventListener('click',e=>{
  init();
  if(e.target.closest?.('button:not([data-drum])'))effect('click');
},true);
document.addEventListener('touchend',init,{passive:true});document.addEventListener('keydown',init);
function visibility(){
  if(!ctx)return;
  if(document.hidden)details?.stop();
  (document.hidden?ctx.suspend():ctx.resume()).catch(()=>{});
}
document.addEventListener('visibilitychange',visibility);
window.addEventListener('pagehide',()=>ctx?.suspend().catch(()=>{}));
window.addEventListener('pageshow',visibility);
// Rio uses the existing unlocked context and mixer. Other scenes retain their own effects.
function sambaBus(){
  if(!ctx)return null;
  return {ctx,muted:prefs.muted,music:buses.music,effects:buses.effects};
}
return {effect,sambaBus,test(){init();const out=document.getElementById('soundstatus12');if(!ctx){if(out)out.textContent='Webbljud kunde inte startas';return}ctx.resume().then(()=>{if(out)out.textContent='Ljudmotor: '+ctx.state;effect('correct')}).catch(e=>{if(out)out.textContent='Ljudfel: '+e.message})},set(k,v){prefs[k]=k==='muted'?!!v:+v;store()},controls(){return '<div class="soundsettings">'+[['music','Musik'],['ambience','Miljöljud'],['effects','Ljudeffekter']].map(([k,label])=>'<label>'+label+'<input type="range" min="0" max="100" value="'+prefs[k]+'" oninput="sound12.set(\''+k+'\',this.value);this.nextElementSibling.value=this.value+\'%\'"><output>'+prefs[k]+'%</output></label>').join('')+'<label style="display:flex"><input style="width:auto" type="checkbox" '+(prefs.muted?'checked':'')+' onchange="sound12.set(\'muted\',this.checked)"> Stäng av allt ljud</label><button type="button" onclick="sound12.test()">Aktivera och testa ljud</button><small id="soundstatus12">Tryck för att testa ljudmotorn.</small></div>'}};
})();
