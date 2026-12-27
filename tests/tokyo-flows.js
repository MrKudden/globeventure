function checkCity(city,{sights,places,jobs,startShift,mission1,mission2,work1,work2,guide,shops,cost,oldCities,page,seal,travelIcon=6}) {
  function check(ok,why) {
    if(!ok) throw Error(why+' · '+$('title').textContent+' '+$('body').innerText.slice(0,100));
  }
  const sets=[cityKnowledge11[city],...sights.map(([,id])=>banks[id]),
    banks[mission1],banks[mission2],interview11[work1],interview11[work2],banks[work1],banks[work2]];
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
    const picker=$('body').querySelector('.atlasPicker');
    picker.value=city;
    picker.dispatchEvent(new Event('change'));
    $('body').querySelector('.atlasGo').click();
    const fare=s.cash;
    click(index);click(0);click(0);
    if(['Tokyo','Bangkok'].includes(city)) check($('body').querySelector(`img[src$="arrival${city}.webp"]`),'Arrival');
    check(s.city===city && s.cash===fare-s.trips.at(-1).cost,'Journey');
    modal.close();
  }
  s.cash=60000;
  travel(city,1);
  for(const other of oldCities){
    travel(other,0);
    check($('city').getAttribute('src'),'City art');
    travel(city,1);
  }
  check(s.cities.length===oldCities.length+1 && s.trips.length===2*oldCities.length+1,'Travel history');
  passport('pass',page);
  check($('body').querySelector(seal),'Stamp');
  modal.close();
  s.energy=s.food=100;
  const icons=[0,0,0,0,0,0,1,1,2,2,3,3,4,travelIcon];
  check(places.length===icons.length && places.every(({button},i)=>
    button.querySelector('img').src.endsWith('/i'+icons[i]+'.webp')),'Icons');
  for(const [name,id] of sights) {
    pin(name);click(0);solve(banks[id],3);
    check(s.visits.includes(name),'Sight '+name);
  }
  pin(guide);click(1);click(0);solve(cityKnowledge11[city],5);
  for(const {name,quest} of places.filter(p=>p.quest)) {
    const cash=s.cash;
    pin(name);click(0);solve(banks[quest],3,false);
    check(!s[quest] && s.cash===cash,'Failed quest');
    pin(name);click(0);solve(banks[quest],3);
    check(s[quest] && s.cash===cash+350,'Quest reward');
    pin(name);click(0);check(!$('choices').children.length,'Repeat quest');modal.close();
  }
  for(const {name,work} of places.filter(p=>p.work)) {
    const {role,career}=jobs[work];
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
  for(const name of shops){
    pin(name);click(0);modal.close();
    check(s.used.includes(name),'Food and sleep');
  }
  check(s.cash===cash-cost && s.energy===100 && s.food>10,'Economy');
  passport('stats');
  check([...document.querySelectorAll('.statcell')].some(x=>x.textContent==='2Uppdrag'),'Quest stats');
  modal.close();
  s.energy=0;
  startShift(work2);click(0);
  check($('title').textContent.includes('vila'),'Energy');
  modal.close();
  s.food=s.energy=100;s.time=104;
  render();
}

function checkTokyo() {
  checkCity('Tokyo',{sights:tokyoSights,places:tokyoPlaces,jobs:tokyoJobs,startShift:tokyoShift,
    mission1:'harutoQuest',mission2:'aikoQuest',work1:'sushi',work2:'rail',guide:'Aikos kulturvandring',
    shops:['Tsukijis matstånd','Harajukus tehus','Tokyo vandrarhem'],cost:285,
    oldCities:['Stockholm','London','Paris','Rom','Kairo'],page:2,seal:'img[src$="stampTokyo.webp"]'});
}

function checkBangkok() {
  checkCity('Bangkok',{sights:bangkokSights,places:bangkokPlaces,jobs:bangkokJobs,startShift:bangkokShift,
    mission1:'niranQuest',mission2:'pimQuest',work1:'florist',work2:'boat',guide:'Pims kulturvandring',
    shops:['Nirans gatukök','Kafé vid kanalen','Bangkok vandrarhem'],cost:310,
    oldCities:['Stockholm','London','Paris','Rom','Kairo','Tokyo'],page:3,seal:'img[src$="stampBangkok.webp"]'});
}
