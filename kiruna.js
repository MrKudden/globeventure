const kirunaAssets=['kiruna','arrivalKiruna','stampKiruna','lennartBergstrom','elinLundqvist','anneKiruna','viktorNilsson'];
const kirunaArtReady=false;
if(kirunaArtReady) for(const key of kirunaAssets) A[key]='assets/'+key+'.webp';

function tourProgress(){
  const required=destinations.filter(([n])=>n!=='Kiruna');
  const count=required.filter(([n])=>s.cities.includes(n)).length;
  return count+'/'+required.length+(count===required.length?' · Jorden runt klar!':'')+
    (s.cities.includes('Kiruna')?' + Kiruna (bonus)':'');
}
function kirunaStamp(){
  const stamp=A.stampKiruna?'<img class="stampart" src="'+A.stampKiruna+'" alt="Kiruna">':
    `<svg role="img" aria-label="Kiruna, Sverige" viewBox="0 0 210 140" style="color:${country09.Stockholm[1]}">
    <g fill="none" stroke="currentColor" stroke-width="3">
    <rect x="5" y="6" width="200" height="128" rx="6"/><rect x="10" y="11" width="190" height="118" rx="4" stroke-width="1"/>
    <path d="M22 40Q60 5 97 36T188 24M22 49Q57 16 97 45T188 33M15 90L59 48L96 85L118 66L143 90M42 65L56 61L63 70L70 60M16 91H194M144 90L157 53H173L186 90M150 73L179 72M155 58L177 83M174 58L149 84"/>
    </g><text x="105" y="118" text-anchor="middle" fill="currentColor" font-size="21" font-weight="bold">KIRUNA · SE</text></svg>`;
  return '<div class="stamp cityseal">'+stamp+'</div>';
}
function kirunaRoutes(other){
  if(other==='Stockholm')return [
    ['Nattåg via Boden · sittplats',595,15,22,'🚆'],
    ['Nattåg via Boden · liggplats',895,15,8,'🚆'],
    ['Flyg',1190,2,12,'✈']];
  const [price,hours]={London:[1350,6],Paris:[1450,7],Rom:[1590,8],Kairo:[2100,11],
    Tokyo:[3100,19],Bangkok:[2950,18],Sydney:[3900,30],'New York':[2450,14],Rio:[3050,21]}[other];
  return [['Flyg med byte',price,hours,20,'✈'],['Flyg med längre byte',price-320,hours+6,30,'✈']];
}
const kirunaJobs={
  ore:{role:'Gruvarbetare',shift:'Gruvan',career:'Industri',host:'lennartBergstrom',pay:650},
  carving:{role:'Isskulptör',shift:'Isateljén',career:'Kultur',host:'elinLundqvist',pay:620}
};
const kirunaSights=[
  ['Kirunagruvan','kMine',14,54],['ICEHOTEL i Jukkasjärvi','kHotel',84,30],
  ['Kiruna kyrka','kChurch',33,38],['Stadshuset Kristallen','kHall',51,48],
  ['Esrange Space Center','kSpace',65,14],['Abisko och norrskenet','kAbisko',12,15]
];
const kirunaPlaces=[
  ...kirunaSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Malmtransporten',x:18,y:79,icon:1,work:'ore',open:()=>
    localEmployer(kirunaJobs.ore,kirunaShift,'ore','Lennart Bergström',
      'Här dubbelkollar vi växlarna före varje körning. Vi börjar med en vagn i simulatorn.')},
  {name:'ICEHOTELs isateljé',x:89,y:56,icon:1,work:'carving',open:()=>
    localEmployer(kirunaJobs.carving,kirunaShift,'carving','Elin Lundqvist',
      'Jag studerar mellanrummen lika noga som själva isen. Vill du prova att forma en silhuett?')},
  {name:'Ánnes kulturvandring',x:34,y:63,icon:2,quest:'anneQuest',open:()=>
    localHost('anneKiruna','Ánne','Jag arbetar med samiska ortnamn och berättelser här i kommunen. Hjälp mig granska skyltarna för min nästa vandring. Två rätt av tre ger 350 kr och 70 XP.',
      [['Granska skyltar · 2 timmar',()=>localQuest('anneQuest','Ánnes skyltar')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Viktors fotoplats',x:37,y:14,icon:2,quest:'viktorQuest',open:()=>
    localHost('viktorNilsson','Viktor Nilsson','Vilken klar kväll! Hjälp mig planera en fotografering under stjärnorna. Två rätt av tre ger 350 kr och 70 XP.',
      [['Planera fototuren · 2 timmar',()=>localQuest('viktorQuest','Viktors fototur')]])},
  {name:'Fjällköket',x:54,y:76,icon:3,open:()=>show('Fjällköket','<p>Värm dig efter turen.</p>',[
    ['Svampsoppa · 85 kr',()=>buy('Svampsoppa',85,70,8,1)],['Potatispalt · 75 kr',()=>buy('Potatispalt',75,60,5,1)]])},
  {name:'Norrskensfiket',x:69,y:43,icon:3,open:()=>show('Norrskensfiket','<p>En paus vid brasan.</p>',[
    ['Varm choklad · 30 kr',()=>buy('Varm choklad',30,20,8,1)],['Hjortronvåffla · 65 kr',()=>buy('Hjortronvåffla',65,45,10,1)]])},
  {name:'Kiruna vandrarhem',x:72,y:69,icon:4,open:sleep},
  {name:'Kiruna resecentrum',x:88,y:84,icon:6,open:world}
];
function kirunaPurchase(name,rest){
  return rest?'Kiruna vandrarhem':['Svampsoppa','Potatispalt'].includes(name)?'Fjällköket':'Norrskensfiket';
}
function renderKiruna(){
  const active=s.city==='Kiruna';
  $('map').classList.toggle('kirunaList',active&&!kirunaArtReady);
  if(active) renderPlaces(kirunaPlaces,kirunaJobs);
}
installPlaces('Kiruna',kirunaPlaces,renderKiruna);
