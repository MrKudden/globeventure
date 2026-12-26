const sydneyAssets=['sydney','arrivalSydney','stampSydney','jackWilson','emilyFoster','oliverHayes','rubyMitchell'];
for(const key of sydneyAssets) A[key]='assets/'+key+'.webp';

function sydneyStamp(){
  return `<div class="stamp cityseal"><img class="stampart" src="${A.stampSydney}" alt="Sydneystämpel"></div>`;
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
  ['Sydney Opera House','operaSydney',45,36],['Sydney Harbour Bridge','bridgeSydney',32,14],
  ['Bondi Beach','bondi',78,44],['Royal Botanic Garden','gardenSydney',67,65],
  ['Taronga Zoo','taronga',68,14],['The Rocks','rocksSydney',24,36]
];
const sydneyPlaces=[
  ...sydneySights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Jacks livräddartorn',x:93,y:62,icon:1,work:'lifeguard',open:()=>
    localEmployer(sydneyJobs.lifeguard,sydneyShift,'lifeguard','Jack Wilson',
      'Efter många somrar på Bondi känner jag igen en orolig badgäst på långt håll. Vill du hjälpa mig hålla utkik?')},
  {name:'Emilys djurstation',x:85,y:12,icon:1,work:'keeper',open:()=>
    localEmployer(sydneyJobs.keeper,sydneyShift,'keeper','Emily Foster',
      'Jag börjar varje morgon med en lugn runda bland djuren. På mina faktakort ser du vad var och en behöver.')},
  {name:'Olivers hamnpromenad',x:9,y:48,icon:2,quest:'hayesQuest',open:()=>
    localHost('oliverHayes','Oliver Hayes','Jag forskar om livet vid kajerna. Hjälp mig granska skyltarna till vår historievandring. Två rätt av tre ger 350 kr och 70 XP.',
      [['Granska skyltarna · 2 timmar',()=>localQuest('hayesQuest','Hamnen förr och nu')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Rubys surfträff',x:46,y:73,icon:2,quest:'rubyQuest',open:()=>
    localHost('rubyMitchell','Ruby Mitchell','Jag surfar före öppning och ordnar en strandfrukost för nya surfare. Hjälp mig planera! Två rätt av tre ger 350 kr och 70 XP.',
      [['Ordna strandfrukost · 2 timmar',()=>localQuest('rubyQuest','Rubys strandfrukost')]])},
  {name:'Rubys kafé',x:91,y:29,icon:3,open:()=>show('Rubys kafé','<p>Frukost med havsutsikt.</p>',[
    ['Avokadomacka · 85 kr',()=>buy('Avokadomacka',85,55,8,1)],['Bananbröd · 45 kr',()=>buy('Bananbröd',45,30,5,1)]])},
  {name:'Hamngrillen',x:25,y:59,icon:3,open:()=>show('Hamngrillen','<p>Lunch vid färjeläget.</p>',[
    ['Fiskburgare · 110 kr',()=>buy('Fiskburgare',110,70,10,1)],['Grönsakspaj · 90 kr',()=>buy('Grönsakspaj',90,60,8,1)]])},
  {name:'Sydney vandrarhem',x:10,y:76,icon:4,open:sleep},
  {name:'Sydney Airport',x:75,y:87,icon:6,open:world}
];
function sydneyPurchase(name,rest){
  return rest?'Sydney vandrarhem':['Avokadomacka','Bananbröd'].includes(name)?'Rubys kafé':'Hamngrillen';
}
function renderSydney(){
  const active=s.city==='Sydney';
  $('map').classList.toggle('sydneyMap',active);
  if(active) renderPlaces(sydneyPlaces,sydneyJobs);
}
installPlaces('Sydney',sydneyPlaces,renderSydney);
