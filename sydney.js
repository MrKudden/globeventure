const sydneyArtReady=false;
const sydneyAssets=['sydney','arrivalSydney','stampSydney','jackWilson','emilyFoster','oliverHayes','rubyMitchell'];
if(sydneyArtReady) for(const key of sydneyAssets) A[key]='assets/'+key+'.webp';

function sydneyStamp(){
  const art=A.stampSydney?'<img class="stampart" src="'+A.stampSydney+'" alt="Sydneystämpel">':
    `<svg role="img" aria-label="Sydney, Australien" viewBox="0 0 210 140" style="color:#00857e">
      <g fill="none" stroke="currentColor" stroke-width="3">
        <ellipse cx="105" cy="70" rx="100" ry="64"/><ellipse cx="105" cy="70" rx="95" ry="59" stroke-width="1"/>
        <path d="M25 79H137M34 79Q78 5 124 79M34 79Q78 23 124 79M50 60V79M66 51V79M82 49V79M98 54V79"/>
        <path fill="#fff8e4" d="M99 95Q93 78 79 65Q107 66 125 95ZM125 95Q123 65 108 43Q149 58 152 95ZM152 95Q156 73 183 66L170 95Z"/>
        <path d="M37 101H171M49 90H84"/>
      </g><g text-anchor="middle" fill="currentColor" font-family="serif" font-weight="bold">
      <text x="105" y="34" font-size="18">SYDNEY</text><text x="105" y="119" font-size="14">AUSTRALIA</text></g></svg>`;
  return '<div class="stamp cityseal">'+art+'</div>';
}

function sydneyRoutes(other){
  const [cost,hours]={Stockholm:[3100,24],London:[3200,23],Paris:[3150,23],Rom:[3000,22],
    Kairo:[2700,20],Tokyo:[1850,10],Bangkok:[1650,10]}[other];
  return [['Flyg',cost,hours,20,'✈'],['Flyg med längre byte',cost-450,hours+7,30,'✈']];
}

const sydneyJobs={
  lifeguard:{role:'Livräddare',shift:'Strandbevakning',career:'Industri',host:'jackWilson',pay:640},
  keeper:{role:'Djurvårdare',shift:'Djurvård',career:'Konservering',host:'emilyFoster',pay:600}
};
const sydneySights=[
  ['Sydney Opera House','operaSydney',52,36],['Sydney Harbour Bridge','bridgeSydney',33,21],
  ['Bondi Beach','bondi',89,60],['Royal Botanic Garden','gardenSydney',65,51],
  ['Taronga Zoo','taronga',76,18],['The Rocks','rocksSydney',29,44]
];
const sydneyPlaces=[
  ...sydneySights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Jacks livräddartorn',x:88,y:84,icon:1,work:'lifeguard',open:()=>
    localEmployer(sydneyJobs.lifeguard,sydneyShift,'lifeguard','Jack Wilson',
      'Efter många somrar på Bondi känner jag igen en orolig badgäst på långt håll. Vill du hjälpa mig hålla utkik?')},
  {name:'Emilys djurstation',x:90,y:31,icon:1,work:'keeper',open:()=>
    localEmployer(sydneyJobs.keeper,sydneyShift,'keeper','Emily Foster',
      'Jag börjar varje morgon med en lugn runda bland djuren. På mina faktakort ser du vad var och en behöver.')},
  {name:'Olivers hamnpromenad',x:13,y:31,icon:2,quest:'hayesQuest',open:()=>
    localHost('oliverHayes','Oliver Hayes','Jag forskar om livet vid kajerna. Hjälp mig granska skyltarna till vår historievandring. Två rätt av tre ger 350 kr och 70 XP.',
      [['Granska skyltarna · 2 timmar',()=>localQuest('hayesQuest','Hamnen förr och nu')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Rubys surfträff',x:72,y:73,icon:2,quest:'rubyQuest',open:()=>
    localHost('rubyMitchell','Ruby Mitchell','Jag surfar före öppning och ordnar en strandfrukost för nya surfare. Hjälp mig planera! Två rätt av tre ger 350 kr och 70 XP.',
      [['Ordna strandfrukost · 2 timmar',()=>localQuest('rubyQuest','Rubys strandfrukost')]])},
  {name:'Rubys kafé',x:55,y:82,icon:3,open:()=>show('Rubys kafé','<p>Frukost med havsutsikt.</p>',[
    ['Avokadomacka · 85 kr',()=>buy('Avokadomacka',85,55,8,1)],['Bananbröd · 45 kr',()=>buy('Bananbröd',45,30,5,1)]])},
  {name:'Hamngrillen',x:45,y:59,icon:3,open:()=>show('Hamngrillen','<p>Lunch vid färjeläget.</p>',[
    ['Fiskburgare · 110 kr',()=>buy('Fiskburgare',110,70,10,1)],['Grönsakspaj · 90 kr',()=>buy('Grönsakspaj',90,60,8,1)]])},
  {name:'Sydney vandrarhem',x:20,y:66,icon:4,open:sleep},
  {name:'Sydney Airport',x:34,y:86,icon:6,open:world}
];
function sydneyPurchase(name,rest){
  return rest?'Sydney vandrarhem':['Avokadomacka','Bananbröd'].includes(name)?'Rubys kafé':'Hamngrillen';
}
function renderSydney(){
  const active=s.city==='Sydney';
  $('map').classList.toggle('sydneyList',active&&!sydneyArtReady);
  if(active) renderPlaces(sydneyPlaces,sydneyJobs);
}
installPlaces('Sydney',sydneyPlaces,renderSydney);
