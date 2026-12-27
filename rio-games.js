function rioShift(id){
  const samba=id==='rioSamba';
  playShift(rioJobs[id],5,samba
    ? 'Tryck på Visa rytm för att se Rafael spela. Matcha varje symbol med en trumma från vänster. Första slaget startar takten. Vänta en puls vid streck. Välj Egen takt om du bara vill följa ordningen. Ljud är valfritt.'
    : 'Beatriz visar destination, antal platser och maxvikt. Välj hela grupper till samma mål och fyll exakt alla platser utan att överskrida vikten. Gruppvikten inkluderar bagage. Tryck igen för att ta bort en grupp. Ledtråd visar ett möjligt nästa steg.',
    samba?rioBeatRound:rioCabinRound);
}

// Original call-and-response exercises. A dash occupies one silent pulse.
const rioPatterns=[
  ['0010','0100'],['01-10','10-01'],['021020','102120'],
  ['0-21102','12-0012'],['012-1020','20-112-0']
];
const rioDrums=['Surdo','Tamborim','Agogô'];
const rioSymbols=['●','▲','◆'];
function rioBeatRound(round,submit){
  const pattern=[...shuffleItems(rioPatterns[round])[0]];
  const beats=pattern.flatMap((id,i)=>id==='-'?[]:[{id:+id,i}]);
  const pulse=[880,820,760,690,620][round];
  const label=id=>rioSymbols[id]+' '+rioDrums[id];
  const explanation=pattern.map(v=>v==='-'?'Paus':rioDrums[v]).join(' → ');
  let free=false,playing=false,progress=0,origin=0,frame=0;
  show('Sambaskolan · '+(round+1)+'/5',`<section class="task19 samba19">
    <div><div class="score19">${pattern.map((id,i)=>`<span data-note="${id}"><small>${i+1}</small>${id==='-'?'–':rioSymbols[id]}</span>`).join('')}</div>
    <div class="beatMeter19" aria-hidden="true"><div></div></div><p class="pulse19"></p><strong role="status"></strong></div>
    <div class="pads19">${rioDrums.slice(0,round<2?2:3).map((name,i)=>`<button data-drum="${i}">${label(i)}</button>`).join('')}</div>
  </section>`,[['Visa rytm',demo],['Egen takt',()=>{free=!free;reset()}],['Börja om',()=>reset()]]);
  const root=document.querySelector('.samba19'),status=root.querySelector('strong'),info=root.querySelector('p');
  const notes=[...root.querySelectorAll('[data-note]')],pads=[...root.querySelectorAll('[data-drum]')];
  const meter=root.querySelector('.beatMeter19 div');
  function announce(text){
    if(status.textContent!==text)status.textContent=text;
  }
  const [preview,mode]=$('choices').children;
  function mark(i){
    notes.forEach((n,j)=>{n.classList.toggle('now19',i===j);n.classList.toggle('past19',j<i)});
  }
  function stop(){cancelAnimationFrame(frame);frame=0}
  function reset(message){
    stop();progress=0;playing=false;origin=0;mark(0);
    meter.style.transform='scaleX(0)';
    meter.parentElement.hidden=free;
    pads.forEach(b=>b.disabled=false);preview.disabled=false;mode.disabled=false;
    mode.textContent=free?'Spela i takt':'Egen takt';
    info.textContent=free?'Egen takt · Hoppa över streck':'I takt · Streck = vila en puls';
    status.textContent=message||'Börja med '+label(beats[0].id);
  }
  function tick(){
    if(!modal.open||!root.isConnected)return;
    if(document.hidden){reset('Pausad · Börja om från ruta 1');return}
    const elapsed=performance.now()-origin;
    const position=Math.floor(elapsed/pulse);
    meter.style.transform='scaleX('+((elapsed%pulse)/pulse)+')';
    if(playing){
      if(position>=pattern.length){reset();return}
      if(position!==progress){
        progress=position;mark(position);
        const id=pattern[position];
        status.textContent=id==='-'?'Vila':label(id);
        if(id!=='-')sound12.percussion(+id);
      }
    }else{
      const next=beats[progress],delta=elapsed-next.i*pulse;
      if(delta>pulse*.48){miss('För sent');return}
      const ready=delta>=-100;
      mark(ready?next.i:Math.max(position,beats[progress-1].i));
      announce((ready?'Slå nu · ':pattern[position]==='-'?'Vila · sedan ':'Vänta · sedan ')+label(next.id));
    }
    frame=requestAnimationFrame(tick);
  }
  function demo(){
    reset();meter.parentElement.hidden=false;playing=true;progress=-1;origin=performance.now();
    pads.forEach(b=>b.disabled=true);preview.disabled=true;mode.disabled=true;
    info.textContent='Rafael visar · Titta på rutorna';tick();
  }
  function miss(reason){
    stop();
    if(!submit(false,reason+'. '+explanation)) reset(reason+'. Försök igen från ruta 1.');
  }
  for(const pad of pads){
    // Respond on contact and suppress the synthetic click after a touch.
    pad.addEventListener('touchstart',e=>{
      e.preventDefault();
      if(!pad.disabled && e.touches.length===1)strike(pad);
    },{passive:false});
    pad.onclick=()=>strike(pad);
  }
  function strike(pad){
    if(playing||progress>=beats.length)return;
    const next=beats[progress],now=performance.now();
    if(+pad.dataset.drum!==next.id){miss('Välj '+rioDrums[next.id]+' på ruta '+(next.i+1));return}
    if(!progress)origin=now;
    const delta=now-origin-next.i*pulse;
    if(!free&&Math.abs(delta)>pulse*.48){miss(delta<0?'För tidigt':'För sent');return}
    sound12.percussion(next.id);progress++;
    if(progress===beats.length){stop();submit(true,explanation);return}
    if(free){mark(beats[progress].i);status.textContent='Nästa · '+label(beats[progress].id)}
    else {stop();tick()}
  };
  reset();
}

// Fictional training loads. Each row is [destination, passengers, total kg with luggage].
const rioLoads=[
  ['Urca',2,170,[['Urca',2,150],['Praia',2,145]]],
  ['Praia',3,240,[['Praia',2,165],['Urca',1,73],['Praia',1,70]]],
  ['Toppen',4,310,[['Toppen',2,177],['Toppen',2,156],['Toppen',2,149],['Praia',2,126]]],
  ['Urca',5,390,[['Urca',3,264],['Urca',2,155],['Urca',1,70],['Urca',2,162],['Toppen',3,207]]],
  ['Praia',6,465,[['Praia',3,248],['Urca',2,140],['Praia',2,159],['Praia',1,72],['Praia',2,144],['Praia',1,85]]]
];
function rioCabinRound(round,submit){
  const [goal,seats,kg,rows]=rioLoads[round],groups=shuffleItems(rows);
  const picked=new Set();
  const sum=(ids,key)=>[...ids].reduce((n,i)=>n+groups[i][key],0);
  const plans=[];
  for(let mask=1;mask<2**groups.length;mask++){
    const ids=groups.map((_,i)=>i).filter(i=>mask&(1<<i));
    if(ids.every(i=>groups[i][0]===goal)&&sum(ids,1)===seats&&sum(ids,2)<=kg)plans.push(ids);
  }
  const letter=i=>'ABCDEF'[i];
  const describe=ids=>ids.map(letter).join(' + ')+' · '+sum(ids,1)+' resenärer · '+sum(ids,2)+' kg';
  function draw(hint=''){
    const people=sum(picked,1),weight=sum(picked,2);
    const valid=plans.find(ids=>ids.length===picked.size&&ids.every(i=>picked.has(i)));
    const compatible=plans.find(ids=>[...picked].every(i=>ids.includes(i)));
    const instruction=valid?'Klart för avgång.':weight>kg?'För tungt. Välj bort en grupp.':people>seats?'För många. Välj bort en grupp.':
      !compatible?'Byt en grupp för att få plats.':round===0?'Välj gruppen till Urca.':'Fyll alla platser till '+goal+'.';
    show('Linbanan · '+(round+1)+'/5',`<section class="task19">
      <div class="cabin19"><strong>🚡 Till ${goal}</strong>
        <p>Platser · ${people} av ${seats}<br>Vikt · ${weight} av max ${kg} kg</p>
        <div>${'● '.repeat(Math.min(people,seats))}${'○ '.repeat(Math.max(0,seats-people))}</div>
        <p role="status">${hint||instruction}</p></div>
      <div class="groups19">${groups.map(([dest,n,w],i)=>`<button data-group="${letter(i)}" aria-pressed="${picked.has(i)}">
        ${picked.has(i)?'✓ ':''}${letter(i)} · ${dest}<br>${n} pers · ${w} kg</button>`).join('')}</div>
    </section>`,[['Rensa',()=>{picked.clear();draw()}],['Ledtråd',()=>{
      if(valid)return draw();
      if(compatible)return draw('Välj grupp '+letter(compatible.find(i=>!picked.has(i)))+'.');
      const best=plans.slice().sort((a,b)=>b.filter(i=>picked.has(i)).length-a.filter(i=>picked.has(i)).length)[0];
      draw('Ta bort grupp '+letter([...picked].find(i=>!best.includes(i)))+'.');
    }],['Avgång',()=>{
      if(!submit(!!valid,'Till '+goal+' · '+describe(valid||plans[0])))draw('Försök igen. '+instruction);
    }]]);
    $('choices').firstChild.disabled=!picked.size;
    $('choices').lastChild.disabled=people!==seats||weight>kg;
    for(const [i,b] of [...document.querySelectorAll('[data-group]')].entries())b.onclick=()=>{
      if(groups[i][0]!==goal)return draw('Fel mål. Välj bara '+goal+'.');
      if(picked.has(i))picked.delete(i);else picked.add(i);
      sound12.effect('sort');draw();
    };
  }
  draw();
}
