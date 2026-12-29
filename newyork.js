const nyAssets=['newyork','arrivalNewYork','stampNewYork','marcusReed','evelynBrooks','arthurCohen','isabellaRivera'];
for(const key of nyAssets) A[key]='assets/'+key+'.webp';

function nyStamp(){
  return `<div class="stamp cityseal"><img class="stampart" src="${A.stampNewYork}" alt="New York-stämpel"></div>`;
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
  ['Frihetsgudinnan','nyLiberty',8,71],['Empire State Building','nyEmpire',44,43],
  ['Central Park','nyPark',47,12],['Times Square','nyTimes',30,22],
  ['Brooklyn Bridge','nyBridge',74,62],['Metropolitan Museum of Art','nyMet',67,17]
];
const nyPlaces=[
  ...nySights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Marcus taxistation',x:62,y:42,icon:1,work:'nyTaxi',open:()=>
    localEmployer(nyJobs.nyTaxi,nyShift,'nyTaxi','Marcus Reed',
      'Efter tjugo år bakom ratten vet jag att den kortaste gatan kan ha den längsta kön. Vill du köra dagens turer?')},
  {name:'Evelyns teater',x:15,y:25,icon:1,work:'nyLight',open:()=>
    localEmployer(nyJobs.nyLight,nyShift,'nyLight','Evelyn Brooks',
      'Jag skriver ner varje ljusbyte i körschemat. Vi börjar med en ensam strålkastare och bygger sedan hela scenbilder.')},
  {name:'Arthurs bokhandel',x:23,y:46,icon:2,quest:'cohenQuest',open:()=>
    localHost('arthurCohen','Arthur Cohen','Jag har samlat böcker om Manhattan i ett halvt sekel. Hjälp mig ordna skyltfönstret i tidsföljd. Två rätt av tre ger 350 kr och 70 XP.',
      [['Ordna historiehyllan · 2 timmar',()=>localQuest('cohenQuest','Arthurs historiehylla')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Isabellas catering',x:39,y:72,icon:2,quest:'riveraQuest',open:()=>
    localHost('isabellaRivera','Isabella Rivera','Min deli levererar lunch till teaterkvarteren. Kan du dubbelkolla dagens beställningar? Två rätt av tre ger 350 kr och 70 XP.',
      [['Förbered leveransen · 2 timmar',()=>localQuest('riveraQuest','Lunch till teatern')]])},
  {name:'Isabellas deli',x:26,y:68,icon:3,open:()=>show('Isabellas deli','<p>Smörgåsar på rågbröd och nygräddade bagels.</p>',[
    ['Pastramimacka · 105 kr',()=>buy('Pastramimacka',105,65,8,1)],['Bagel med färskost · 55 kr',()=>buy('Bagel med färskost',55,40,5,1)],kitchen25.offer('New York')])},
  {name:'Brooklyn Pizza',x:91,y:73,icon:3,open:()=>show('Brooklyn Pizza','<p>En bit direkt ur ugnen.</p>',[
    ['Ostpizza · 60 kr',()=>buy('Ostpizza',60,45,6,1)],['Svamppizza · 80 kr',()=>buy('Svamppizza',80,55,8,1)]])},
  {name:'Manhattan vandrarhem',x:49,y:85,icon:4,open:sleep},
  {name:'JFK Airport',x:91,y:16,icon:6,open:world}
];
function nyPurchase(name,rest){
  return rest?'Manhattan vandrarhem':['Pastramimacka','Bagel med färskost'].includes(name)?'Isabellas deli':'Brooklyn Pizza';
}
function renderNY(){
  const active=s.city==='New York';
  $('map').classList.toggle('nyMap',active);
  if(active) renderPlaces(nyPlaces,nyJobs);
}
installPlaces('New York',nyPlaces,renderNY);
