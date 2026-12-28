// Observe asynchronously decoded boards without changing the saved game.
const openRelic=restoreRelic;
let currentRelic;
restoreRelic=options=>currentRelic=openRelic(options);
async function checkCairo() {
  const assert = (ok,msg)=>{if(!ok) throw Error(msg+' '+$('title').textContent+' '+$('body').innerText.slice(0,100))};
  const click = i=>{
    const b=$('choices').children[i];
    assert(b,'Missing button '+i);
    b.click();
  };
  const pin = name=>document.querySelector(`[data-place="${name}"]`).click();
  function solve(bank,count,correct=true) {
    for(let i=0;i<count;i++) {
      const q=bank.find(v=>v.t===$('body').querySelector('h3')?.textContent);
      assert(q,'Question missing');
      const index=[...$('choices').children].findIndex(b=>(b.textContent===q.a[q.c])===correct);
      click(index);
      click(0);
    }
  }
  function travel(city,option) {
    world();
    const picker=$('body').querySelector('.atlasPicker');
    picker.value=city;
    picker.dispatchEvent(new Event('change'));
    $('body').querySelector('.atlasGo').click();
    click(option);
    const cash=s.cash;
    click(0);
    click(0);
    if(city==='Kairo') assert($('body').querySelector('img')?.src.endsWith('/arrivalCairo.webp'),'Arrival art');
    assert(s.city===city && s.cash===cash-s.trips.at(-1).cost,'Travel');
    modal.close();
  }
  s.cash=50000;
  for(const city of ['Rom','London','Paris','Stockholm']) {
    if(s.city!==city) travel(city,1);
    s.energy=s.food=100;
    assert([...document.querySelectorAll('.pin')].some(b=>b.style.display!=='none' && (b.dataset.city||'Stockholm')===city),'No pins');
    const correct=s.correct;
    cityKnowledgeMenu11();
    click(0);
    solve(cityKnowledge11[city],5);
    assert(s.correct===correct+5,'City quiz '+city);
    modal.close();
    const [name,bank] = {Rom:['Colosseum','colosseum'],London:['Big Ben','bigben'],
      Paris:['Eiffeltornet','eiffel'],Stockholm:['Stadshuset','hall']}[city];
    pin(name);click(0);
    solve(banks[bank],3);
    assert(s.visits.includes(name),'Existing sight '+name);
    modal.close();
    travel('Kairo',0);
  }
  travel('Rom',1);
  travel('Kairo',1);
  assert(s.cities.length===5 && s.trips.length===9,'History');
  passport('pass',2);
  assert($('body').querySelector('img')?.src.endsWith('/stampCairo.webp'),'Stamp');
  modal.close();
  const budget=s.cash;
  s.cash=1;
  pin('Nilkaféet');click(0);
  assert(s.cash===1 && !s.used.includes('Nilkaféet'),'Overdraft');
  modal.close();
  routes('Paris');click(0);click(0);
  assert(s.city==='Kairo' && s.cash===1 && s.trips.length===9,'Unpaid travel');
  modal.close();
  s.cash=budget;
  s.energy=0;
  pin('Omars basarstånd');click(1);click(0);
  assert($('title').textContent.includes('vila'),'Low energy');
  modal.close();
  s.energy=s.food=100;
  for(const [i,key] of ['giza','sphinx','tahrir','citadel','khan','azhar'].entries()){
    const place=cairoPlaces[i][0];
    pin(place);
    click(0);
    solve(banks[key],3);
    assert(s.visits.includes(place),'Visit');
    modal.close();
  }
  pin('Salmas flodtur');
  click(1);click(0);
  solve(cityKnowledge11.Kairo,5);
  modal.close();
  for(const [place,key,index] of [['Salmas flodtur','nileGuide',0],['Youssefs kök','foodTrail',1]]) {
    const cash=s.cash;
    pin(place);click(index);solve(banks[key],3,false);
    assert(!s[key] && s.cash===cash,'Failed quest paid');
    modal.close();
    pin(place);click(index);solve(banks[key],3);
    assert(s[key] && s.cash===cash+350,'Quest reward');
    modal.close();
    pin(place);click(index);
    assert(!$('choices').children.length,'Repeat quest');
    modal.close();
  }
  for(const [place,bank,career] of [['Nadias museiverkstad','cairoMuseum','Konservering'],['Omars basarstånd','cairoMarket','Handel']]){
    s.energy=s.food=100;
    const earned=s.earned;
    pin(place);click(0);click(0);click(0);
    solve(interview11[bank],2,false);
    assert(s.earned===earned && !s.career[career],'Failed interview');
    modal.close();
    pin(place);click(0);click(0);click(0);
    solve(interview11[bank],2);
    click(0);click(0);
    solve(banks[bank],3);
    assert(s.earned>earned && s.career[career]===50,'Job');
    modal.close();
    const pay=s.earned;
    pin(place);click(1);click(0);
    for(let round=0;round<4;round++){
      if (bank==='cairoMuseum') {
        solveRestoration(await currentRelic,[4,6,9,12][round]);
        assert($('title').textContent==='Föremålet är återställt!','Puzzle');
      } else {
        click(0);click(4);
        const rows=[...document.querySelectorAll('.order14 td:nth-child(2)')];
        rows.forEach((cell,i)=>{for(let n=0;n<Number(cell.textContent);n++) click(i)});
      }
      click(bank==='cairoMuseum'?0:5);
      if(round<3)click(0);
    }
    assert(s.earned===pay+500 && s.career[career]===95,'Minigame');
    modal.close();
    // Check the daily lock on the same day as the shift start.
    const time=s.time;
    s.time-=4;
    pin(place);click(1);
    assert(!$('choices').children.length,'Daily lock');
    s.time=time;
    modal.close();
  }
  s.food=10;s.energy=20;
  const cash=s.cash;
  for(const name of ['Youssefs kök','Nilkaféet','Kairo vandrarhem']){
    pin(name);click(0);modal.close();
    assert(s.used.includes(name),'Purchase '+name);
  }
  assert(s.cash===cash-315 && s.energy===100 && s.food>10,'Economy');
  passport('stats');
  assert($('body').innerText.includes('Uppdrag'),'Stats');
  modal.close();
  save();
}

function solveRestoration(game,count){
  if(!game||game.groups.length!==count)throw Error('Incorrect fragment count');
  const {groups,canvas,fracture,scale}=game;
  const {n,parts,labels}=fracture;
  const sample=document.querySelector('.sample237 canvas');
  const source=sample.getContext('2d').getImageData(0,0,sample.width,sample.height).data;
  // A complete union must contain the same pixels as the intact silhouette,
  // including the interior joins. Ignore rounding of partially transparent RGB.
  function checkSurface(group){
    const {art,left,top}=group;
    const dest=art.getContext('2d').getImageData(0,0,art.width,art.height).data;
    const cells=new Set(group.cells);
    for(const i of cells){
      if(![i-1,i-n].every(j=>!labels[j]||cells.has(j)))continue;
      const x=i%n,y=Math.floor(i/n);
      for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){
        const a=4*((2*y+dy)*sample.width+2*x+dx);
        const b=4*((2*(y-top)+dy)*art.width+2*(x-left)+dx);
        if(source[a+3]!==dest[b+3]||source[a+3]===255&&[0,1,2].some(k=>Math.abs(source[a+k]-dest[b+k])>1))
          throw Error('Seam in restored surface');
      }
    }
  }
  for(const p of parts){
    // Validate connectivity and minimum area independently of the generator.
    const cells=new Set(p.cells),queue=[p.cells[0]];
    if(Math.sqrt(cells.size)*scale<14)throw Error('Very small shard');
    for(const i of queue)if(cells.delete(i)){
      if(labels[i]!==p.id)throw Error('Overlapping shards');
      queue.push(i-n,i+n,i-1,i+1);
    }
    if(cells.size||!p.edges.size)throw Error('Disconnected shard');
  }
  const rect=canvas.getBoundingClientRect();
  const cells=parts.flatMap(p=>p.cells);
  const mid=a=>(Math.min(...a)+Math.max(...a)+1)/2;
  const x=canvas.clientWidth/2-mid(cells.map(i=>i%n))*scale;
  const y=canvas.clientHeight/2-mid(cells.map(i=>Math.floor(i/n)))*scale;
  const capture=canvas.setPointerCapture;
  canvas.setPointerCapture=()=>{}; // Synthetic pointers have no native capture.
  try{
    // Stage adjacent fragments at a known offset, then use the real drag handlers.
    const base=groups[0];
    Object.assign(base,{turn:0,x,y});
    for(let i=1;i<groups.length;i++)groups[i].turn=2;
    let assembly=base;
    while(groups.length>1){
      const size=groups.length;
      Object.assign(assembly,{x,y});
      const next=groups.find(g=>g!==assembly&&g.members.some(p=>assembly.members.some(q=>p.edges.has(q.id))));
      if(!next)throw Error('No matching edge');
      const dx=next.cx<n/2?38:-38;
      Object.assign(next,{turn:0,x:x+dx,y});
      groups.push(groups.splice(groups.indexOf(next),1)[0]);
      const cell=next.cells[Math.floor(next.cells.length/2)];
      const point={pointerId:91,isPrimary:true,button:0,
        clientX:rect.left+x+dx+(cell%n+.5)*scale,
        clientY:rect.top+y+(Math.floor(cell/n)+.5)*scale};
      canvas.onpointerdown(point);
      point.clientX-=dx;
      canvas.onpointermove(point);
      canvas.onpointerup(point);
      if(groups.length!==size-1)throw Error('Failed edge join '+JSON.stringify([count,size,groups.length,x,y,next.x,next.y,assembly.x,assembly.y]));
      assembly=next;
      if(groups.length===count-1||groups.length===1)checkSurface(assembly);
      if(groups.length>1){
        const members=assembly.members.length;
        const ctrls=document.querySelectorAll('.relic237 aside button');
        ctrls[0].click();ctrls[1].click();
        if(assembly.members.length!==members||assembly.turn!==0)throw Error('Group rotation');
      }
    }
    if(assembly.cells.length!==parts.reduce((sum,p)=>sum+p.cells.length,0))throw Error('Lost pixels');
  }finally{canvas.setPointerCapture=capture}
}
