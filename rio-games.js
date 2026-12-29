function rioShift(id){
  const samba=id==='rioSamba';
  if(samba)samba238.prepare();
  const session={bonus:0,best:0,patterns:[]};
  playShift(rioJobs[id],5,samba
    ? 'Tryck på instrumentet när symbolens mitt når guldfältet. Visa rytm spelar upp mönstret. Spela följer pulsen och ger 5 kr per fyra träffar i en klar runda. Egen takt saknar tidskrav och kombobonus. Ljud är valfritt.'
    : 'Beatriz visar destination, antal platser och maxvikt. Välj hela grupper till samma mål och fyll exakt alla platser utan att överskrida vikten. Gruppvikten inkluderar bagage. Tryck igen för att ta bort en grupp. Ledtråd visar ett möjligt nästa steg.',
    samba?(round,submit)=>rioBeatRound(round,submit,session):rioCabinRound,
    false,null,samba?()=>{
      s.rioPatterns=session.patterns;
      s.records.rioCombo=Math.max(s.records.rioCombo||0,session.best);
      const rows=[['Kombobonus',session.bonus+' kr'],['Längsta serie i takt',s.records.rioCombo+' slag']];
      if(session.accuracy!=null){
        s.records.rioTimingMs=Math.min(s.records.rioTimingMs??Infinity,session.accuracy);
        rows.push(['Bästa snittavvikelse',s.records.rioTimingMs+' ms']);
      }
      return {amount:session.bonus,rows};
    }:null);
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
