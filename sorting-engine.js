// Normalized progress. One random draw per dispatch, independent of frame rate.
function tokyoSpeed(f){return (.19+.43*f**1.35)/1000}
function tokyoDelay(f){return (1250-880*f)*(.85+.30*Math.random())}
function conveyorSpeed(f){return (.34+.24*f)/1000}
function arrivalDelay(f){return (750-350*f)*(.85+.30*Math.random())}
// One belt per root. The host supplies artwork, rules, feedback and settlement.
// Coordinates are normalized to belt width so rotation keeps items on the belt.
function runConveyor({root,types,renderItem,duration=45,sequence,attempts=1,onChange,onFinish,
                      interval=arrivalDelay,speed=conveyorSpeed}){
  const belt=root.querySelector('[data-belt]');
  const bins=[...root.querySelectorAll('[data-bin]')];
  const items=new Set();
  const start=performance.now(),end=start+duration*1000;
  let previous=start,last=-Infinity,frameId,drag,closed=false,travel=0;
  let spawned=0,delay=0,lastWidth=0;
  const score={good:0,bad:0,miss:0,streak:0,best:0};
  const active=()=>root.isConnected&&root.closest('dialog')?.open!==false;
  function notify(event,bin){
    onChange({...score,seconds:Math.max(0,Math.ceil((end-performance.now())/1000))},event,bin);
  }
  function resetDrag(){
    if(!drag)return;
    const {item,ghost,id}=drag;
    drag=null;
    ghost.remove();
    item.el.classList.remove('held');
    if(item.el.hasPointerCapture(id))item.el.releasePointerCapture(id);
    bins.forEach(b=>b.classList.remove('over'));
  }
  function stop(completed=false){
    if(closed)return;
    closed=true;
    cancelAnimationFrame(frameId);
    resetDrag();
    if(completed)score.miss+=items.size;
    for(const item of items)item.el.remove();
    items.clear();
    if(completed)onFinish({...score});
  }
  function ready(){
    if(closed)return false;
    if(!active()||performance.now()>=end){stop(active());return false}
    return true;
  }
  function resolve(item,bin){
    if(bin&&bin.dataset.bin!==item.type.id&&++item.errors<attempts){
      score.bad++;
      score.streak=0;
      // Re-enter behind the last visible bag without covering another tag.
      item.x=Math.min(0,...[...items].filter(o=>o!==item).map(o=>o.x-item.el.offsetWidth/belt.clientWidth-.012));
      item.el.style.transform='translate3d('+item.x*belt.clientWidth+'px,-50%,0)';
      notify('retry',bin);
      return;
    }
    items.delete(item);
    item.el.remove();
    const event=!bin?'miss':bin.dataset.bin===item.type.id?'good':'bad';
    score[event]++;
    score.streak=event==='good'?score.streak+1:0;
    score.best=Math.max(score.best,score.streak);
    notify(event,bin);
  }
  function target(e){
    return bins.find(bin=>{
      const r=bin.getBoundingClientRect();
      return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
    });
  }
  function move(e){
    drag.ghost.style.transform='translate3d('+(e.clientX-drag.dx)+'px,'+(e.clientY-drag.dy)+'px,0)';
    const over=target(e);
    bins.forEach(b=>b.classList.toggle('over',b===over));
  }
  function spawn(width){
    const type=sequence?sequence[spawned++%sequence.length]:types[Math.floor(Math.random()*types.length)];
    const el=document.createElement('button');
    el.type='button';
    el.className='cargo';
    el.setAttribute('aria-label',type.ariaLabel||type.label);
    el.dataset.type=type.id;
    el.innerHTML=renderItem(type);
    belt.append(el);
    const item={type,el,errors:0,x:-el.offsetWidth/width};
    items.add(item);
    el.onpointerdown=e=>{
      if(drag||e.button!==0||!ready())return;
      e.preventDefault();
      const r=el.getBoundingClientRect();
      const ghost=document.createElement('div');
      ghost.className='cargo floating';
      ghost.style.height=r.height+'px';
      ghost.innerHTML=el.innerHTML;
      ghost.setAttribute('aria-hidden','true');
      root.append(ghost);
      drag={item,id:e.pointerId,ghost,dx:e.clientX-r.left,dy:e.clientY-r.top};
      el.classList.add('held');
      el.setPointerCapture(e.pointerId);
      move(e);
    };
    const owns=e=>drag?.item===item&&drag.id===e.pointerId;
    el.onpointermove=e=>{if(owns(e)&&ready())move(e)};
    el.onpointerup=e=>{
      if(!owns(e)||!ready())return;
      const bin=target(e);
      resetDrag();
      if(bin)resolve(item,bin);
    };
    el.onlostpointercapture=el.onpointercancel=e=>{if(owns(e))resetDrag()};
  }
  function frame(now){
    if(!ready())return;
    const width=belt.clientWidth;
    const t=Math.max(0,now-start)/1000;
    const dt=Math.max(0,Math.min(50,now-previous));
    previous=now;
    if(width){
      if(width!==lastWidth){
        // Re-space existing labels when rotating into a narrower viewport.
        let edge=Infinity;
        for(const o of [...items].sort((a,b)=>b.x-a.x)){
          o.x=Math.min(o.x,edge-o.el.offsetWidth/width-.012);
          edge=o.x;
        }
        lastWidth=width;
      }
      // Only dispatch with room for a full hit box, even after rotation.
      if(t<duration-1.2 && now-last>=delay && [...items].every(o=>o.x>=.012)){
        spawn(width);
        last=now;
        delay=interval(t/duration);
      }
      const step=dt*speed(t/duration);
      travel+=step*width;
      belt.style.setProperty('--travel',travel+'px');
      for(const item of items){
        item.x+=step;
        // The finger controls the ghost. Never stall the queue while dragging.
        if(drag?.item===item){
          item.el.style.transform='translate3d('+item.x*width+'px,-50%,0)';
          continue;
        }
        if(item.x>1)resolve(item,null);
        else item.el.style.transform='translate3d('+item.x*width+'px,-50%,0)';
      }
    }
    if(Math.ceil((end-now)/1000)!==seconds){
      seconds=Math.ceil((end-now)/1000);notify('clock');
    }
    frameId=requestAnimationFrame(frame);
  }
  let seconds=duration;
  notify('start');
  frameId=requestAnimationFrame(frame);
  return ()=>stop();
}
