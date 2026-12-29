const tokyoAssets = ['tokyo','arrivalTokyo','stampTokyo','kenji','yuki','haruto','aiko'];
for (const id of tokyoAssets) A[id] = 'assets/'+id+'.webp';

function tokyoRoutes(other) {
  const [cost,hours] = {Stockholm:[2400,16],London:[2600,17],Paris:[2500,17],Rom:[2350,16],Kairo:[2100,14]}[other];
  return [['Flyg',cost,hours,26,'✈'],['Flyg med längre byte',cost-650,hours+9,38,'✈']];
}

const tokyoJobs = {
  sushi:{role:'Sushikock',shift:'Sushiservice',career:'Restaurang',host:'kenji',pay:620},
  rail:{role:'Stationsanställd',shift:'Bagagesortering',career:'Industri',host:'yuki',pay:600}
};

const tokyoSights = [
  ['Sensō-ji','senso',82,20],['Tokyo Skytree','skytree',93,34],
  ['Shibuya Crossing','crossing',15,62],['Meiji Jingū','meiji',14,24],
  ['Kejserliga palatset','kokyo',41,32],['Akihabara','akiba',62,25]
];

// Icons follow the shared atlas legend. Coordinates are percentages of the 1400 × 788 original.
const tokyoPlaces = [
  ...tokyoSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Kenjis sushikök',x:10,y:86,icon:1,work:'sushi',open:()=>tokyoEmployer('sushi','Kenji Tanaka',
    'Jag lär ut Edomae-sushi. Vill du söka ett kökspass eller hjälpa mig lägga upp gästernas beställningar?')},
  {name:'Yukis bagageservice',x:51,y:58,icon:1,work:'rail',open:()=>tokyoEmployer('rail','Yuki Nakamura',
    'Välkommen till Tokyo station! Här kan du söka stationsjobb eller öva på att sortera bagage. Koderna gäller vårt övningspass.')},
  {name:'Harutos elektronikbutik',x:70,y:43,icon:2,quest:'harutoQuest',open:()=>localHost('haruto','Haruto Sato',
    'Jag ska bygga en radio och dokumentera elektronikbutikerna i Akihabara. Hjälp mig välja rätt delar. Två rätt av tre ger 350 kr och 70 XP.',
    [['På komponentjakt · 2 timmar',()=>localQuest('harutoQuest','Harutos komponentjakt')]])},
  {name:'Aikos kulturvandring',x:26,y:42,icon:2,quest:'aikoQuest',open:()=>localHost('aiko','Aiko Mori',
    'Följ med från Asakusas portar till en traditionell tesalong. Två rätt av tre ger 350 kr och 70 XP.',
    [['Följ med · 2 timmar',()=>localQuest('aikoQuest','Aikos kulturvandring')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Tsukijis matstånd',x:74,y:66,icon:3,open:()=>show('Tsukijis matstånd','<p>Välj något från disken.</p>',[
    ['Onigiri · 35 kr',()=>buy('Onigiri',35,25,5,1)],['Sushibricka · 110 kr',()=>buy('Sushibricka',110,70,10,1)]])},
  {name:'Harajukus tehus',x:33,y:81,icon:3,open:()=>show('Harajukus tehus','<p>Ta en paus bland teburkarna.</p>',[
    ['Matcha · 30 kr',()=>buy('Matcha',30,12,12,1)],['Taiyaki · 45 kr',()=>buy('Taiyaki',45,30,5,1)]])},
  {name:'Tokyo vandrarhem',x:51,y:84,icon:4,open:sleep},
  {name:'Haneda flygplats',x:87,y:84,icon:6,open:world}
];

function tokyoPurchase(name,rest) {
  if(rest) return 'Tokyo vandrarhem';
  return ['Onigiri','Sushibricka'].includes(name)?'Tsukijis matstånd':'Harajukus tehus';
}

function tokyoEmployer(id,name,line) {
  localEmployer(tokyoJobs[id],tokyoShift,id,name,line);
  if(id==='sushi'){
    const [label,action]=kitchen25.offer('Tokyo');
    const button=document.createElement('button');
    button.textContent=label;button.onclick=action;$('choices').append(button);
  }
}

function renderTokyo() {
  const active=s.city==='Tokyo';
  $('map').classList.toggle('tokyoMap',active);
  if(active) renderPlaces(tokyoPlaces,tokyoJobs);
}
installPlaces('Tokyo',tokyoPlaces,renderTokyo);
