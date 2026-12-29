// The save key is fixed at page load. Switching mode always creates a fresh document.
function switchDeveloperMode(enabled){
  const url=new URL(location.href);
  if(enabled)url.searchParams.set('test','1');
  else url.searchParams.delete('test');
  location.replace(url.href);
}

const developerGames={
  Stockholm:[['Fisksortering',port]],
  London:[['Paketsortering',londonPost]],
  Paris:[['Bageriet',bakeryShiftParis],['Restaurering · 6 bitar',()=>restoreParis(3,2,false)],
    ['Restaurering · 9 bitar',()=>restoreParis(3,3,true)],['Restaurering · 16 bitar',()=>restoreParis(4,4,true)]],
  Rom:[['Pizzabakning',pizzaShift13]],
  Kairo:[['Fyndrestaurering',()=>cairoShift(true)],['Basarbeställningar',()=>cairoShift(false)]],
  Tokyo:[['Sushiservice',()=>tokyoShift('sushi')],['Bagagesortering',()=>tokyoShift('rail')]],
  Bangkok:[['Kransverkstad',()=>bangkokShift('florist')],['Kanaltransport',()=>bangkokShift('boat')]],
  Sydney:[['Strandbevakning',()=>sydneyShift('lifeguard')],['Djurvård',()=>sydneyShift('keeper')]],
  'New York':[['New York Taxi',()=>nyShift('nyTaxi')],['Broadway',()=>nyShift('nyLight')]],
  Rio:[['Sambaskolan',()=>rioShift('rioSamba')],['Linbanan',()=>rioShift('rioLift')]],
  Kiruna:[['Gruvan',()=>kirunaShift('ore')],['Isateljén',()=>kirunaShift('carving')]]
};

function developerMenu(){
  if(!developerMode){
    show('Testläge','<p>Testläget använder en separat sparfil. Din ordinarie resa ligger kvar. Öppna Inställningar för att lämna testläget.</p>',
      [['Starta testläge',()=>switchDeveloperMode(true)],['Tillbaka',settings09]]);
    return;
  }
  show('Testläge · '+s.city,`
    <p>Separat testsparfil · ${s.cash} kr · Energi ${s.energy}% · Mättnad ${s.food}%</p>
    <div id="testResources"></div>
    <h3>Gratis direktresa</h3>
    <select id="testCity" aria-label="Resmål">${playableCities.map(city=>
      '<option '+(city===s.city?'selected':'')+'>'+city+'</option>').join('')}</select>
    <button id="testTravel">Res direkt</button>
    <h3>Minispel i ${s.city}</h3><div id="testGames"></div><h3>Kökspass · alla städer</h3><div id="testKitchens"></div>`,
    [['Till kartan',()=>modal.close()],['Lämna testläget',()=>switchDeveloperMode(false)]]);
  function button(id,label,action){
    const b=document.createElement('button');
    b.textContent=label;b.onclick=action;$(id).append(b);
  }
  for(const [label,field] of [['+10 000 kr','cash'],['Full energi','energy'],['Full mättnad','food']]){
    button('testResources',label,()=>{
      s[field]=field==='cash'?s.cash+10000:100;
      render();developerMenu();
    });
  }
  $('testTravel').onclick=()=>{
    const city=$('testCity').value;
    if(!playableCities.includes(city))return;
    s.city=city;
    if(!s.cities.includes(city))s.cities.push(city);
    s.ended=false;
    modal.close();render();note('Testläge · '+city);
  };
  for(const city of Object.keys(kitchens25)){
    button('testKitchens',city+' · '+kitchens25[city].title,()=>{
      s.city=city;
      if(!s.cities.includes(city))s.cities.push(city);
      delete s.jobs['Kök · '+city+' · '+Math.floor(s.time/24)];
      s.energy=100;s.food=100;s.ended=false;
      render();kitchen25.open(city);
    });
  }
  for(const [name,launch] of developerGames[s.city]){
    button('testGames',name,()=>{
      // Only a direct test launch clears daily restrictions, never a regular shift.
      s.jobs={};s.energy=100;s.food=100;s.ended=false;
      render();launch();
    });
  }
}

if(developerMode){
  document.title+=' · Testläge';
  document.querySelector('[onclick="settings09()"]').textContent='⚙ Testläge';
  $('home').querySelector('small').textContent='Testläge · Separat sparfil';
  const exit=document.createElement('button');
  exit.textContent='Lämna testläget';
  exit.onclick=()=>switchDeveloperMode(false);
  $('home').querySelector('.menu').append(exit);
  if(stored())resume();
  else{
    $('name').value='Testresenär';
    start();
  }
  developerMenu();
}
