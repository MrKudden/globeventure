const rioArtReady=false;
const rioAssets=['rio','arrivalRio','stampRio','rafaelCosta','beatrizAlmeida','antonioFerreira','camilaSantos'];
if(rioArtReady) for(const key of rioAssets) A[key]='assets/'+key+'.webp';

function rioStamp(){
  const art=A.stampRio?'<img class="stampart" src="'+A.stampRio+'" alt="Riostämpel">':
    `<svg role="img" aria-label="Rio de Janeiro, Brasilien" viewBox="0 0 210 140" style="color:#006848">
    <g stroke="currentColor" fill="none"><ellipse cx="105" cy="70" rx="100" ry="64" stroke-width="3"/><ellipse cx="105" cy="70" rx="95" ry="59"/></g>
    <g fill="currentColor">
      <path d="M25 92Q46 83 63 77H95L110 93Q120 89 128 63Q137 39 150 54Q158 63 162 82L183 95H29Z"/>
      <circle cx="79" cy="41" r="6"/><path d="M38 46L79 48L120 46V51L88 57L91 79H67L70 57L38 51Z"/>
      <path d="M41 100Q55 95 70 100T100 100T130 100T160 100" fill="none" stroke="currentColor" stroke-width="2"/>
      <g text-anchor="middle" font-family="serif" font-weight="bold"><text x="105" y="31" font-size="13">RIO DE JANEIRO</text><text x="105" y="121" font-size="14">BRASIL</text></g>
    </g></svg>`;
  return '<div class="stamp cityseal">'+art+'</div>';
}
function rioRoutes(other){
  const [cost,hours]={Stockholm:[2400,16],London:[2150,12],Paris:[2100,12],Rom:[2200,12],
    Kairo:[2600,18],Tokyo:[3450,27],Bangkok:[3250,25],Sydney:[3050,21],'New York':[1850,10]}[other];
  return [['Flyg',cost,hours,20,'✈'],['Flyg med längre byte',cost-450,hours+7,30,'✈']];
}
const rioJobs={
  rioSamba:{role:'Slagverkare',shift:'Sambaskolan',career:'Kultur',host:'rafaelCosta',pay:610},
  rioLift:{role:'Linbaneoperatör',shift:'Linbanan',career:'Industri',host:'beatrizAlmeida',pay:640}
};
const rioSights=[
  ['Kristusstatyn','rioCristo',38,42],['Sockertoppen','rioSugar',85,49],
  ['Copacabana','rioCopa',63,83],['Escadaria Selarón','rioSteps',57,31],
  ['Maracanãstadion','rioStadium',18,19],['Jardim Botânico','rioGarden',20,63]
];
const rioPlaces=[
  ...rioSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Rafaels sambaskola',x:38,y:16,icon:1,work:'rioSamba',open:()=>
    localEmployer(rioJobs.rioSamba,rioShift,'rioSamba','Rafael Costa',
      'I vår bateria håller surdon pulsen. Jag visar dig mina rytmer ett slag i taget. Vill du spela med oss?')},
  {name:'Beatriz linbanestation',x:72,y:60,icon:1,work:'rioLift',open:()=>
    localEmployer(rioJobs.rioLift,rioShift,'rioLift','Beatriz Almeida',
      'Jag dubbelkollar varje avgång. Hjälp mig hitta rätt kabin för grupperna på övningsstationen.')},
  {name:'Antônios stadsarkiv',x:74,y:20,icon:2,quest:'antonioQuest',open:()=>
    localHost('antonioFerreira','Antônio Ferreira','Sedan jag gick i pension har jag samlat bilder av det gamla Rio. Hjälp mig skriva rätt bildtexter. Två rätt av tre ger 350 kr och 70 XP.',
      [['Ordna bildarkivet · 2 timmar',()=>localQuest('antonioQuest','Antônios bildarkiv')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Camilas marknadsrunda',x:12,y:41,icon:2,quest:'camilaQuest',open:()=>
    localHost('camilaSantos','Camila Santos','Följ med till marknaden och välj råvaror för lunchrusningen! Två rätt av tre ger 350 kr och 70 XP.',
      [['Planera lunchen · 2 timmar',()=>localQuest('camilaQuest','Camilas inköpslista')]])},
  {name:'Camilas gatukök',x:54,y:55,icon:3,open:()=>show('Camilas gatukök','<p>Varm lunch från Camilas grytor.</p>',[
    ['Feijoada · 85 kr',()=>buy('Feijoada',85,70,8,1)],['Tapioka med ost · 50 kr',()=>buy('Tapioka med ost',50,40,5,1)]])},
  {name:'Strandkiosken i Rio',x:84,y:78,icon:3,open:()=>show('Strandkiosken i Rio','<p>En svalkande paus på strandpromenaden.</p>',[
    ['Kokosvatten · 30 kr',()=>buy('Kokosvatten',30,20,8,1)],['Açaískål · 65 kr',()=>buy('Açaískål',65,45,10,1)]])},
  {name:'Rio vandrarhem',x:39,y:78,icon:4,open:sleep},
  {name:'Galeão flygplats',x:91,y:15,icon:6,open:world}
];
function rioPurchase(name,rest){
  return rest?'Rio vandrarhem':['Feijoada','Tapioka med ost'].includes(name)?'Camilas gatukök':'Strandkiosken i Rio';
}
function renderRio(){
  const active=s.city==='Rio';
  $('map').classList.toggle('rioList',active&&!rioArtReady);
  if(active) renderPlaces(rioPlaces,rioJobs);
}
installPlaces('Rio',rioPlaces,renderRio);
