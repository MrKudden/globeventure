// Music shares the gesture-unlocked context and volume bus with Rio's ensemble.
function soundtrack240(ctx,bus){
  const files={home:'menu',Stockholm:'stockholm',London:'london',Paris:'paris',
    Rom:'rome',Kairo:'cairo',Tokyo:'tokyo',Bangkok:'bangkok',Sydney:'sydney',
    'New York':'new-york',Rio:'rio',Kiruna:'kiruna'};
  const fade=2;
  let active,departing,request,wanted,retryAt=0,ducked=false;
  const bed=ctx.createGain();
  bed.connect(bus);

  // Blend the head into the tail once. Native looping then jumps to the
  // sample immediately following the blended head, even on a busy UI thread.
  function join(buffer){
    const count=Math.min(Math.round(fade*buffer.sampleRate),Math.floor(buffer.length/2));
    for(let channel=0;channel<buffer.numberOfChannels;channel++){
      const data=buffer.getChannelData(channel),end=data.length-count;
      for(let i=0;i<count;i++){
        const mix=.5-.5*Math.cos(Math.PI*i/(count-1));
        data[end+i]+=mix*(data[i]-data[end+i]);
      }
    }
    return count/buffer.sampleRate;
  }

  function ramp(param,target,seconds){
    const now=ctx.currentTime,value=param.value;
    param.cancelScheduledValues(now);
    param.setValueAtTime(value,now);
    param.linearRampToValueAtTime(target,now+seconds);
  }

  function leave(track,seconds){
    if(!track)return;
    ramp(track.level.gain,0,seconds);
    track.source.stop(ctx.currentTime+seconds+.01);
  }

  function switchTo(name,buffer){
    // A rapid third selection retires the oldest tail without a hard cut.
    leave(departing,.06);
    departing=active;
    leave(departing,fade);
    if(!buffer){active=null;return}
    const source=ctx.createBufferSource(),level=ctx.createGain();
    source.loopStart=join(buffer);
    source.loopEnd=buffer.duration;
    source.loop=true;
    source.buffer=buffer;
    level.gain.value=0;
    source.connect(level).connect(bed);
    source.onended=()=>{
      source.disconnect();level.disconnect();
      if(departing?.source===source)departing=null;
    };
    active={name,source,level};
    source.start();
    ramp(level.gain,1,fade);
  }

  async function load(name){
    const job=request=new AbortController();
    try{
      const path='assets/music/'+name+'.mp3';
      // First gesture may precede service worker activation. Keep that first
      // song available on the next offline launch, too.
      const controlled=navigator.serviceWorker?.controller;
      const response=await fetch(path,{signal:job.signal});
      if(!response.ok||response.status===204)throw Error('Missing soundtrack');
      if(!controlled&&window.caches){
        const copy=response.clone();
        caches.open('globeventure-0240').then(c=>c.put(path,copy)).catch(()=>{});
      }
      const bytes=await response.arrayBuffer();
      if(job.signal.aborted)return;
      const buffer=await new Promise((ok,fail)=>ctx.decodeAudioData(bytes,ok,fail));
      if(!job.signal.aborted&&wanted===name)switchTo(name,buffer);
    }catch{
      if(job.signal.aborted)return;
      // An unvisited destination can be silent offline. Never keep playing
      // the previous city's music there.
      switchTo(null,null);
      retryAt=ctx.currentTime+15;
    }finally{
      if(request===job)request=null;
    }
  }

  return function update(scene,enabled){
    const dialog=document.querySelector('dialog[open]');
    const samba=!!dialog?.querySelector('.samba19')||
      (ducked&&!!dialog?.querySelector('.feedback'));
    if(samba!==ducked){
      ducked=samba;
      ramp(bed.gain,samba?0:1,samba ? .35 : fade);
    }
    const name=dialog?.querySelector('.atlas21,.fares21,.ticket21,.journey21')?'menu':files[scene];
    if(name!==wanted){
      wanted=name;retryAt=0;
      request?.abort();
      if(!enabled&&active?.name!==name)switchTo(null,null);
    }
    if(enabled&&name&&!request&&active?.name!==name&&ctx.currentTime>=retryAt)load(name);
  };
}
