// Background layers with individual gains, then occasional foreground sounds.
// Recordings and locations are credited in AMBIENCE.md.
const citySounds241={
  Stockholm:[{pier:.53},['gulls','motor','hull']],
  London:[{road:.26,walk:.14},['steps']],
  Paris:[{cafe:.31,distant:.09},['china','plate']],
  Rom:[{fountain:.4,walk:.14},['bells','steps']],
  Kairo:[{market:.32,distant:.13},['steps','plate']],
  Tokyo:[{station:.16,crowd:.17},['train','steps','tram']],
  Bangkok:[{market:.26,street:.14},['birds','dawn']],
  Sydney:[{harbor:.28,walk:.09},['hull','gulls','motor']],
  'New York':[{street:.23,walk:.18},['steps']],
  Rio:[{surf:.27,walk:.12},['wash','birds','dawn']],
  Kiruna:[{winter:.18},['snow']]
};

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
        caches.open('globeventure-0241').then(c=>c.put(path,copy)).catch(()=>{});
      }
      const bytes=await response.arrayBuffer();
      return new Promise((ok,fail)=>ctx.decodeAudioData(bytes,ok,fail));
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
    level.gain.linearRampToValueAtTime(gain,now+(loop?2:.015));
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
      for(let i=0;i<count;i++)play(scene,buffer,random(.16,.27),false,i*random(.51,.56));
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
    current??={city,clips:new Map(),voices:new Set(),abort:new AbortController(),
      next:ctx.currentTime+random(4,9),retry:{}};
    for(const [name,gain] of Object.entries(profile[0])){
      if((current.retry[name]||0)<=ctx.currentTime)bed(current,name,gain);
    }
    if(ctx.currentTime>=current.next)event(current,profile[1]);
  };
}
