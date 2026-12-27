/* Original procedural soundscape. No external audio assets. */
const sound12=(()=>{
let prefs={music:35,ambience:25,effects:50,muted:false};try{Object.assign(prefs,JSON.parse(localStorage.getItem('globeventure-audio')||'{}'))}catch{}
let ctx,master,buses={},timer,noise,ambientFilter,ambientGain,step=0,lastScene='',next=0;
const tunes={home:[60,64,67,72,71,67,64,62,60,65,69,72,74,69,67,65],Stockholm:[62,66,69,74,73,69,66,64,62,67,71,74,76,71,69,67],London:[55,59,62,67,69,67,62,59,57,60,64,69,67,64,60,59],Paris:[60,64,67,71,69,67,64,62,65,69,72,76,74,72,69,67]};
function scene(){return document.getElementById('home')?.hidden?(document.querySelector('.hudcity')?.textContent||'Stockholm'):'home'}
function apply(){if(!ctx)return;for(let k of ['music','ambience','effects'])buses[k].gain.setTargetAtTime(prefs.muted?0:Math.max(0,Math.min(100,+prefs[k]||0))/100,ctx.currentTime,.08)}
function store(){try{localStorage.setItem('globeventure-audio',JSON.stringify(prefs))}catch{}apply()}
function tone(midi,t,d,amp,bus='music',type='sine'){if(!ctx)return;let o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=440*2**((midi-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.035);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(buses[bus]);o.start(t);o.stop(t+d+.02)}
const arrangements={home:{chords:[[48,55,64],[45,52,60],[41,48,57],[43,50,59]],tempo:.56},Stockholm:{chords:[[50,57,66],[47,54,62],[43,50,59],[45,52,64]],tempo:.62},London:{chords:[[43,50,59],[40,47,55],[48,55,64],[50,57,66]],tempo:.53},Paris:{chords:[[48,55,64],[45,52,60],[50,57,65],[43,50,59]],tempo:.43}};
function instrument(n,t,d,amp,sc){tone(n,t,d,amp,'music','triangle');tone(n+12,t,d*.65,amp*.14);if(sc==='Paris')tone(n,t,d*.9,amp*.13,'music','sawtooth');else tone(n+19,t,d*.4,amp*.06)}
function ambienceEvent(sc,t){if(sc==='Stockholm'){let o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(1150,t);o.frequency.exponentialRampToValueAtTime(690,t+.32);o.frequency.exponentialRampToValueAtTime(980,t+.58);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.018,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+.65);o.connect(g).connect(buses.ambience);o.start(t);o.stop(t+.7)}else if(sc==='London'){tone(31,t,1.4,.035,'ambience','triangle');tone(38,t+.1,1.1,.018,'ambience')}else if(sc==='Paris'){tone(91,t,.12,.018,'ambience','triangle');tone(96,t+.15,.1,.012,'ambience','triangle')}}
function schedule(){if(!ctx||ctx.state!=='running'||document.querySelector('dialog[open] .samba19'))return;let sc=scene();if(sc!==lastScene){lastScene=sc;step=0;next=ctx.currentTime+.08;ambientFilter.frequency.setTargetAtTime(sc==='London'?360:sc==='Paris'?620:850,ctx.currentTime,.8);ambientGain.gain.setTargetAtTime(sc==='home'?.008:.065,ctx.currentTime,.8)}if(next<ctx.currentTime)next=ctx.currentTime+.05;let notes=tunes[sc]||tunes.home,ar=arrangements[sc]||arrangements.home;while(next<ctx.currentTime+.18){let bar=Math.floor(step/4),beat=step%4,ch=ar.chords[bar%4],phrase=Math.floor(step/16)%4,n=notes[(step+(phrase===2?4:0))%notes.length];if(phrase===1&&beat===3)n=ch[2]+12;if(phrase!==3||beat%2===0)instrument(n,next,ar.tempo*1.35,.105,sc);if(beat===0){tone(ch[0],next,ar.tempo*3.5,.075,'music','triangle');ch.slice(1).forEach(k=>tone(k,next+.025,ar.tempo*3.3,.027))}if(beat===1||beat===3)tone(ch[1+(beat===3?1:0)],next,ar.tempo*.8,.045,'music','triangle');if(sc!=='home'&&step%16===7&&Math.random()<.75)ambienceEvent(sc,next);step++;next+=ar.tempo}}
function init(){if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=.9;master.connect(ctx.destination);for(let k of ['music','ambience','effects']){buses[k]=ctx.createGain();buses[k].connect(master)}let b=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),a=b.getChannelData(0),v=0;for(let i=0;i<a.length;i++){v=(v+Math.random()*.04-.02)/1.02;a[i]=v*3}noise=ctx.createBufferSource();noise.buffer=b;noise.loop=true;ambientFilter=ctx.createBiquadFilter();ambientFilter.type='lowpass';ambientFilter.frequency.value=700;ambientGain=ctx.createGain();ambientGain.gain.value=.02;noise.connect(ambientFilter).connect(ambientGain).connect(buses.ambience);noise.start();apply();ctx.resume().catch(()=>{});timer=setInterval(schedule,100)}catch{}}
function effect(kind){if(!ctx||ctx.state!=='running')return;let t=ctx.currentTime+.01,ns=kind==='right'?[72,76]:kind==='wrong'?[55,51]:kind==='reward'?[60,64,67,72]:kind==='travel'?[48,55,60,67]:kind==='stamp'?[45,45,72]:kind==='money'?[84,88,91]:kind==='sort'?[76,79]:kind==='meal'?[64,67,64]:kind==='rest'?[60,55,48]:[81];ns.forEach((n,i)=>tone(n,t+i*.085,kind==='click'?.07:.25,kind==='click'?.07:.18,'effects','triangle'))}
document.addEventListener('pointerdown',e=>{init();if(e.target.closest?.('button:not([data-drum])'))effect('click')},{passive:true});document.addEventListener('touchend',init,{passive:true});document.addEventListener('click',init,true);document.addEventListener('keydown',init);document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx)ctx.suspend().catch(()=>{});else if(ctx)ctx.resume().catch(()=>{})});
// Short synthesized percussion hits share the game's effects bus and mute setting.
function percussion(id){
  if(!ctx||ctx.state!=='running'||prefs.muted||!+prefs.effects)return;
  const t=ctx.currentTime;
  const hit=(from,to,length,volume,type)=>{
    const source=ctx.createOscillator(),gain=ctx.createGain();
    source.type=type;
    source.frequency.setValueAtTime(from,t);
    source.frequency.exponentialRampToValueAtTime(to,t+length*.45);
    gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(volume,t+.004);
    gain.gain.exponentialRampToValueAtTime(.0001,t+length);
    source.connect(gain).connect(buses.effects);
    source.start(t);source.stop(t+length+.01);
  };
  if(id===0){hit(148,68,.4,.65,'sine');hit(255,132,.12,.17,'triangle')}
  if(id===1){hit(440,285,.16,.34,'triangle');hit(760,515,.09,.13,'sine')}
  if(id===2)for(const f of [780,1173,1601])hit(f,f,.21,.105,'sine');
}
return {effect,percussion,test(){init();const out=document.getElementById('soundstatus12');if(!ctx){if(out)out.textContent='Webbljud kunde inte startas';return}ctx.resume().then(()=>{if(out)out.textContent='Ljudmotor: '+ctx.state;let t=ctx.currentTime+.05;[60,64,67,72].forEach((n,i)=>tone(n,t+i*.18,.4,.24,'effects','triangle'))}).catch(e=>{if(out)out.textContent='Ljudfel: '+e.message})},set(k,v){prefs[k]=k==='muted'?!!v:+v;store()},controls(){return '<div class="soundsettings">'+[['music','Musik'],['ambience','Miljöljud'],['effects','Ljudeffekter']].map(([k,label])=>'<label>'+label+'<input type="range" min="0" max="100" value="'+prefs[k]+'" oninput="sound12.set(\''+k+'\',this.value);this.nextElementSibling.value=this.value+\'%\'"><output>'+prefs[k]+'%</output></label>').join('')+'<label style="display:flex"><input style="width:auto" type="checkbox" '+(prefs.muted?'checked':'')+' onchange="sound12.set(\'muted\',this.checked)"> Stäng av allt ljud</label><button type="button" onclick="sound12.test()">Aktivera och testa ljud</button><small id="soundstatus12">Tryck för att testa ljudmotorn.</small></div>'}};
})();
