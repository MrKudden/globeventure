// Fresh percussion exercises. A gap of two pulses leaves one silent beat.
const rioDrums=['Surdo','Tamborim','Agogô'];
const rioSymbols=['●','▲','◆'];
function rioSequence(round,previous){
  const lanes=round<2?2:3;
  const beats=[];
  let pulse=0;
  for(let i=0;i<4+round;i++){
    let id=i<lanes?i:Math.floor(Math.random()*lanes);
    if(i>1&&id===beats[i-1].id&&id===beats[i-2].id)id=(id+1)%lanes;
    if(i)pulse+=round>=2&&i>1&&Math.random()<.23?2:1;
    beats.push({id,pulse});
  }
  if(JSON.stringify(beats)===previous)beats[0].id=1;
  return beats;
}
function rioBeatRound(round,submit,session={bonus:0,best:0,patterns:[]}){
  const beats=rioSequence(round,s.rioPatterns?.[round]);
  session.patterns[round]=JSON.stringify(beats);
  const period=[1100,1000,910,830,760][round];
  const windowMs=[460,425,390,355,330][round];
  const lead=2600;
  const pads=rioDrums.slice(0,round<2?2:3);
  const label=i=>rioSymbols[i]+' '+pads[i];
  show('Sambaskolan · '+(round+1)+'/5',`<section class="task19 samba19" style="--lanes:${pads.length}">
    <header><b></b><strong role="status"></strong><small>Rekord ${Math.max(session.best,s.records.rioCombo||0)}</small></header>
    <div class="track237"><div class="zone237"></div>
      ${beats.map(({id})=>`<span aria-label="${pads[id]}" data-note="${id}" style="left:${100*(id+.5)/pads.length}%">${rioSymbols[id]}</span>`).join('')}
    </div>
    <div class="pads19">${pads.map((_,i)=>`<button data-drum="${i}"><i aria-hidden="true" style="--sprite:${50*i}%"></i><span>${label(i)}</span></button>`).join('')}</div>
  </section>`,[['Visa rytm',()=>begin('demo')],['Egen takt',()=>begin('free')],['Spela',()=>begin('live')]]);
  const root=document.querySelector('.samba19'),track=root.querySelector('.track237');
  const status=root.querySelector('strong'),score=root.querySelector('b');
  const notes=[...track.querySelectorAll('[data-note]')],buttons=[...root.querySelectorAll('[data-drum]')];
  const ensemble=samba238.ensemble(root,period,beats);
  function accent(id){
    if(document.querySelector('.motionoff')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const icon=buttons[id].querySelector('i');
    icon.animate([{transform:'scale(1)'},{transform:'translateY(3px) scale(.93) rotate(-3deg)'},
      {transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:195,easing:'ease-out'});
  }
  const actions=[...$('choices').children];
  let origin,mode,index,frame,sounded,deviation;
  const due=i=>origin+beats[i].pulse*period;
  function begin(next,message=''){
    cancelAnimationFrame(frame);
    mode=next;index=0;sounded=0;deviation=0;
    origin=performance.now()+lead;
    ensemble.begin(mode,origin);
    score.textContent='0 / '+beats.length;
    status.textContent=message;
    buttons.forEach(b=>b.disabled=mode==='demo'||mode==='idle');
    actions.forEach(b=>b.disabled=mode!=='idle');
    actions[2].disabled=false;
    actions[2].textContent=mode==='idle'?'Spela':'Börja om';
    actions[2].onclick=()=>mode==='idle'?begin('live'):begin('idle');
    notes.forEach(n=>n.className='');
    renderBeat();
  }
  function miss(reason){
    cancelAnimationFrame(frame);
    if(!submit(false,reason))begin('idle',reason);
  }
  function renderBeat(){
    if(!root.isConnected||!modal.open)return;
    const running=mode==='live'||mode==='demo';
    if(running&&document.hidden)return begin('idle','Pausad');
    const now=performance.now();
    const span=track.clientHeight*.72;
    const distance=span/(lead+windowMs);
    track.style.setProperty('--half',windowMs*distance+'px');
    notes.forEach((note,i)=>{
      const delta=running?due(i)-now:(i-index)*period;
      note.style.top='calc(78% - '+delta*distance+'px)';
      note.hidden=i<index||delta>lead+windowMs||delta< -windowMs;
      note.classList.toggle('now19',(mode==='demo'||i===index)&&Math.abs(delta)<=windowMs);
    });
    if(!running)return;
    if(mode==='live'&&index<beats.length&&now>due(index)+windowMs)return miss('För sent');
    if(sounded<beats.length&&now>=due(sounded)){
      if(mode==='demo')accent(beats[sounded].id);
      sounded++;
    }
    if(mode==='demo'&&now>due(beats.length-1)+windowMs)return begin('idle');
    if(index===beats.length&&sounded===beats.length)return complete();
    frame=requestAnimationFrame(renderBeat);
  }
  function complete(){
    cancelAnimationFrame(frame);
    const bonus=mode==='live'?5*Math.floor(index/4):0;
    if(mode==='live'){
      session.best=Math.max(session.best,index);
      session.accuracy=Math.min(session.accuracy??Infinity,Math.round(deviation/index));
      session.bonus+=bonus;
    }
    ensemble.stop();
    mode='done';
    submit(true,index+' slag i följd'+(bonus?' · +'+bonus+' kr i kombobonus':''));
  }
  function hit(id){
    if(!root.isConnected||!modal.open||index>=beats.length||!['live','free'].includes(mode))return;
    if(mode==='live'){
      const delta=performance.now()-due(index);
      deviation+=Math.abs(delta);
      if(Math.abs(delta)>windowMs)return miss(delta<0?'För tidigt':'För sent');
    }
    if(id!==beats[index].id)return miss('Fel instrument');
    ensemble.hit(id);
    accent(id);
    notes[index++].hidden=true;
    score.textContent=index+' / '+beats.length;
    status.textContent='✓ '+index+' i rad';
    if(mode==='free'){
      if(index===beats.length)return complete();
      renderBeat();
    }else if(index===beats.length&&sounded===beats.length)complete();
  }
  buttons.forEach((b,i)=>{
    b.onpointerdown=e=>{if(e.isPrimary&&e.button===0)hit(i)};
    b.onclick=e=>{if(!e.detail)hit(i)};
  });
  begin('idle');
}
