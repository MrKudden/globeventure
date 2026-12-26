function sydneyShift(id){
  const beach=id==='lifeguard';
  const roster=shuffleItems(animalCards);
  playShift(sydneyJobs[id],5,beach
    ? 'Du är utkik med Jack. Välj först en gäst och sedan åtgärden på samma rad i listan. Översta signalen i listan går först. Övningen visar bara några möjliga tecken på fara.'
    : 'Läs Emilys markerade kort för dagens djur. Välj först dagens föda, sedan skötseln. Korten gäller dagens uppgift i parken. Mata aldrig vilda djur.',
    beach?beachRound:(round,submit)=>animalRound(round,submit,roster[round]));
}

// Lower rank means higher priority. The key stays visible during both steps.
const beachSignals=[
  ['Sjunker','Larma räddningslaget direkt','M14 33Q26 26 37 33T62 33',34],
  ['Ropar på hjälp','Kalla på Jack via radio','M22 30L15 10M38 30L47 10',18],
  ['Driver utåt','Varna via högtalaren','M42 22H58M52 16L58 22L52 28',18],
  ['Letar efter förälder','Kontakta strandvärden','M19 30L25 14H36',19],
  ['Simmar lugnt','Fortsätt observera','M17 29L6 21L2 28M34 30L53 27',23]
];
function swimmer17(id){
  const [, ,arms,y]=beachSignals[id];
  return `<svg viewBox="0 0 62 46" aria-hidden="true">
    <circle cx="30" cy="${y}" r="7" fill="#613b2b"/>
    <path d="M22 ${y+9}Q30 ${y+3} 38 ${y+9}L41 40H19Z" fill="#ec7029"/>
    <path d="${arms}" fill="none" stroke="#573526" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 33Q8 28 16 33T32 33T48 33T64 33V46H0Z" fill="#248997" stroke="white" stroke-width="2"/>
    </svg>`;
}
function beachRound(round,submit){
  const priorities=shuffleItems([0,1,2,3]);
  const scenes=[[1,4],[priorities[0],4,4],[...priorities.slice(0,2),4],[...priorities.slice(0,3),4],[0,2,1,3,4]];
  const guests=shuffleItems(scenes[round]);
  const ranks=[...new Set(guests)].sort((a,b)=>a-b);
  const target=ranks[0],slot=guests.indexOf(target);
  const actions=shuffleItems(ranks);
  let picked=false;
  const letters='ABCDE';
  const answer='Gäst '+letters[slot]+' · '+beachSignals[target].join(' → ');
  function draw(error=''){
    const guide=ranks.map((i,rank)=>`<li class="${picked&&i===target?'focus17':''}"><b>${rank+1} · ${beachSignals[i][0]}</b> → ${beachSignals[i][1]}</li>`).join('');
    const cards=guests.map((id,i)=>`<button data-guest="${i}" ${picked?'disabled':''}>
      ${swimmer17(id)}${letters[i]}. ${beachSignals[id][0]}</button>`).join('');
    show('Strandbevakning · '+(round+1)+'/5',`<section class="task17">
      <div class="key17"><strong>Jacks signaler · överst går först</strong><ul>${guide}</ul></div>
      <div><p role="status">${error||(picked?'Gäst '+letters[slot]+' · '+beachSignals[target][0]+' – vad gör du?':'Välj gästen med översta signalen.')}</p>
      <div class="guests17 ${picked?'actions17':''}">${picked?actions.map(i=>`<button data-action17="${i}">${beachSignals[i][1]}</button>`).join(''):cards}</div></div></section>`,[]);
    for(const b of document.querySelectorAll('[data-guest]')) b.onclick=()=>{
      if(+b.dataset.guest===slot){picked=true;sound12.effect('sort');draw()}
      else if(!submit(false,answer)) draw('Välj gästen med signalen ”'+beachSignals[target][0]+'”.');
    };
    for(const b of document.querySelectorAll('[data-action17]')) b.onclick=()=>{
      if(!submit(+b.dataset.action17===target,answer)) draw('Jack tipsar · '+beachSignals[target][1]);
    };
  }
  draw();
}

const animalCards=[
  ['Koala','Eukalyptusblad','Ordna en stadig grenklyka','🐨'],
  ['Röd jättekänguru','Gräs','Ge plats för långa hopp','🦘'],
  ['Vombat','Hö','Kontrollera grävgången','🐾'],
  ['Dvärgpingvin','Småfisk','Rengör bassängkanten','🐧'],
  ['Kortnäbbat myrpiggsvin','Myror och termiter','Fyll på grävsubstrat','🐾'],
  ['Regnbågslorikit','Nektarblandning','Diska nektarskålen','🦜'],
  ['Tasmansk djävul','Kött','Ordna ett mörkt krypin','🐾']
];
function animalRound(round,submit,animal=animalCards[round]){
  const group=shuffleItems(animalCards).slice(0,Math.min(5,round+2));
  if(!group.includes(animal)) group[0]=animal;
  const cards=shuffleItems(group).slice(0,1+Math.floor(round/2));
  if(!cards.includes(animal)) cards[cards.length-1]=animal;
  const facts=shuffleItems(cards);
  const choices=[null,shuffleItems(group),shuffleItems(group)];
  const answer=animal.slice(0,3).join(' → ');
  let step=1;
  function draw(error=''){
    show('Djurvård · '+(round+1)+'/5',`<section class="task17">
      <div class="key17"><strong>Emilys faktakort</strong>${facts.map(([name,food,care,icon])=>
        `<div class="fact17${name===animal[0]?' focus17':''}"><b>${icon} ${name}</b><br>${food} · ${care}</div>`).join('')}</div>
      <div><p role="status">${error||animal[0]+' · '+(step===1?'Välj föda':'Välj skötsel')}</p>
      <div class="guests17 actions17">${choices[step].map((a,i)=>`<button data-care17="${i}">${a[step]}</button>`).join('')}</div></div></section>`,[]);
    for(const b of document.querySelectorAll('[data-care17]')) b.onclick=()=>{
      if(choices[step][+b.dataset.care17]!==animal){
        if(!submit(false,answer)) draw(animal[0]+' · Välj '+animal[step]);
      }else if(step===1){step++;sound12.effect('sort');draw()}
      else submit(true,answer);
    };
  }
  draw();
}
