// One local PCM sprite. Offsets and lengths in ms, gain before the effects bus.
const cues242={
  click:[0,70,.36],page:[86,374,.39],stamp:[476,390,.54],
  pay:[882,470,.41],buy:[1368,263,.39],correct:[1647,125,.53],
  incorrect:[1788,235,.49],travel:[2039,449,.4],reward:[2504,313,.38],
  quest:[2833,811,.31],level:[3660,627,.32],arrival:[4303,815,.46]
};

function effects242(ctx,bus,enabled){
  let loading,buffer,active,pending,timer,serial=0;
  const priority={click:0,reward:1,travel:3,pay:4,quest:4,stamp:5,arrival:5,level:6};
  function prepare(){
    if(!enabled())return;
    return loading??=fetch('assets/sfx/details.wav').then(r=>{
      if(!r.ok)throw Error('Missing effects');
      return r.arrayBuffer();
    }).then(data=>new Promise((resolve,reject)=>ctx.decodeAudioData(data,resolve,reject)))
      .then(decoded=>buffer=decoded).catch(()=>{loading=null});
  }
  function stop(){
    ++serial;
    clearTimeout(timer);
    pending=null;
    if(active){
      active.gain.gain.setTargetAtTime(0,ctx.currentTime,.004);
      active.node.stop(ctx.currentTime+.025);
      active=null;
    }
  }
  async function flush(){
    const cue=pending,id=++serial;
    pending=null;
    if(!buffer)await prepare();
    if(!buffer||id!==serial||!enabled()||ctx.state!=='running')return;
    const [offset,length,volume]=cues242[cue];
    if(active){
      if(cue==='click'||(active.cue===cue&&ctx.currentTime-active.start<.09))return;
      stop();
    }
    const node=ctx.createBufferSource(),gain=ctx.createGain();
    node.buffer=buffer;
    gain.gain.value=volume;
    node.connect(gain).connect(bus);
    active={node,gain,cue,start:ctx.currentTime};
    node.onended=()=>{
      if(active?.node===node)active=null;
      node.disconnect();gain.disconnect();
    };
    node.start(ctx.currentTime+.01,offset/1000,length/1000);
  }
  function play(cue){
    if(!enabled()||!cues242[cue])return;
    if(pending==='travel'&&cue==='stamp')cue='arrival';
    if(pending&&(priority[pending]??2)>(priority[cue]??2))return;
    pending=cue;
    clearTimeout(timer);
    timer=setTimeout(flush,22);
  }
  return {play,prepare,stop};
}

// Compare only consecutive renders of the same game, never different saves.
let previous242;
function progress242(state){
  const before=previous242;
  previous242={state,earned:state.earned,cash:state.cash,xp:state.xp,career:{...state.career}};
  if(before?.state!==state)return;
  const promoted=Object.entries(state.career||{}).some(([job,xp])=>
    Math.floor(xp/100)>Math.floor((before.career[job]||0)/100));
  if(promoted)sound12.effect('level');
  else if(state.earned>before.earned)sound12.effect('pay');
  else if(state.cash>before.cash&&state.xp>before.xp)sound12.effect('quest');
}
