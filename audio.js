/* Shared audio context, ambience and effects. Music lives in soundtrack.js. */
const sound12=(()=>{
let prefs={music:35,ambience:25,effects:50,muted:false};try{Object.assign(prefs,JSON.parse(localStorage.getItem('globeventure-audio')||'{}'))}catch{}
let ctx,master,buses={},timer,noise,ambientFilter,ambientGain,step=0,lastScene='',next=0;
let soundtrack;
function scene(){return document.getElementById('home')?.hidden?(document.querySelector('.hudcity')?.textContent||'Stockholm'):'home'}
function apply(){if(!ctx)return;for(let k of ['music','ambience','effects'])buses[k].gain.setTargetAtTime(prefs.muted?0:Math.max(0,Math.min(100,+prefs[k]||0))/100,ctx.currentTime,.08)}
function store(){try{localStorage.setItem('globeventure-audio',JSON.stringify(prefs))}catch{}apply()}
function tone(midi,t,d,amp,bus='music',type='sine'){if(!ctx)return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=440*2**((midi-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(buses[bus]);o.start(t);o.stop(t+d+.02)}
const tempo={Stockholm:.62,London:.53,Paris:.43};

function ambienceEvent(sc,t){if(sc==='Stockholm'){let o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(1150,t);o.frequency.exponentialRampToValueAtTime(690,t+.32);o.frequency.exponentialRampToValueAtTime(980,t+.58);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.018,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+.65);o.connect(g).connect(buses.ambience);o.start(t);o.stop(t+.7)}else if(sc==='London'){tone(31,t,1.4,.035,'ambience','triangle');tone(38,t+.1,1.1,.018,'ambience')}else if(sc==='Paris'){tone(91,t,.12,.018,'ambience','triangle');tone(96,t+.15,.1,.012,'ambience','triangle')}}
function schedule(){
  if(!ctx||ctx.state!=='running'||document.hidden)return;
  const sc=scene();
  soundtrack(sc,!prefs.muted&&Number(prefs.music)>0);
  if(document.querySelector('dialog[open] .samba19'))return;
  if(sc!==lastScene){lastScene=sc;step=0;next=ctx.currentTime+.08;ambientFilter.frequency.setTargetAtTime(sc==='London'?360:sc==='Paris'?620:850,ctx.currentTime,.8);ambientGain.gain.setTargetAtTime(sc==='home'?.008:.065,ctx.currentTime,.8)}if(next<ctx.currentTime)next=ctx.currentTime+.05;
  while(next<ctx.currentTime+.18){
    if(sc!=='home'&&step%16===7&&Math.random()<.75)ambienceEvent(sc,next);
    step++;
    next+=tempo[sc]||.56;
  }
}
function init(){if(document.hidden)return;if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=.9;master.connect(ctx.destination);for(let k of ['music','ambience','effects']){buses[k]=ctx.createGain();buses[k].connect(master)}let b=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),a=b.getChannelData(0),v=0;for(let i=0;i<a.length;i++){v=(v+Math.random()*.04-.02)/1.02;a[i]=v*3}noise=ctx.createBufferSource();noise.buffer=b;noise.loop=true;ambientFilter=ctx.createBiquadFilter();ambientFilter.type='lowpass';ambientFilter.frequency.value=700;ambientGain=ctx.createGain();ambientGain.gain.value=.02;noise.connect(ambientFilter).connect(ambientGain).connect(buses.ambience);noise.start();soundtrack=soundtrack240(ctx,buses.music);apply();ctx.resume().catch(()=>{});timer=setInterval(schedule,100)}catch{}}
function effect(kind){if(!ctx||ctx.state!=='running')return;let t=ctx.currentTime+.01,ns=kind==='right'?[72,76]:kind==='wrong'?[55,51]:kind==='reward'?[60,64,67,72]:kind==='travel'?[48,55,60,67]:kind==='stamp'?[45,45,72]:kind==='money'?[84,88,91]:kind==='sort'?[76,79]:kind==='meal'?[64,67,64]:kind==='rest'?[60,55,48]:[81];ns.forEach((n,i)=>tone(n,t+i*.085,kind==='click'?.07:.25,kind==='click'?.07:.18,'effects','triangle'))}
document.addEventListener('pointerdown',e=>{init();if(e.target.closest?.('button:not([data-drum])'))effect('click')},{passive:true});document.addEventListener('touchend',init,{passive:true});document.addEventListener('click',init,true);document.addEventListener('keydown',init);
function visibility(){
  if(!ctx)return;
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
return {effect,sambaBus,test(){init();const out=document.getElementById('soundstatus12');if(!ctx){if(out)out.textContent='Webbljud kunde inte startas';return}ctx.resume().then(()=>{if(out)out.textContent='Ljudmotor: '+ctx.state;let t=ctx.currentTime+.05;[60,64,67,72].forEach((n,i)=>tone(n,t+i*.18,.4,.24,'effects','triangle'))}).catch(e=>{if(out)out.textContent='Ljudfel: '+e.message})},set(k,v){prefs[k]=k==='muted'?!!v:+v;store()},controls(){return '<div class="soundsettings">'+[['music','Musik'],['ambience','Miljöljud'],['effects','Ljudeffekter']].map(([k,label])=>'<label>'+label+'<input type="range" min="0" max="100" value="'+prefs[k]+'" oninput="sound12.set(\''+k+'\',this.value);this.nextElementSibling.value=this.value+\'%\'"><output>'+prefs[k]+'%</output></label>').join('')+'<label style="display:flex"><input style="width:auto" type="checkbox" '+(prefs.muted?'checked':'')+' onchange="sound12.set(\'muted\',this.checked)"> Stäng av allt ljud</label><button type="button" onclick="sound12.test()">Aktivera och testa ljud</button><small id="soundstatus12">Tryck för att testa ljudmotorn.</small></div>'}};
})();
