// Activate after the original WebPs and their offline entries have been verified.
const tokyoArtReady = false;
const tokyoAssets = ['tokyo','arrivalTokyo','stampTokyo','kenji','yuki','haruto','aiko'];
if (tokyoArtReady) for (const id of tokyoAssets) A[id] = 'assets/'+id+'.webp';

function tokyoRoutes(other) {
  const [cost,hours] = {Stockholm:[2400,16],London:[2600,17],Paris:[2500,17],Rom:[2350,16],Kairo:[2100,14]}[other];
  return [['Flyg',cost,hours,26,'✈'],['Flyg med längre byte',cost-650,hours+9,38,'✈']];
}

function tokyoQuest(id,title) {
  if (s[id]) return show(title,'<p>Du har redan slutfört uppdraget.</p>',[]);
  if (!can(0,8)) return;
  quiz(title,banks[id],3,right=>{
    const ok=right>=2;
    tick(2,8);
    if (ok) {s[id]=true;s.xp+=70;s.cash+=350}
    finish(title,{title:ok?'Uppdrag slutfört!':'Försök igen',ok,
      message:ok?'Tack! Du får 350 kr för hjälpen.':'Du behöver två rätt. Kom gärna tillbaka.',
      rows:[['Rätt',right+'/3'],['Belöning',ok?'350 kr':'0 kr'],['Resenärs-XP',ok?'+70':'0']]});
  });
}

function tokyoHost(id,name,line,actions) {
  show(name,(A[id]?pic(id):'')+'<p>'+line+'</p>',actions);
}

const tokyoJobs = {
  sushi:{role:'Sushikock',shift:'Sushiservice',career:'Restaurang',host:'kenji',pay:620},
  rail:{role:'Stationsanställd',shift:'Bagagesortering',career:'Industri',host:'yuki',pay:600}
};

function tokyoEmployer(id,name,line) {
  const {role,shift,career,host,pay}=tokyoJobs[id];
  tokyoHost(host,name,line,[
    [role+' · Ansök',()=>job(role,id,host,pay,career)],
    [shift+' · Minispel',()=>tokyoShift(id)]
  ]);
}

const tokyoSights = [
  ['Sensō-ji','senso',72,18],['Tokyo Skytree','skytree',90,26],
  ['Shibuya Crossing','crossing',14,68],['Meiji Jingū','meiji',17,39],
  ['Kejserliga palatset','kokyo',42,43],['Akihabara','akiba',60,32]
];

// Icons follow the shared atlas legend. Positions are provisional until the map arrives.
const tokyoPlaces = [
  ...tokyoSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Kenjis sushikök',x:52,y:78,icon:1,work:'sushi',open:()=>tokyoEmployer('sushi','Kenji Tanaka',
    'Jag lär ut Edomae-sushi. Vill du söka ett kökspass eller hjälpa mig lägga upp gästernas beställningar?')},
  {name:'Yukis bagageservice',x:56,y:54,icon:1,work:'rail',open:()=>tokyoEmployer('rail','Yuki Nakamura',
    'Välkommen till Tokyo station! Här kan du söka stationsjobb eller öva på att sortera bagage. Koderna gäller vårt övningspass.')},
  {name:'Harutos elektronikbutik',x:55,y:12,icon:2,quest:'harutoQuest',open:()=>tokyoHost('haruto','Haruto Sato',
    'Jag ska bygga en radio och dokumentera elektronikbutikerna i Akihabara. Hjälp mig välja rätt delar. Två rätt av tre ger 350 kr och 70 XP.',
    [['På komponentjakt · 2 timmar',()=>tokyoQuest('harutoQuest','Harutos komponentjakt')]])},
  {name:'Aikos kulturvandring',x:75,y:41,icon:2,quest:'aikoQuest',open:()=>tokyoHost('aiko','Aiko Mori',
    'Följ med från Asakusas portar till en traditionell tesalong. Två rätt av tre ger 350 kr och 70 XP.',
    [['Följ med · 2 timmar',()=>tokyoQuest('aikoQuest','Aikos kulturvandring')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Tsukijis matstånd',x:70,y:72,icon:3,open:()=>show('Tsukijis matstånd','<p>Välj något från disken.</p>',[
    ['Onigiri · 35 kr',()=>buy('Onigiri',35,25,5,1)],['Sushibricka · 110 kr',()=>buy('Sushibricka',110,70,10,1)]])},
  {name:'Harajukus tehus',x:30,y:56,icon:3,open:()=>show('Harajukus tehus','<p>Ta en paus bland teburkarna.</p>',[
    ['Matcha · 30 kr',()=>buy('Matcha',30,12,12,1)],['Taiyaki · 45 kr',()=>buy('Taiyaki',45,30,5,1)]])},
  {name:'Tokyo vandrarhem',x:34,y:19,icon:4,open:sleep},
  {name:'Haneda flygplats',x:87,y:84,icon:6,open:world}
];

function tokyoPurchase(name,rest) {
  if(rest) return 'Tokyo vandrarhem';
  return ['Onigiri','Sushibricka'].includes(name)?'Tsukijis matstånd':'Harajukus tehus';
}

function renderTokyo() {
  const active=s.city==='Tokyo';
  $('map').classList.toggle('tokyoList',active&&!tokyoArtReady);
  if(!active) return;
  for(const place of tokyoPlaces) {
    const {name,quest,work,button}=place;
    const done=s.visits.includes(name)||(quest&&s[quest]);
    const worked=s.used.includes(name)||(work&&Object.keys(s.jobs).some(k=>
      k.startsWith(tokyoJobs[work].role)||k.startsWith(tokyoJobs[work].shift)));
    const status=done?'done':worked?'worked':s.seen.includes(name)?'seen':'new';
    button.dataset.status=status;
    button.dataset.mark=done?'✓':worked?'↻':'•';
    const label={done:'Slutfört',worked:'Aktivitet utförd',seen:'Besökt',new:'Obesökt'}[status];
    button.querySelector('span').textContent=name+' · '+label;
    button.setAttribute('aria-label',name+' · '+label);
  }
}

for(const place of tokyoPlaces) {
  const {name,icon,open,x,y}=place;
  const b=place.button=document.createElement('button');
  b.className='pin';
  b.dataset.city='Tokyo';
  b.dataset.place=name;
  b.style.cssText=`display:none;left:${x}%;top:${y}%`;
  b.innerHTML=`<img alt="" src="${A['i'+icon]}"><span></span>`;
  b.onclick=()=>{
    if(s.ended) return passport();
    if(!s.seen.includes(name)) s.seen.push(name);
    renderTokyo();
    save();
    open();
  };
  $('map').append(b);
}
