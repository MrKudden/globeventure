const fishTypes=[
  {id:'salmon',label:'Lax'},
  {id:'cod',label:'Torsk'},
  {id:'herring',label:'Sill'}
];
const fishArt=type=>`<img draggable="false" alt="" src="assets/sorting/${type.id}.webp">`;
function port(){
  show('Mats Sjöberg',pic('mats')+`
    <p>Dra fisken från bandet till lådan med samma fisk. Du har 45 sekunder. Bandet går allt snabbare.</p>
    <div class="catchGuide">${fishTypes.map(t=>`<span>${fishArt(t)}${t.label}</span>`).join('')}</div>
    <p>25 kr per rätt. Var femte rätt i följd ger 5 kr extra. Fel eller miss bryter serien. Minst 10 rätt utan felsortering ger 50 kr extra.</p>
    <p><b>Rekord · ${s.records.fish||0} rätt · ${s.records.fishCombo||0} i rad</b></p>`,
    [['Börja sortera',()=>{if(can(0,20))fishShift()}]]);
}
function fishShift(){
  let bonus=0;
  const record=s.records.fish||0,best=s.records.fishCombo||0;
  show('Fiskhamnen',`<section class="harbour23">
    <header>
      <strong>Stockholms hamn</strong>
      <span class="time23"><b data-stat="seconds"></b> s</span>
      <span><b data-stat="good"></b> rätt</span>
      <span><b data-stat="bad"></b> fel</span>
      <span><b data-stat="miss"></b> missade</span>
      <span class="combo23"><b data-stat="streak"></b> i rad</span>
    </header>
    <div class="quay23"><span>Rekord · ${record}</span><output aria-live="polite"></output></div>
    <div class="machine23"><div data-belt></div></div>
    <div class="crates23">${fishTypes.map(t=>`<div data-bin="${t.id}"><b>${t.label}</b></div>`).join('')}</div>
  </section>`,[]);
  const root=$('body').firstElementChild,output=root.querySelector('output');
  const stats=[...root.querySelectorAll('[data-stat]')];
  let fade;
  runConveyor({root,types:fishTypes,renderItem:fishArt,
    onChange(score,event,bin){
      for(const el of stats)el.textContent=score[el.dataset.stat];
      root.classList.toggle('closing23',score.seconds<=10);
      if(!['good','bad','miss'].includes(event))return;
      const combo=score.streak>0&&score.streak%5===0;
      if(combo)bonus+=5;
      if(bin){
        sound12.effect(event==='good'?'sort':'wrong');
        if(!document.querySelector('.motionoff')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
          const motion=event==='good'?['none','translateY(3px) scale(.98)','none']
                                    :['none','translateX(-4px)','translateX(3px)','none'];
          bin.animate(motion.map(transform=>({transform})),{duration:230,easing:'ease-out'});
        }
      }
      output.textContent=combo?'★ '+score.streak+' i rad · +5 kr':event==='good'?'✓ +25 kr':event==='bad'?'Fel låda':'Missad';
      output.className=event;
      clearTimeout(fade);
      fade=setTimeout(()=>{output.textContent=''},850);
    },
    onFinish({good,bad,miss,best:longest}){
      clearTimeout(fade);
      const extra=good>=10&&bad===0?50:0,wage=good*25+extra+bonus;
      s.used.push('Hamnen');
      tick(4,20);
      s.cash+=wage;s.earned+=wage;s.xp+=good*5;
      s.career.Industri=(s.career.Industri||0)+good*5;
      s.records.fish=Math.max(record,good);
      s.records.fishCombo=Math.max(best,longest);
      finish('Fiskpass klart. Lön '+wage+' kr.',{
        title:good>=10?'Snyggt sorterat!':'Arbetspasset är klart!',
        message:'Mats: Tack för hjälpen med dagens fångst.',
        rows:[['Rätt sorterade',good+(good>record?' · Nytt rekord!':'')],
          ['Längsta serie',longest+(longest>best?' · Nytt rekord!':'')],
          ['Fel sorterade',bad],['Missade',miss],['Prestationsbonus',extra+' kr'],
          ['Kombobonus',bonus+' kr'],['Lön totalt','+'+wage+' kr'],['Yrkes-XP','+'+good*5]]
      });
    }
  });
}
