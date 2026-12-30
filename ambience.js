// Background layers with individual gains, then occasional foreground sounds.
// Recordings and locations are credited in AMBIENCE.md.
// City trim, loop gains and individual event gains (linear amplitude).
const citySounds241={
  Stockholm:[{pier:.58},['gulls','motor','hull'],1,{gulls:.17,motor:.15,hull:.26}],
  London:[{road:.23,walk:.14},['steps'],.98,{steps:.25}],
  Paris:[{cafe:.27,distant:.14},['china','plate'],1,{china:.15,plate:.095}],
  Rom:[{fountain:.23,walk:.14},['bells','steps'],1,{bells:.12,steps:.23}],
  Kairo:[{market:.14,distant:.265},['steps','plate'],.94,{steps:.23,plate:.09}],
  Tokyo:[{station:.19,crowd:.17},['train','steps','tram'],1.02,{train:.15,steps:.24,tram:.10}],
  Bangkok:[{market:.17,street:.19},['birds','dawn'],.98,{birds:.09,dawn:.105}],
  Sydney:[{harbor:.30,walk:.10},['hull','gulls','motor'],1.02,{hull:.26,gulls:.18,motor:.16}],
  'New York':[{street:.24,walk:.16},['steps'],.99,{steps:.25}],
  Rio:[{surf:.23,walk:.12},['wash','birds','dawn'],1.02,{wash:.13,birds:.09,dawn:.105}],
  Kiruna:[{winter:.27},['snow'],1,{snow:.17}]
};

// Smooth short, loud passages before looping. Separate attack and release
// avoid hard clipping. Market calls receive extra control in Cairo only.
function balance242(buffer,calls,pier){
  const rate=buffer.sampleRate;
  const attack=Math.exp(-1/(.008*rate)),release=Math.exp(-1/(.23*rate));
  const threshold=calls ? .072 : pier ? .085 : .13;
  for(let channel=0;channel<buffer.numberOfChannels;channel++){
    const data=buffer.getChannelData(channel);
    let envelope=0;
    for(let i=0;i<data.length;i++){
      const power=data[i]*data[i];
      envelope=power+(envelope-power)*(power>envelope?attack:release);
      const gain=Math.min(1,threshold/Math.sqrt(envelope+1e-10));
      data[i]=.46*Math.tanh(data[i]*gain/.46);
    }
  }
}

function ambience241(ctx,bus){
  let current,paused=false;
  const random=(a,b)=>a+Math.random()*(b-a);
  function cleanLoop(buffer){
    const n=Math.min(Math.floor(buffer.length/4),Math.round(ctx.sampleRate*1.6));
    for(let i=0;i<buffer.numberOfChannels;i++){
      const data=buffer.getChannelData(i),end=data.length-n;
      for(let j=0;j<n;j++){
        const w=.5-.5*Math.cos(Math.PI*j/(n-1));
        data[end+j]+=w*(data[j]-data[end+j]);
      }
    }
    return n/ctx.sampleRate;
  }

  function clip(scene,name){
    if(scene.clips.has(name))return scene.clips.get(name);
    const task=(async()=>{
      const path='assets/ambience/'+name+'.mp3';
      const controlled=navigator.serviceWorker?.controller;
      const response=await fetch(path,{signal:scene.abort.signal});
      if(!response.ok||response.status===204)throw Error('Missing recording');
      if(!controlled&&window.caches){
        const copy=response.clone();
        caches.open('globeventure-0251rs').then(c=>c.put(path,copy)).catch(()=>{});
      }
      const bytes=await response.arrayBuffer();
      const decoded=await new Promise((ok,fail)=>ctx.decodeAudioData(bytes,ok,fail));
      balance242(decoded,scene.city==='Kairo'&&name==='market',name==='pier');
      return decoded;
    })().catch(()=>{
      scene.clips.delete(name);
      return null;
    });
    scene.clips.set(name,task);
    return task;
  }

  function play(scene,buffer,gain,loop,delay=0){
    const source=ctx.createBufferSource(),level=ctx.createGain();
    const pan=ctx.createStereoPanner?.();
    const now=ctx.currentTime+delay;
    if(loop){
      source.loop=true;
      source.loopStart=cleanLoop(buffer);
      source.loopEnd=buffer.duration;
    }
    source.buffer=buffer;
    source.connect(level);
    if(pan){
      pan.pan.value=loop?random(-.12,.12):random(-.38,.38);
      level.connect(pan).connect(bus);
    }else level.connect(bus);
    const voice={source,level};
    scene.voices.add(voice);
    source.onended=()=>{
      scene.voices.delete(voice);
      source.disconnect();level.disconnect();pan?.disconnect();
    };
    level.gain.setValueAtTime(0,now);
    level.gain.linearRampToValueAtTime(gain*scene.trim,now+(loop?2:.015));
    source.start(now,loop?random(source.loopStart,buffer.duration-.2):0);
  }

  function retire(scene,seconds){
    scene.abort.abort();
    scene.clips.clear();
    const now=ctx.currentTime;
    for(const {source,level} of scene.voices){
      const gain=level.gain,value=gain.value;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(value,now);
      gain.linearRampToValueAtTime(0,now+seconds);
      source.stop(now+seconds+.01);
    }
  }

  async function bed(scene,name,gain){
    scene.retry[name]=Infinity;
    const buffer=await clip(scene,name);
    if(current!==scene)return;
    if(!buffer){scene.retry[name]=ctx.currentTime+20;return}
    play(scene,buffer,gain,true);
  }

  async function event(scene,events){
    scene.next=Infinity;
    const pool=events.length===1?events:events.filter(n=>n!==scene.last);
    const name=pool[Math.floor(random(0,pool.length))];
    const buffer=await clip(scene,name);
    if(current!==scene)return;
    scene.last=name;
    const steps=name==='snow'||name==='steps';
    if(buffer){
      const count=steps?Math.floor(random(3,6)):1;
      for(let i=0;i<count;i++)play(scene,buffer,scene.events[name]*random(.88,1.10),false,i*random(.51,.56));
    }
    scene.next=ctx.currentTime+(steps?3:buffer?.duration||1)+random(9,24);
  }

  return function update(city,enabled){
    const dialog=document.querySelector('dialog[open]');
    paused=!!dialog?.querySelector('.samba19')||(paused&&!!dialog?.querySelector('.feedback'));
    const profile=enabled&&!paused&&citySounds241[city];
    if(current&&(!profile||city!==current.city)){
      retire(current,paused ? .28 : 2);
      current=null;
    }
    if(!profile)return;
    current??={city,trim:profile[2],events:profile[3],clips:new Map(),voices:new Set(),abort:new AbortController(),
      next:ctx.currentTime+random(4,9),retry:{}};
    for(const [name,gain] of Object.entries(profile[0])){
      if((current.retry[name]||0)<=ctx.currentTime)bed(current,name,gain);
    }
    if(ctx.currentTime>=current.next)event(current,profile[1]);
  };
}
