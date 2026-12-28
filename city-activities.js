function shuffleItems(values) {
  const a=values.slice();
  for(let i=a.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

// Första alternativet är rätt före spelets slumpning.
function quizRows(text) {
  return text.trim().split('\n').map(line => {
    const [t,...a] = line.split('|');
    return {t,a,c:0};
  });
}

function localQuest(id,title) {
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

function localHost(id,name,line,actions) {
  show(name,(A[id]?pic(id):'')+'<p>'+line+'</p>',actions);
}

function localEmployer(jobInfo,play,id,name,line) {
  const {role,shift,career,host,pay}=jobInfo;
  localHost(host,name,line,[
    [role+' · Ansök',()=>job(role,id,host,pay,career)],
    [shift+' · Minispel',()=>play(id)]
  ]);
}

function renderPlaces(places,jobs) {
  for(const place of places) {
    const {name,quest,work,button}=place;
    const done=s.visits.includes(name)||(quest&&s[quest]);
    const worked=s.used.includes(name)||(work&&Object.keys(s.jobs).some(k=>
      k.startsWith(jobs[work].role)||k.startsWith(jobs[work].shift)));
    const status=done?'done':worked?'worked':s.seen.includes(name)?'seen':'new';
    button.dataset.status=status;
    button.dataset.mark=done?'✓':worked?'↻':'•';
    const label={done:'Slutfört',worked:'Aktivitet utförd',seen:'Besökt',new:'Obesökt'}[status];
    button.querySelector('span').textContent=name+' · '+label;
    button.setAttribute('aria-label',name+' · '+label);
  }
}

function installPlaces(city,places,renderCity) {
  for(const place of places) {
    const {name,icon,open,x,y}=place;
    const b=place.button=document.createElement('button');
    b.className='pin';
    b.dataset.city=city;
    b.dataset.place=name;
    if(x<22 || x>78) b.dataset.side=x<22?'left':'right';
    if(y>55) b.dataset.above='';
    b.style.cssText=`display:none;left:${x}%;top:${y}%`;
    b.innerHTML=`<img alt="" src="${A['i'+icon]}"><span></span>`;
    b.onclick=()=>{
      if(s.ended) return passport();
      if(!s.seen.includes(name)) s.seen.push(name);
      renderCity();
      save();
      open();
    };
    $('map').append(b);
  }
}

// A shift lives only in the open dialog. Closing it before payment discards progress.
function playShift({shift,career},rounds,intro,playRound,guided=false,quality=null,extraPay=null) {
  const key=shift+Math.floor(s.time/24);
  if(s.jobs[key]) return show(shift,'<p>Dagens pass är klart. Kom tillbaka i morgon.</p>',[]);
  show(shift,`<p>${intro}</p><p>${rounds} uppgifter · 4 timmar · 20 energi</p>
    <p>${quality?'Du kan ändra fritt. Fem klara uppgifter ger 500 kr och upp till 100 kr i kvalitetsbonus.':guided?'Du får ändra fritt före bekräftelse. Fem klara uppgifter ger 500 kr och 100 kr i bonus.':'100 kr per löst uppgift och 100 kr extra för ett felfritt pass. Du får två försök per uppgift.'} Avbrutet pass ger ingen lön.</p>`,
    [['Börja passet',startShift]]);

  function startShift() {
    if(!can(0,20)) return;
    let round=0,score=0,errors=0;
    function next() {
      if(round===rounds) return pay();
      let attempts=0,closed=false;
      function submit(ok,explanation,illustration='') {
        if(closed) return;
        sound12.effect(ok?'right':'wrong');
        if(!ok) {
          attempts++;
          errors++;
          if(attempts===1) return false;
        }
        closed=true;
        if(ok) score++;
        round++;
        show(ok?'Rätt!':'Nästa gång går det bättre',
          `${ok?illustration:''}<p class="feedback ${ok?'':'bad'}">${explanation}</p><p>${score} av ${round} lösta · ${score*100} kr intjänat hittills</p>`,
          [[round===rounds?'Avsluta och få lön':'Nästa uppgift',next]]);
        return true;
      }
      playRound(round,submit);
    }
    function pay() {
      if(s.jobs[key]) return;
      const extra=extraPay?.();
      const bonus=quality?quality():errors===0?100:0,wage=score*100+bonus+(extra?.amount||0),xp=score*10;
      s.jobs[key]=true;
      s.records[shift]=Math.max(s.records[shift]||0,score);
      tick(4,20);
      s.cash+=wage;
      s.earned+=wage;
      s.xp+=xp;
      s.career[career]=(s.career[career]||0)+xp;
      finish(shift+' · '+wage+' kr',{title:'Passet är klart!',ok:score>0,
        message:guided?'Alla uppgifter klara!':bonus?'Alla rätt på första försöket!':'Välkommen tillbaka nästa speldag.',
        rows:[['Lösta uppgifter',score+'/'+rounds],['Rekord',s.records[shift]+'/'+rounds],
          [quality?'Kvalitetsbonus':guided?'Passbonus':'Felfrihetsbonus',bonus+' kr'],...(extra?.rows||[]),['Total lön',wage+' kr'],[career,'+'+xp+' XP'],
          ['Resenärs-XP','+'+xp],['Tid','4 timmar']]});
    }
    next();
  }
}
