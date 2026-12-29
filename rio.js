const rioAssets=['rio','arrivalRio','stampRio','rafaelCosta','beatrizAlmeida','antonioFerreira','camilaSantos'];
for(const key of rioAssets) A[key]='assets/'+key+'.webp';

function rioStamp(){
  const art='<img class="stampart" src="'+A.stampRio+'" alt="Riostämpel">';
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
  ['Kristusstatyn','rioCristo',30,39],['Sockertoppen','rioSugar',82,25],
  ['Copacabana','rioCopa',74,65],['Escadaria Selarón','rioSteps',55,47],
  ['Maracanãstadion','rioStadium',13,15],['Jardim Botânico','rioGarden',11,68]
];
const rioPlaces=[
  ...rioSights.map(([name,key,x,y])=>({name,x,y,icon:0,open:()=>sight(name,key)})),
  {name:'Rafaels sambaskola',x:41,y:16,icon:1,work:'rioSamba',open:()=>
    localEmployer(rioJobs.rioSamba,rioShift,'rioSamba','Rafael Costa',
      'I vår bateria håller surdon pulsen. Jag visar dig mina rytmer ett slag i taget. Vill du spela med oss?')},
  {name:'Beatriz linbanestation',x:92,y:45,icon:1,work:'rioLift',open:()=>
    localEmployer(rioJobs.rioLift,rioShift,'rioLift','Beatriz Almeida',
      'Jag dubbelkollar varje avgång. Hjälp mig hitta rätt kabin för grupperna på övningsstationen.')},
  {name:'Antônios stadsarkiv',x:56,y:25,icon:2,quest:'antonioQuest',open:()=>
    localHost('antonioFerreira','Antônio Ferreira','Sedan jag gick i pension har jag samlat bilder av det gamla Rio. Hjälp mig skriva rätt bildtexter. Två rätt av tre ger 350 kr och 70 XP.',
      [['Ordna bildarkivet · 2 timmar',()=>localQuest('antonioQuest','Antônios bildarkiv')],['Stadsquiz',cityKnowledgeMenu11]])},
  {name:'Camilas marknadsrunda',x:9,y:40,icon:2,quest:'camilaQuest',open:()=>
    localHost('camilaSantos','Camila Santos','Följ med till marknaden och välj råvaror för lunchrusningen! Två rätt av tre ger 350 kr och 70 XP.',
      [['Planera lunchen · 2 timmar',()=>localQuest('camilaQuest','Camilas inköpslista')]])},
  {name:'Camilas gatukök',x:47,y:66,icon:3,open:()=>show('Camilas gatukök','<p>Varm lunch från Camilas grytor.</p>',[
    ['Feijoada · 85 kr',()=>buy('Feijoada',85,70,8,1)],['Tapioka med ost · 50 kr',()=>buy('Tapioka med ost',50,40,5,1)]])},
  {name:'Strandkiosken i Rio',x:75,y:85,icon:3,open:()=>show('Strandkiosken i Rio','<p>En svalkande paus på strandpromenaden.</p>',[
    ['Kokosvatten · 30 kr',()=>buy('Kokosvatten',30,20,8,1)],['Açaískål · 65 kr',()=>buy('Açaískål',65,45,10,1)],kitchen25.offer('Rio')])},
  {name:'Rio vandrarhem',x:35,y:82,icon:4,open:sleep},
  {name:'Galeão flygplats',x:91,y:11,icon:6,open:world}
];
function rioPurchase(name,rest){
  return rest?'Rio vandrarhem':['Feijoada','Tapioka med ost'].includes(name)?'Camilas gatukök':'Strandkiosken i Rio';
}
function renderRio(){
  const active=s.city==='Rio';
  $('map').classList.toggle('rioMap',active);
  if(active) renderPlaces(rioPlaces,rioJobs);
}
installPlaces('Rio',rioPlaces,renderRio);
