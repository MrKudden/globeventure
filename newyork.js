const nyArtReady=false;
const nyAssets=['newyork','arrivalNewYork','stampNewYork','marcusReed','evelynBrooks','arthurCohen','isabellaRivera'];
if(nyArtReady) for(const key of nyAssets) A[key]='assets/'+key+'.webp';

function nyStamp(){
  const art=A.stampNewYork?'<img class="stampart" src="'+A.stampNewYork+'" alt="New York-stämpel">':
    `<svg role="img" aria-label="New York, USA" viewBox="0 0 210 140" style="color:#173962">
    <g stroke="currentColor" fill="none"><ellipse cx="105" cy="70" rx="100" ry="64" stroke-width="3"/><ellipse cx="105" cy="70" rx="95" ry="59"/></g>
    <g fill="currentColor">
      <path d="M75 98V72H85V57H95V84H102V66H109V48H114L117 32L120 48H125V66H130V84H136V62H146V74H154V53L164 62V79H174V98ZM36 98V91H42L48 67L36 51V40H42L44 50L55 61H63L70 68L76 59L81 62L69 80L72 91H77V98ZM34 39Q31 34 39 25Q38 31 43 33L42 39Z"/>
      <circle cx="58" cy="54" r="6"/><path d="M51 53L44 48L52 49L49 42L56 48L58 38L60 48L67 42L64 49L72 48L65 54Z"/>
      <path d="M36 101H174V103H36Z"/>
      <g text-anchor="middle" font-family="serif" font-weight="bold"><text x="105" y="30" font-size="16">NEW YORK</text><text x="105" y="120" font-size="14">USA</text></g>
    </g></svg>`;
  return '<div class="stamp cityseal">'+art+'</div>';
}

function nyRoutes(other){
  const [cost,hours]={Stockholm:[1950,9],London:[1550,8],Paris:[1650,9],Rom:[1850,10],
    Kairo:[2150,12],Tokyo:[2700,14],Bangkok:[2900,21],Sydney:[3200,22]}[other];
  return [['Flyg',cost,hours,20,'✈'],['Flyg med längre byte',cost-450,hours+7,30,'✈']];
}
const nyJobs={
  nyTaxi:{role:'Taxichaufför',shift:'New York Taxi',career:'Industri',host:'marcusReed',pay:620},
  nyLight:{role:'Ljustekniker',shift:'Broadway',career:'Kultur',host:'evelynBrooks',pay:650}
};
const nySights=[
  ['Frihetsgudinnan','nyLiberty',14,84],['Empire State Building','nyEmpire',48,49],
  ['Central Park','nyPark',54,16],['Times Square','nyTimes',33,32],
  ['Brooklyn Bridge','nyBridge',68,75],['Metropolitan Museum of Art','nyMet',72,21]
];
const nyPlaces=[
  ...nySights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Marcus taxistation',x:64,y:43,icon:1,work:'nyTaxi',open:()=>
    localEmployer(nyJobs.nyTaxi,nyShift,'nyTaxi','Marcus Reed',
      'Efter tjugo år bakom ratten vet jag att den kortaste gatan kan ha den längsta kön. Vill du köra dagens turer?')},
  {name:'Evelyns teater',x:16,y:29,icon:1,work:'nyLight',open:()=>
    localEmployer(nyJobs.nyLight,nyShift,'nyLight','Evelyn Brooks',
      'Jag skriver ner varje ljusbyte i körschemat. Vi börjar med en ensam strålkastare och bygger sedan hela scenbilder.')},
  {name:'Arthurs bokhandel',x:28,y:56,icon:2,quest:'cohenQuest',open:()=>
    localHost('arthurCohen','Arthur Cohen','Jag har samlat böcker om Manhattan i ett halvt sekel. Hjälp mig ordna skyltfönstret i tidsföljd. Två rätt av tre ger 350 kr och 70 XP.',
      [['Ordna historiehyllan · 2 timmar',()=>localQuest('cohenQuest','Arthurs historiehylla')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Isabellas catering',x:81,y:57,icon:2,quest:'riveraQuest',open:()=>
    localHost('isabellaRivera','Isabella Rivera','Min deli levererar lunch till teaterkvarteren. Kan du dubbelkolla dagens beställningar? Två rätt av tre ger 350 kr och 70 XP.',
      [['Förbered leveransen · 2 timmar',()=>localQuest('riveraQuest','Lunch till teatern')]])},
  {name:'Isabellas deli',x:50,y:73,icon:3,open:()=>show('Isabellas deli','<p>Smörgåsar på rågbröd och nygräddade bagels.</p>',[
    ['Pastramimacka · 105 kr',()=>buy('Pastramimacka',105,65,8,1)],['Bagel med färskost · 55 kr',()=>buy('Bagel med färskost',55,40,5,1)]])},
  {name:'Brooklyn Pizza',x:86,y:79,icon:3,open:()=>show('Brooklyn Pizza','<p>En bit direkt ur ugnen.</p>',[
    ['Ostpizza · 60 kr',()=>buy('Ostpizza',60,45,6,1)],['Svamppizza · 80 kr',()=>buy('Svamppizza',80,55,8,1)]])},
  {name:'Manhattan vandrarhem',x:32,y:81,icon:4,open:sleep},
  {name:'JFK Airport',x:90,y:30,icon:6,open:world}
];
function nyPurchase(name,rest){
  return rest?'Manhattan vandrarhem':['Pastramimacka','Bagel med färskost'].includes(name)?'Isabellas deli':'Brooklyn Pizza';
}
function renderNY(){
  const active=s.city==='New York';
  $('map').classList.toggle('nyList',active&&!nyArtReady);
  if(active) renderPlaces(nyPlaces,nyJobs);
}
installPlaces('New York',nyPlaces,renderNY);
