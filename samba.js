// Rio only. One decoded buffer, eight isolated recordings. See assets/samba/LICENSE.txt.
const samba238=(()=>{
  const cuts=[[0,530],[1440,360],[1935,260],[3005,235],
    [3345,135],[3585,190],[4015,170],[4325,210]];
  const volumes=[.78,.53,.66,.33,.13,.245,.105,.165];
  let buffer,loading;
  function prepare(){
    const bus=sound12.sambaBus();
    if(!bus||bus.muted)return Promise.resolve(false);
    if(!loading){
      loading=fetch('assets/samba/bateria-cc0.wav').then(r=>{
        if(!r.ok)throw Error('Missing bateria');
        return r.arrayBuffer();
      }).then(data=>new Promise((resolve,reject)=>{
        // Callback form also works on older iOS versions of Web Audio.
        bus.ctx.decodeAudioData(data,resolve,reject);
      })).then(decoded=>{
        buffer=decoded;
        return true;
      }).catch(()=>{loading=null;return false});
    }
    return loading;
  }

  function ensemble(root,period,beats){
    let timer,events=[],cursor=0;
    const pending=new Map();
    function stop(){
      clearInterval(timer);
      for(const [node,time] of pending){
        // Let strikes already heard ring out, including the player's final hit.
        if(time>node.context.currentTime)node.stop();
      }
      pending.clear();
    }
    const observer=new MutationObserver(()=>{
      if(root.isConnected&&modal.open)return;
      observer.disconnect();
      stop();
    });
    observer.observe(modal,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
    function play(id,time,backing=false){
      const bus=sound12.sambaBus();
      if(!buffer||!bus||bus.muted||bus.ctx.state!=='running')return;
      const {ctx}=bus;
      const gain=ctx.createGain(),node=ctx.createBufferSource();
      node.buffer=buffer;
      gain.gain.value=volumes[id];
      node.connect(gain);gain.connect(backing?bus.music:bus.effects);
      node.onended=()=>{pending.delete(node);node.disconnect();gain.disconnect()};
      const when=time??ctx.currentTime;
      const [offset,length]=cuts[id];
      node.start(when,offset/1000,length/1000);
      if(time!=null)pending.set(node,when);
    }
    function queue(){
      if(!root.isConnected||!modal.open||document.hidden){stop();return}
      const bus=sound12.sambaBus();
      if(!buffer||!bus||bus.ctx.state!=='running')return;
      const now=performance.now(),ctx=bus.ctx;
      // Map audible time to the same monotonic clock used for the moving notes.
      const stamp=ctx.getOutputTimestamp?.();
      const clock=stamp?.performanceTime>0&&Math.abs(now-stamp.performanceTime)<250
        ?stamp.contextTime+(now-stamp.performanceTime)/1000:ctx.currentTime;
      while(cursor<events.length&&events[cursor].at<=now+200){
        const {id,at,backing}=events[cursor++];
        if(at>=now-24)play(id,Math.max(ctx.currentTime,clock+(at-now)/1000),backing);
      }
      if(cursor===events.length)clearInterval(timer);
    }
    function begin(mode,origin){
      stop();
      if(mode==='idle')return;
      prepare();
      if(mode==='free')return;
      events=[];cursor=0;
      const last=beats[beats.length-1].pulse;
      // An original two-bar response. Each target pulse spans two drum beats.
      // Keep subdivision zero open for the lead. Quiet caixa and chocalho
      // answer between cues, with a second surdo on the stronger backbeat.
      for(let pulse=-2;pulse<=last;pulse++){
        const add=(slot,id)=>events.push({at:origin+(pulse+slot/8)*period,id,backing:true});
        const cue=beats.find(b=>b.pulse===pulse);
        if(!cue)add(0,3);
        else if(mode==='demo')events.push({at:origin+pulse*period,id:cue.id,backing:false});
        if(pulse===last)break;
        add(1,6);add(2,7);add(3,pulse%2?5:4);add(4,3);
        add(5,6);add(6,pulse%2?4:7);if(!(pulse%2))add(7,4);
      }
      timer=setInterval(queue,35);
      queue();
    }
    return {begin,stop,hit:id=>play(id)};
  }
  return {prepare,ensemble};
})();
