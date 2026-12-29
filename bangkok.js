const bangkokAssets=['bangkok','arrivalBangkok','stampBangkok','mali','somchai','niran','pim'];
for(const id of bangkokAssets) A[id]='assets/'+id+'.webp';

function bangkokStamp() {
  return `<div class="stamp cityseal"><img class="stampart" src="${A.stampBangkok}" alt="Bangkokstämpel"></div>`;
}

function bangkokRoutes(other) {
  const [cost,hours]={Stockholm:[2200,14],London:[2300,15],Paris:[2250,15],Rom:[2100,14],Kairo:[1700,11],Tokyo:[1350,8]}[other];
  return [['Flyg',cost,hours,20,'✈'],['Flyg med längre byte',cost-450,hours+7,30,'✈']];
}

const bangkokJobs={
  florist:{role:'Blomsterhandlare',shift:'Kransverkstad',career:'Handel',host:'mali',pay:540},
  boat:{role:'Kanalbåtsförare',shift:'Kanaltransport',career:'Industri',host:'somchai',pay:600}
};

const bangkokSights=[
  ['Grand Palace','grandPalace',53,27],['Wat Arun','watArun',15,38],
  ['Wat Pho','watPho',73,48],['Chatuchakmarknaden','chatuchak',72,15],
  ['Jim Thompson House','jimHouse',87,34],['Lumphiniparken','lumphini',86,74]
];

const bangkokPlaces=[
  ...bangkokSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Malis blomstermarknad',x:12,y:83,icon:1,work:'florist',open:()=>
    localEmployer(bangkokJobs.florist,bangkokShift,'florist','Mali',
      'I trettio år har jag valt jasmin i gryningen. Vill du söka jobb i ståndet eller trä kransar åt dagens kunder?')},
  {name:'Somchais brygga',x:30,y:58,icon:1,work:'boat',open:()=>
    localEmployer(bangkokJobs.boat,bangkokShift,'boat','Somchai',
      'Jag har kört båt här sedan träbryggorna var nya. Sök ett pass eller prova att hitta rätt bland kanalerna.')},
  {name:'Nirans matvandring',x:27,y:81,icon:2,quest:'niranQuest',open:()=>
    localHost('niran','Niran','Jag har precis öppnat mitt första gatukök. Hjälp mig planera en provsmakning! Två rätt av tre ger 350 kr och 70 XP.',
      [['Planera provsmakningen · 2 timmar',()=>localQuest('niranQuest','Nirans provsmakning')]])},
  {name:'Pims kulturvandring',x:36,y:24,icon:2,quest:'pimQuest',open:()=>
    localHost('pim','Pim','Jag visar hur floden binder samman tempel och gamla kvarter. Hjälp mig förbereda turen. Två rätt av tre ger 350 kr och 70 XP.',
      [['Förbered turen · 2 timmar',()=>localQuest('pimQuest','Pims flodvandring')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Nirans gatukök',x:41,y:86,icon:3,open:()=>show('Nirans gatukök','<p>Från wokpannan till din tallrik.</p>',[
    ['Pad thai · 65 kr',()=>buy('Pad thai',65,55,8,1)],['Khao pad · 75 kr',()=>buy('Khao pad',75,65,10,1)],kitchen25.offer('Bangkok')])},
  {name:'Kafé vid kanalen',x:46,y:56,icon:3,open:()=>show('Kafé vid kanalen','<p>Ta en paus i skuggan.</p>',[
    ['Thaiste · 25 kr',()=>buy('Thaiste',25,15,8,1)],['Mango med klibbigt ris · 45 kr',()=>buy('Mangoris',45,35,5,1)]])},
  {name:'Bangkok vandrarhem',x:56,y:78,icon:4,open:sleep},
  {name:'Suvarnabhumi flygplats',x:92,y:12,icon:6,open:world}
];

function bangkokPurchase(name,rest) {
  if(rest) return 'Bangkok vandrarhem';
  return ['Pad thai','Khao pad'].includes(name)?'Nirans gatukök':'Kafé vid kanalen';
}

function renderBangkok() {
  const active=s.city==='Bangkok';
  $('map').classList.toggle('bangkokMap',active);
  if(active) renderPlaces(bangkokPlaces,bangkokJobs);
}
installPlaces('Bangkok',bangkokPlaces,renderBangkok);
