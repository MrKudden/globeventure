// Enable only after the seven local originals and their offline cache entries are reviewed.
const cairoArtReady = false;
const cairoArt = ['cairo','arrivalCairo','stampCairo','nadia','omar','salma','youssef'];
if (cairoArtReady) for (const id of cairoArt) A[id] = 'assets/'+id+'.webp';

function cairoRoutes(other) {
  const [fare,hours] = {Stockholm:[1350,7],London:[1250,7],Paris:[1100,6],Rom:[850,5]}[other];
  return [['Direktflyg',fare,hours,14,'✈'],['Flyg med byte',fare-300,hours+6,24,'✈']];
}

function cairoQuest(key,title) {
  if (s[key]) return show(title,'<p>Du har redan slutfört uppdraget.</p>',[]);
  if (!can(0,8)) return;
  quiz(title,banks[key],3,r=>{
    tick(2,8);
    const ok = r>=2;
    if (ok) {s[key]=true;s.xp+=70;s.cash+=350}
    finish(title,{title:ok?'Uppdrag slutfört!':'Försök igen',ok,
      message:ok?'Tack för hjälpen!':'Du behöver minst två rätt. Du får gärna försöka igen.',
      rows:[['Rätta svar',r+'/3'],['Belöning',ok?'350 kr':'0 kr'],['Resenärs-XP',ok?'+70':'0']]});
  });
}

function cairoHost(id,name,line,actions) {
  show(name,(cairoArtReady?pic(id):'')+'<p>'+line+'</p>',actions);
}

const cairoPlaces = [
  ['Gizas pyramider',10,49,0,()=>sight('Gizas pyramider','giza')],
  ['Sfinxen',19,72,0,()=>sight('Sfinxen','sphinx')],
  ['Egyptiska museet',46,37,0,()=>sight('Egyptiska museet','tahrir')],
  ['Kairos citadell',80,78,0,()=>sight('Kairos citadell','citadel')],
  ['Khan el-Khalili',71,30,0,()=>sight('Khan el-Khalili','khan')],
  ['Al-Azhar-moskén',78,48,0,()=>sight('Al-Azhar-moskén','azhar')],
  ['Nadias museiverkstad',51,56,3,()=>cairoHost('nadia','Nadia Hassan',
    'Jag är konservator. Vi har fått in skärvor från en utgrävning. Hjälp mig med katalogen eller träna på att passa ihop fyndkopior.',[
      ['Museijobb',()=>job('Fyndassistent','cairoMuseum','nadia',520,'Konservering')],
      ['Restaurera fynd',()=>cairoShift(true)]
    ]),['Fyndassistent','Fyndrestaurering']],
  ['Omars basarstånd',62,17,3,()=>cairoHost('omar','Omar Farouk',
    'Min familj säljer lyktor och textilier. Jag behöver en säljare och någon som kan packa dagens beställningar.',[
      ['Basarjobb',()=>job('Basarsäljare','cairoMarket','omar',480,'Handel')],
      ['Packa kundorder',()=>cairoShift(false)]
    ]),['Basarsäljare','Basarbeställningar']],
  ['Salmas flodtur',32,29,2,()=>cairoHost('salma','Salma Amin',
    'Jag guidar längs Nilen. Hjälp mig planera nästa tur eller testa vad du vet om Kairo.',[
      ['Planera flodturen · 2 timmar',()=>cairoQuest('nileGuide','Flodguidens uppdrag')],
      ['Stadsquiz',cityKnowledgeMenu11]
    ]),null,'nileGuide'],
  ['Youssefs kök',64,66,2,()=>cairoHost('youssef','Youssef Adel',
    'Jag lagar koshari efter min mormors recept. Vill du smaka eller hjälpa mig ordna en matvandring?',[
      ['Koshari · 75 kr',()=>buy('Koshari',75,60,8,1)],
      ['Planera matvandringen · 2 timmar',()=>cairoQuest('foodTrail','Matvandringen')]
    ]),null,'foodTrail'],
  ['Nilkaféet',39,76,3,()=>show('Nilkaféet','<p>Ta en paus vid vattnet.</p>',[
    ['Karkadé · 20 kr',()=>buy('Karkadé',20,12,8,1)],
    ['Taameya · 45 kr',()=>buy('Taameya',45,35,5,1)]
  ])],
  ['Kairo vandrarhem',49,15,4,sleep],
  ['Kairos flygplats',90,16,6,world]
];

function renderCairo() {
  const active = s.city==='Kairo';
  const list = active && !cairoArtReady;
  $('map').classList.toggle('cairoList',list);
  if (!active) return;
  if (cairoArtReady) $('city').src=A.cairo;
  else $('city').removeAttribute('src');
  for (const [name,,,,,jobs,quest] of cairoPlaces) {
    const b = document.querySelector(`.pin[data-place="${name}"]`);
    const done = s.visits.includes(name) || s[quest];
    const worked = s.used.includes(name) || jobs?.some(prefix=>Object.keys(s.jobs).some(k=>k.startsWith(prefix)));
    b.dataset.status = done?'done':worked?'worked':s.seen.includes(name)?'seen':'new';
    b.dataset.mark = done?'✓':worked?'↻':'•';
    const label = {done:'Slutfört',worked:'Aktivitet utförd',seen:'Besökt',new:'Obesökt'}[b.dataset.status];
    b.querySelector('span').textContent=name+' · '+label;
    b.setAttribute('aria-label',name+' · '+label);
  }
}

for (const [name,x,y,icon,action] of cairoPlaces) {
  const b=document.createElement('button');
  b.className='pin';
  b.dataset.city='Kairo';
  b.dataset.place=name;
  b.style.cssText=`display:none;left:${x}%;top:${y}%`;
  b.innerHTML=`<img alt="" src="${A['i'+icon]}"><span></span>`;
  b.onclick=()=>{
    if (s.ended) return passport();
    if (!s.seen.includes(name)) s.seen.push(name);
    renderCairo();
    save();
    action();
  };
  $('map').append(b);
}
