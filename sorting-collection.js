// Artwork is decorative. Pick it once at spawn so dragging and retries keep the same image.
function sortingArt(name,variant){
  return 'assets/sorting/'+name+(variant===1?'':'-'+variant)+'.webp';
}
function freightArt(rail){
  return sortingArt(rail?'suitcase':'parcel',1+Math.floor(Math.random()*3));
}
const postalBins=[
  {id:'LDN',label:'London'},
  {id:'UK',label:'Övriga UK'},
  {id:'INT',label:'Utland'}
];
function londonPost(){
  sortingIntro(false);
}
function baggageIntro(){
  sortingIntro(true);
}
function sortingIntro(rail){
  const job=rail?tokyoJobs.rail.shift:'Postterminalen';
  const key=job+Math.floor(s.time/24);
  if(rail&&s.jobs[key])return show(job,'<p>Dagens pass är klart. Kom tillbaka i morgon.</p>',[]);
  const record=rail?job:'parcel';
  const rules=rail?
    'Dra varje väska till facket med samma stad och kod. Saknas en uppgift går väskan till Manuell kontroll. Vid fel får du ett nytt försök. 25 kr och 5 XP per rätt. Sex rätt i följd från start ger 100 kr extra.':
    'Dra paketen till facket med samma kod. LDN gäller London, UK övriga Storbritannien och INT utland. Du får 25 kr per paket och 50 kr extra för minst tio rätt utan felsortering.';
  show(rail?job:'Raj Patel',pic(rail?'yuki':'raj')+
    `<p>${rules}</p><p>Bandet ökar farten. Var femte rätt i följd ger 5 kr extra. Fel och missar bryter serien.</p>
    <p>45 s · 4 timmar · 20 energi · Ingen lön vid avbrott</p>
    <b>Rekord · ${s.records[record]||0} rätt · ${s.records[record+'Combo']||0} i rad</b>`,
    [[rail?'Börja passet':'Börja sortera',()=>{if(can(0,20))terminalShift(rail,key,record)}]]);
}

function railManifest(){
  const [a,b]=shuffleItems(['Kyoto','Osaka','Nagoya','Sendai','Niigata']);
  const n=1+Math.floor(Math.random()*8);
  const routes=[[a,'A'+n],[a,'A'+(n+1)],[b,'A'+n]].map(([city,code])=>({id:code+'-'+city,label:city,code}));
  const manual={id:'manual',label:'Manuell',code:'kontroll'};
  const sequence=[...shuffleItems([...routes]),{id:'manual',label:a,code:'Kod saknas'},
    routes[1],{id:'manual',label:'Stad saknas',code:routes[0].code}];
  return {types:[...routes,manual],sequence};
}

function terminalShift(rail,key,record){
  const {types,sequence}=rail?railManifest():{types:postalBins};

  const racks=shuffleItems([1,2,3]);
  const rack=i=>sortingArt(rail?'baggage-bin':'postal-bin',racks[i%3]);
  const title=rail?'Tokyo station':'Postterminalen';
  for(const t of sequence||[])t.ariaLabel=t.label+" "+t.code;
  const tag=t=>rail?`<span>${t.label}</span><b>${t.code}</b>`:`<b>${t.id}</b>`;
  show(title,`<section class="harbour23 terminal23 ${rail?'rail23':'post23'}">
    <header><strong>${title}</strong><span class="time23"><b data-stat="seconds"></b> s</span>
      <span><b data-stat="good"></b> rätt</span><span><b data-stat="bad"></b> fel</span>
      <span><b data-stat="miss"></b> missade</span><span class="combo23"><b data-stat="streak"></b> i rad</span></header>
    <div class="quay23"><span>Rekord · ${s.records[record]||0}</span><output aria-live="polite"></output></div>
    <div class="machine23"><div data-belt></div></div>
    <div class="racks23">${types.map((t,i)=>`<div data-bin="${t.id}" style="--art:url(${rack(i)})"><div class="sign23">${tag(t)}${rail?'':'<span>'+t.label+'</span>'}</div></div>`).join('')}</div>
  </section>`,[]);
  const root=$('body').firstElementChild,output=root.querySelector('output');
  let combo=0,fade,firstSix=false;
  runConveyor({root,types,sequence,attempts:rail?2:1,
    ...(rail?{speed:tokyoSpeed,interval:tokyoDelay}:{}),
    renderItem:t=>`<div class="freight23" style="--art:url(${freightArt(rail)})"><div>${tag(t)}</div></div>`,
    onChange(score,event,bin){
      root.querySelectorAll('[data-stat]').forEach(el=>el.textContent=score[el.dataset.stat]);
      root.classList.toggle('closing23',score.seconds<=10);
      if(event==='start'||event==='clock')return;
      const correct=event==='good',reward=correct&&score.streak%5===0;
      if(reward)combo+=5;
      if(rail&&score.good===6&&score.streak===6&&!score.bad&&!score.miss)firstSix=true;
      if(bin)sound12.effect(correct?'sort':'wrong');
      output.className=correct?'good':'bad';
      output.textContent=reward?'★ Kombobonus +5 kr':correct?'✓ +25 kr':
        event==='retry'?'Fel · ett försök kvar':bin?'Fel fack':'Missad';
      clearTimeout(fade);
      fade=setTimeout(()=>output.textContent='',900);
    },
    onFinish({good,bad,miss,best}){
      clearTimeout(fade);
      if(rail){
        if(s.jobs[key])return;
        s.jobs[key]=true;
      }else s.used.push('Postterminalen');
      const bonus=rail?(firstSix?100:0):(good>=10&&!bad?50:0);
      const wage=good*25+bonus+combo,xp=good*5;
      tick(4,20);
      s.cash+=wage;s.earned+=wage;s.xp+=xp;
      s.career.Industri=(s.career.Industri||0)+xp;
      const high=good>(s.records[record]||0);
      s.records[record]=Math.max(good,s.records[record]||0);
      s.records[record+'Combo']=Math.max(best,s.records[record+'Combo']||0);
      finish(title+' · '+wage+' kr',{title:'Passet är klart!',ok:good>0,
        message:rail?'Yuki: Tack för hjälpen på stationen!':'Raj: Tack för hjälpen med posten!',
        rows:[['Rätt sorterade',good+(high?' · Nytt rekord!':'')],['Felaktiga släpp',bad],
          ['Missade',miss],['Längsta serie',best],['Prestationsbonus',bonus+' kr'],
          ['Kombobonus',combo+' kr'],['Lön totalt','+'+wage+' kr'],['Yrkes-XP','+'+xp]]});
    }
  });
}
