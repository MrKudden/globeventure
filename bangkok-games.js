function bangkokShift(id) {
  const flowers=id==='florist';
  const intro=flowers
    ? 'Kopiera kundens krans. Börja högst upp och följ siffrorna medurs. Tryck på blommorna för att trä dem. Du kan ångra innan du lämnar över.'
    : 'Kör från båten till den lila bryggan. Tryck på en ansluten brygga i taget. Rött kryss betyder stängt. Välj kortaste vägen inom antalet steg.';
  playShift(bangkokJobs[id],5,intro,flowers?garlandRound:canalRound);
}

const blooms=[
  ['Jasmin','#fffdf0',5,9,13],
  ['Tagetes','#ffc32c',12,5,11],
  ['Lotus','#fc84a3',7,6,14],
  ['Orkidé','#b492ee',4,10,11],
  ['Ixora','#e3533e',4,5,14]
];

function flowerIcon(id) {
  const [name,color,petals,rx,ry]=blooms[id];
  const petal=i=>`<ellipse cx="0" cy="-13" rx="${rx}" ry="${ry}" transform="rotate(${i*360/petals})"/>`;
  return `<svg viewBox="-29 -29 58 58" role="img" aria-label="${name}">
    <g stroke="#68482f" stroke-width="1.2" fill="${color}">${Array.from({length:petals},(_,i)=>petal(i)).join('')}</g>
    <circle r="7" fill="${id===1?'#9c481b':'#ffe18a'}" stroke="#674826"/>
    <circle r="2.5" fill="#6a4125"/></svg>`;
}

function wreath(pattern,filled,label) {
  return `<div class="wreath16" aria-label="${label}">
    <strong>${label}</strong>
    ${pattern.map((id,i)=>{
      const theta=2*Math.PI*i/pattern.length;
      const present=i<filled.length;
      return `<span class="${i===filled.length?'next16':''}" style="left:${50+37*Math.sin(theta)}%;top:${50-37*Math.cos(theta)}%"
        ${present?'data-bloom="'+filled[i]+'"':''}>${present?flowerIcon(filled[i]):''}<b>${i+1}</b></span>`;
    }).join('')}</div>`;
}

function garlandRound(round,submit) {
  const patterns=[
    ['010','101'],['0120','0112'],['01210','01021'],['012301','001223'],['01234321','01203421']
  ];
  const palette=Array.from({length:Math.min(5,round+2)},(_,i)=>i);
  const order=shuffleItems(palette);
  const pattern=[...patterns[round][Math.floor(Math.random()*2)]].map(i=>order[i]);
  const made=[];
  let hint='';
  function draw() {
    show('Blomsterkrans · '+(round+1)+'/5',`<section class="task16 garland16">
      <div class="rings16">${wreath(pattern,pattern,'Kund')}${wreath(pattern,made,'Din')}</div>
      <div class="tools16"><p role="status">${hint||(made.length===pattern.length?'Kontrollera kransen och lämna över.':
        'Plats '+(made.length+1)+' av '+pattern.length+' ↻ · Välj '+blooms[pattern[made.length]][0])}</p>
      <div class="flowers16">${palette.map(i=>`<button data-flower="${i}" aria-label="${blooms[i][0]}">${flowerIcon(i)}${blooms[i][0]}</button>`).join('')}</div></div></section>`,
      [['Ångra',()=>{made.pop();hint='';draw()}],['Lämna över',()=>{
        const wrong=pattern.findIndex((v,i)=>made[i]!==v);
        if(submit(wrong===-1,'Kundens mönster · '+pattern.map(i=>blooms[i][0]).join(' → '),
          wreath(pattern,pattern,'Klar'))) return;
        made.length=wrong;
        hint='Försök igen från plats '+(wrong+1)+'. Välj '+blooms[pattern[wrong]][0]+'.';
        draw();
      }]]);
    $('choices').children[0].disabled=!made.length;
    $('choices').children[1].disabled=made.length!==pattern.length;
    for(const b of document.querySelectorAll('[data-flower]')) {
      b.disabled=made.length===pattern.length;
      b.onclick=()=>{made.push(+b.dataset.flower);hint='';sound12.effect('sort');draw()};
    }
  }
  draw();
}

// The schematic canal map is a four-column grid. Dock ids have fixed positions.
const docks16=['Marknad','Lotus','Tempel','Park','Kafé','Bro','Torg','Hotell','Skola','Kaj','Museum','Station'];
const canals16=[
  {ends:[0,2],links:['01','12','05','15','56'],closed:[]},
  {ends:[4,2],links:['04','01','15','45','12','26','23','67','37'],closed:[]},
  {ends:[0,7],links:['01','04','12','15','45','56','26','23','37','67'],closed:['12']},
  {ends:[8,3],links:['89','48','04','01','12','23','15','45','59','56','26','67','37','9a','6a','ab','7b'],closed:['12','67']},
  {ends:[0,3],links:['01','12','23','04','15','26','37','45','56','67','48','59','6a','7b','89','9a','ab'],closed:['12','56','67','7b']}
];

function canalMap(round,reverse) {
  const level=canals16[round];
  const [start,goal]=reverse?[...level.ends].reverse():level.ends;
  const links=level.links.map(code=>({a:parseInt(code[0],16),b:parseInt(code[1],16),closed:level.closed.includes(code)}));
  const neighbors=id=>links.filter(e=>!e.closed&&(e.a===id||e.b===id)).map(e=>e.a===id?e.b:e.a);
  // Distances from the goal let the guide handle any equally short route.
  const queue=[goal],distance=new Map([[goal,0]]);
  for(const id of queue) {
    for(const n of neighbors(id)) if(!distance.has(n)) {
      distance.set(n,distance.get(id)+1);
      queue.push(n);
    }
  }
  const next=id=>neighbors(id).find(n=>distance.get(n)===distance.get(id)-1);
  if(distance.has(start)) {
    const solution=[start];
    while(solution.at(-1)!==goal) solution.push(next(solution.at(-1)));
    return {start,goal,links,neighbors,solution,distance,next};
  }
  throw Error('Kanalkartan saknar farbar väg');
}

function canalRound(round,submit) {
  const {start,goal,links,neighbors,solution,distance,next}=canalMap(round,Math.random()<.5);
  const nodes=[...new Set(links.flatMap(e=>[e.a,e.b]))].sort((a,b)=>a-b);
  const rows=round<3?2:3;
  const x=id=>id%4*100+50,y=id=>Math.floor(id/4)*100+50;
  let path=[start],hint='';
  function draw() {
    const current=path.at(-1),moves=solution.length-path.length;
    const near=neighbors(current);
    const offRoute=distance.get(current)>moves;
    const instruction=offRoute ? 'Vägen är för lång. Tryck på Ångra steg.' : near.includes(goal)
      ? 'Tryck på lila '+docks16[goal]+' för att släppa av passagerarna.'
      : 'Tryck på en turkos brygga. Följ kanalerna till lila mål.';
    const line=({a,b,closed})=>{
      const used=path.some((v,i)=>i>0&&((path[i-1]===a&&v===b)||(path[i-1]===b&&v===a)));
      return `<path d="M${x(a)} ${y(a)}L${x(b)} ${y(b)}" stroke="${closed?'#c6af8a':used?'#18855a':'#4487a3'}" stroke-width="11"/>
        ${closed?`<path transform="translate(${(x(a)+x(b))/2} ${(y(a)+y(b))/2})" d="M-9 -9L9 9M-9 9L9 -9" stroke="#a12d28" stroke-width="7"/>`:''}`;
    };
    show('Kanalbåt · '+(round+1)+'/5',`<section class="task16 boat16">
      <div class="chart16" style="--rows:${rows}">
        <svg aria-hidden="true" viewBox="0 0 400 ${rows*100}" preserveAspectRatio="none">${links.map(line).join('')}</svg>
        ${nodes.map(id=>`<button data-dock="${id}" style="left:${x(id)/4}%;top:${y(id)/rows}%"
          aria-label="${docks16[id]}${id===current?', här är båten':id===goal?', mål':''}"
          class="${id===current?'here16':id===goal?'goal16':''}" ${near.includes(id)?'':'disabled'}>
          ${id===current?'<svg viewBox="0 0 50 22" aria-label="Båt"><path fill="#fff5c7" d="M1 10H49L40 20H9ZM12 8L17 1H34L39 8Z"/></svg>':id===goal?'<b>MÅL</b>':''}${docks16[id]}</button>`).join('')}
      </div>
      <div class="guide16" aria-live="polite"><strong>Till ${docks16[goal]} · ${moves} steg kvar</strong>
      <p>${hint||instruction}</p>
      ${round>=2?'<small>Rött kryss = stängd kanal</small>':''}</div></section>`,
      [['Ångra steg',()=>{path.pop();hint='';draw()}],
       ['Visa nästa',()=>{hint=offRoute?instruction:'Tryck på '+docks16[next(current)]+'.';draw()}]]);
    $('choices').firstChild.disabled=path.length===1;
    for(const b of document.querySelectorAll('[data-dock]:enabled')) b.onclick=()=>{
      path.push(+b.dataset.dock);
      sound12.effect('sort');
      hint='';
      if(path.at(-1)===goal||path.length===solution.length) {
        const ok=path.at(-1)===goal;
        if(submit(ok,(ok?'Framme! ':'En möjlig väg: ')+(ok?path:solution).map(i=>docks16[i]).join(' → '))) return;
        path=[start];
        hint='Försök igen. Börja mot '+docks16[solution[1]]+'.';
      }
      draw();
    };
  }
  draw();
}
