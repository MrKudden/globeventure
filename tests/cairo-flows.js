function checkCairo() {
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
        // Read the source quadrant and rotation from the visible illustration.
        const tiles=()=>[...$('fragments').children];
        const tile=i=>tiles()[i].firstElementChild;
        const place=i=>Number.parseFloat(tile(i).style.backgroundPositionX)/100+
          2*Number.parseFloat(tile(i).style.backgroundPositionY)/100;
        assert(tile(0).style.backgroundImage.includes('image/svg+xml'),'Illustration');
        tiles()[0].click();tiles()[1].click();
        for(let i=0;i<4;i++){
          const j=tiles().findIndex((_,k)=>place(k)===i);
          if(i!==j){tiles()[i].click();tiles()[j].click()}
          tiles()[i].click();
          click(0);
          for(let n=0;n<3 && tile(i).style.transform!=='rotate(0deg)';n++) click(0);
          tiles()[i].click();
        }
        click(1);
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
