// Enable only when the seven original WebPs are also in the offline cache.
const bangkokArtReady=false;
const bangkokAssets=['bangkok','arrivalBangkok','stampBangkok','mali','somchai','niran','pim'];
if(bangkokArtReady) for(const id of bangkokAssets) A[id]='assets/'+id+'.webp';

function bangkokStamp() {
  if(A.stampBangkok) return `<div class="stamp cityseal"><img class="stampart" src="${A.stampBangkok}" alt="Bangkokstämpel"></div>`;
  return `<div class="stamp cityseal"><svg viewBox="0 0 160 145" role="img" aria-label="Bangkok, Thailand">
    <g transform="rotate(-6 80 72)" fill="none" stroke="${country09.Bangkok[1]}" stroke-width="2.4" stroke-linejoin="round">
      <circle cx="80" cy="72" r="67"/><circle cx="80" cy="72" r="62" stroke-width="1"/>
      <path d="M80 17V28L75 35H85L80 28M54 52Q70 46 80 35Q90 46 106 52L103 45M54 52L57 45M45 65Q65 58 80 43Q95 58 115 65L111 56M45 65L49 56M37 78Q59 71 80 52Q101 71 123 78L119 67M37 78L41 67M50 74V92H110V74M61 69V92M99 69V92M72 92V76L80 68L88 76V92M42 96H118"/>
      <g fill="${country09.Bangkok[1]}" stroke="none" text-anchor="middle" font-family="serif" font-weight="bold">
        <text x="80" y="112" font-size="15">BANGKOK</text><text x="80" y="124" font-size="9" letter-spacing="2">THAILAND</text>
      </g>
    </g></svg></div>`;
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
  ['Grand Palace','grandPalace',29,41],['Wat Arun','watArun',12,62],
  ['Wat Pho','watPho',32,60],['Chatuchakmarknaden','chatuchak',63,14],
  ['Jim Thompson House','jimHouse',60,47],['Lumphiniparken','lumphini',72,72]
];

const bangkokPlaces=[
  ...bangkokSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Malis blomstermarknad',x:35,y:81,icon:1,work:'florist',open:()=>
    localEmployer(bangkokJobs.florist,bangkokShift,'florist','Mali',
      'I trettio år har jag valt jasmin i gryningen. Vill du söka jobb i ståndet eller trä kransar åt dagens kunder?')},
  {name:'Somchais brygga',x:14,y:34,icon:1,work:'boat',open:()=>
    localEmployer(bangkokJobs.boat,bangkokShift,'boat','Somchai',
      'Jag har kört båt här sedan träbryggorna var nya. Sök ett pass eller prova att hitta rätt bland kanalerna.')},
  {name:'Nirans matvandring',x:47,y:67,icon:2,quest:'niranQuest',open:()=>
    localHost('niran','Niran','Jag har precis öppnat mitt första gatukök. Hjälp mig planera en provsmakning! Två rätt av tre ger 350 kr och 70 XP.',
      [['Planera provsmakningen · 2 timmar',()=>localQuest('niranQuest','Nirans provsmakning')]])},
  {name:'Pims kulturvandring',x:42,y:23,icon:2,quest:'pimQuest',open:()=>
    localHost('pim','Pim','Jag visar hur floden binder samman tempel och gamla kvarter. Hjälp mig förbereda turen. Två rätt av tre ger 350 kr och 70 XP.',
      [['Förbered turen · 2 timmar',()=>localQuest('pimQuest','Pims flodvandring')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Nirans gatukök',x:56,y:84,icon:3,open:()=>show('Nirans gatukök','<p>Från wokpannan till din tallrik.</p>',[
    ['Pad thai · 65 kr',()=>buy('Pad thai',65,55,8,1)],['Khao pad · 75 kr',()=>buy('Khao pad',75,65,10,1)]])},
  {name:'Kafé vid kanalen',x:48,y:43,icon:3,open:()=>show('Kafé vid kanalen','<p>Ta en paus i skuggan.</p>',[
    ['Thaiste · 25 kr',()=>buy('Thaiste',25,15,8,1)],['Mango med klibbigt ris · 45 kr',()=>buy('Mangoris',45,35,5,1)]])},
  {name:'Bangkok vandrarhem',x:80,y:38,icon:4,open:sleep},
  {name:'Suvarnabhumi flygplats',x:91,y:65,icon:6,open:world}
];

function bangkokPurchase(name,rest) {
  if(rest) return 'Bangkok vandrarhem';
  return ['Pad thai','Khao pad'].includes(name)?'Nirans gatukök':'Kafé vid kanalen';
}

function renderBangkok() {
  const active=s.city==='Bangkok';
  $('map').classList.toggle('bangkokList',active&&!bangkokArtReady);
  if(active) renderPlaces(bangkokPlaces,bangkokJobs);
}
installPlaces('Bangkok',bangkokPlaces,renderBangkok);
