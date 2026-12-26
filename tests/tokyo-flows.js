function checkTokyo() {
  function check(ok,why) {
    if(!ok) throw Error(why+' · '+$('title').textContent+' '+$('body').innerText.slice(0,100));
  }
  const sets=[cityKnowledge11.Tokyo,...tokyoSights.map(([,id])=>banks[id]),
    banks.harutoQuest,banks.aikoQuest,interview11.sushi,interview11.rail,banks.sushi,banks.rail];
  const sizes=[100,25,25,25,25,25,25,20,20,40,40,100,100];
  const all=sets.flat();
  check(sets.every((set,i)=>set.length===sizes[i]),'Counts');
  check(new Set(all.map(q=>q.t)).size===570,'Duplicates');
  check(all.every(q=>q.t && q.a.length===3 && new Set(q.a).size===3 &&
    q.a[q.c] && q.a.every(x=>x.trim())),'Answers');

  const click=i=>$('choices').children[i].click();
  const pin=name=>document.querySelector(`[data-place="${name}"]`).click();
  function solve(bank,count,correct=true) {
    const start=s.correct;
    for(let i=0;i<count;i++) {
      const q=bank.find(x=>x.t===$('body').querySelector('h3')?.textContent);
      check(q,'Question');
      click([...$('choices').children].findIndex(x=>(x.textContent===q.a[q.c])===correct));
      click(0);
    }
    check(s.correct===start+(correct?count:0),'Score');
    modal.close();
  }
  function travel(city,index) {
    world();
    const fare=s.cash;
    const dest=[...$('choices').children].find(x=>x.textContent.startsWith(city+' ·'));
    check(dest,'Route to '+city);
    dest.click();click(index);click(0);click(0);
    if(city==='Tokyo') check($('body').querySelector('img[src$="arrivalTokyo.webp"]'),'Arrival');
    check(s.city===city && s.cash===fare-s.trips.at(-1).cost,'Journey');
    modal.close();
  }
  s.cash=60000;
  travel('Tokyo',1);
  for(const city of ['Stockholm','London','Paris','Rom','Kairo']){
    travel(city,0);
    check($('city').getAttribute('src') && !$('map').classList.contains('tokyoMap'),'City art');
    travel('Tokyo',1);
  }
  check(s.cities.length===6 && s.trips.length===11,'Travel history');
  passport('pass',2);
  check($('body').querySelector('img[src$="stampTokyo.webp"]'),'Red stamp');
  modal.close();
  s.energy=s.food=100;
  const icons=[0,0,0,0,0,0,1,1,2,2,3,3,4,6];
  check(tokyoPlaces.length===icons.length && tokyoPlaces.every(({button},i)=>
    button.querySelector('img').src.endsWith('/i'+icons[i]+'.webp')),'Icons');
  for(const [name,id] of tokyoSights) {
    pin(name);click(0);solve(banks[id],3);
    check(s.visits.includes(name),'Sight '+name);
  }
  pin('Aikos kulturvandring');click(1);click(0);solve(cityKnowledge11.Tokyo,5);
  for(const {name,quest} of tokyoPlaces.filter(p=>p.quest)) {
    const cash=s.cash;
    pin(name);click(0);solve(banks[quest],3,false);
    check(!s[quest] && s.cash===cash,'Failed quest');
    pin(name);click(0);solve(banks[quest],3);
    check(s[quest] && s.cash===cash+350,'Quest reward');
    pin(name);click(0);check(!$('choices').children.length,'Repeat quest');modal.close();
  }
  for(const {name,work} of tokyoPlaces.filter(p=>p.work)) {
    const {role,career}=tokyoJobs[work];
    s.energy=s.food=100;
    const earned=s.earned;
    pin(name);click(0);click(0);click(0);solve(interview11[work],2,false);
    check(s.earned===earned,'Failed interview');
    pin(name);click(0);click(0);click(0);solve(interview11[work],2);
    click(0);click(0);solve(banks[work],3);
    check(s.earned>earned && s.career[career]===50 && s.records[role]>=300,'Job');
  }
  const cash=s.cash;
  s.food=s.energy=10;
  for(const name of ['Tsukijis matstånd','Harajukus tehus','Tokyo vandrarhem']){
    pin(name);click(0);modal.close();
    check(s.used.includes(name),'Food and sleep');
  }
  check(s.cash===cash-285 && s.energy===100 && s.food>10,'Economy');
  passport('stats');
  check([...document.querySelectorAll('.statcell')].some(x=>x.textContent==='2Uppdrag'),'Quest stats');
  modal.close();
  s.energy=0;
  tokyoShift('rail');click(0);
  check($('title').textContent.includes('vila'),'Energy');
  modal.close();
  s.food=s.energy=100;s.time=104;
  render();
}
