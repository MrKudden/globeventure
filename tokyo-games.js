// No running clock or deferred callbacks. Closing the dialog discards the local shift.
function tokyoShift(id) {
  const {shift,career}=tokyoJobs[id];
  const key=shift+Math.floor(s.time/24);
  if(s.jobs[key]) return show(shift,'<p>Dagens pass är klart. Kom tillbaka i morgon.</p>',[]);
  const kitchen=id==='sushi';
  const rounds=kitchen?5:6;
  const intro=kitchen
    ? 'Tryck på ingredienserna i receptets ordning, från vänster till höger. Ångra tar bort det senaste valet. Servera när brickan är klar.'
    : 'Läs etiketten på väskan. Tryck på ett fack med samma stad och kod. Om stad eller kod saknas ska väskan alltid till Manuell kontroll. Du ska aldrig gissa.';
  show(shift,`<p>${intro}</p><p>${rounds} uppgifter · 4 timmar · 20 energi</p>
    <p>100 kr per löst uppgift och 100 kr extra för ett felfritt pass. Du får två försök per uppgift. Avbrutet pass ger ingen lön.</p>`,
    [['Börja passet',startShift]]);

  function startShift() {
    if(!can(0,20)) return;
    let round=0,score=0,errors=0;
    function next() {
      if(round===rounds) return pay();
      let attempts=0,closed=false;
      function submit(ok,explanation,plating='') {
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
          `${ok?plating:''}<p class="feedback ${ok?'':'bad'}">${explanation}</p><p>${score} av ${round} lösta · ${score*100} kr intjänat hittills</p>`,
          [[round===rounds?'Avsluta och få lön':'Nästa uppgift',next]]);
        return true;
      }
      if(kitchen) tokyoSushi(round,submit);
      else tokyoBags(round,submit);
    }
    function pay() {
      if(s.jobs[key]) return;
      const bonus=errors===0?100:0,wage=score*100+bonus,xp=score*10;
      s.jobs[key]=true;
      s.records[shift]=Math.max(s.records[shift]||0,score);
      tick(4,20);
      s.cash+=wage;
      s.earned+=wage;
      s.xp+=xp;
      s.career[career]=(s.career[career]||0)+xp;
      finish(shift+' · '+wage+' kr',{title:'Passet är klart!',ok:score>0,
        message:bonus?'Alla rätt på första försöket!':'Välkommen tillbaka nästa speldag.',
        rows:[['Lösta uppgifter',score+'/'+rounds],['Rekord',s.records[shift]+'/'+rounds],
          ['Felfrihetsbonus',bonus+' kr'],['Total lön',wage+' kr'],[career,'+'+xp+' XP'],
          ['Resenärs-XP','+'+xp],['Tid','4 timmar']]});
    }
    next();
  }
}

function tokyoShuffle(items) {
  const copy=items.slice();
  for(let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

const sushiPieces = {
  Ris:'<rect x="7" y="12" width="50" height="23" rx="11" fill="#fffdf3" stroke="#ad9872"/><path d="M17 20l5 2m4 6 6-2m4-8 5 2m3 8 4-2" stroke="#d9cdb6" stroke-width="3"/>',
  Lax:'<path d="M4 28Q5 9 23 9H49Q60 10 60 23L42 28Z" fill="#ef7954"/><path d="M20 10L11 27M33 10L24 27M46 10L37 27M56 13L50 25" stroke="#ffe0bd" stroke-width="3"/>',
  Gurka:'<rect x="7" y="12" width="50" height="17" rx="8" fill="#388051"/><path d="M12 17H52V24H12Z" fill="#b9dd81"/>',
  Nori:'<path d="M7 6H57V35H7Z" fill="#214642"/><path d="M12 13H52M12 20H52M12 27H52" stroke="#477368" stroke-width="2"/>',
  Ägg:'<rect x="7" y="10" width="50" height="21" rx="5" fill="#e69c22"/><rect x="7" y="8" width="50" height="16" rx="5" fill="#ffda62"/>',
  Tonfisk:'<path d="M4 30Q6 10 20 9L55 7L61 24Z" fill="#bc3d4d"/><path d="M14 25L50 13M24 26L56 16" stroke="#ec9191" stroke-width="2"/>'
};
function sushiIcon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 64 40">${sushiPieces[name]}</svg>`;
}

// Draw the served dish from the ingredients selected by the player.
function tokyoPlate(recipe) {
  function nigiri(topping) {
    return `<g transform="translate(0 10)">${sushiPieces.Ris}</g>${sushiPieces[topping]}`+
      (topping==='Ägg'?'<rect x="27" y="7" width="10" height="38" rx="3" fill="#204340"/>':'');
  }
  const roll=recipe[0]==='Nori'||recipe[1]==='Nori';
  const insideOut=recipe[0]==='Ris';
  const fish=recipe.includes('Lax')?'#ef7954':'#bc3d4d';
  function piece(index) {
    if(!roll) return nigiri(index===0?recipe[1]:recipe.at(-1));
    return `<circle cx="32" cy="25" r="23" fill="${insideOut?'#fff9e7':'#214642'}"/>
      <circle cx="32" cy="25" r="18" fill="${insideOut?'#214642':'#fff9e7'}"/>
      <circle cx="32" cy="25" r="12" fill="${recipe.includes('Ägg')?'#ffda62':'#8bb849'}"/>
      ${insideOut?`<path d="M32 13a12 12 0 0 1 0 24Z" fill="${fish}"/>`:''}`;
  }
  const count=roll?3:recipe.length===5?2:1;
  return `<svg class="plate15" viewBox="0 0 240 86" role="img" aria-label="Serverad sushi">
    <rect x="2" y="2" width="236" height="82" rx="38" fill="#214642"/>
    <rect x="9" y="9" width="222" height="68" rx="31" fill="none" stroke="#d6b982"/>
    ${Array.from({length:count},(_,i)=>`<g transform="translate(${88+(i-(count-1)/2)*68} 18)">${piece(i)}</g>`).join('')}
  </svg>`;
}

function tokyoSushi(round,submit) {
  const fish=Math.random()<.5?'Lax':'Tonfisk';
  const veg=Math.random()<.5?'Gurka':'Ägg';
  const menu=[
    [fish+'nigiri',['Ris',fish]],
    ['Tamagonigiri',['Ris','Ägg','Nori']],
    [veg==='Gurka'?'Gurkmaki':'Äggmaki',['Nori','Ris',veg]],
    ['Uramaki',['Ris','Nori',fish,'Gurka']],
    ['Två nigiri',['Ris','Ägg','Nori','Ris',fish]]
  ];
  const [dish,recipe]=menu[round];
  const pantry=Object.keys(sushiPieces).filter(x=>round>1||recipe.includes(x)||x==='Gurka');
  const tray=[];
  let hint='';
  function draw() {
    show('Sushi · '+(round+1)+'/5',`<section class="task15">
      <div class="order15"><strong>${dish}</strong><div class="recipe15">${recipe.map((x,i)=>
        `<span data-ingredient="${x}">${sushiIcon(x)}${i+1}. ${x}</span>`).join('')}</div></div>
      <div class="work15"><div class="tray15" aria-label="Din bricka">${recipe.map((_,i)=>
        `<span>${tray[i]?sushiIcon(tray[i])+tray[i]:i+1}</span>`).join('')}</div>
      <div class="note15" aria-live="polite">${hint||'Följ receptet från vänster till höger.'}</div>
      <div class="keys15">${pantry.map(x=>`<button data-food="${x}">${sushiIcon(x)}${x}</button>`).join('')}</div></div></section>`,
      [['Ångra',()=>{tray.pop();hint='';draw()}],['Servera',()=>{
        const wrong=recipe.findIndex((x,i)=>x!==tray[i]);
        if(submit(wrong<0,dish+' · '+recipe.join(' → '),tokyoPlate(recipe))) return;
        hint='Försök igen från plats '+(wrong+1)+'. Välj '+recipe[wrong]+'.';
        tray.length=wrong;
        draw();
      }]]);
    $('choices').children[0].disabled=!tray.length;
    $('choices').children[1].disabled=tray.length!==recipe.length;
    for(const b of document.querySelectorAll('[data-food]')) {
      b.disabled=tray.length===recipe.length;
      b.onclick=()=>{tray.push(b.dataset.food);hint='';sound12.effect('sort');draw()};
    }
  }
  draw();
}

function tokyoBags(round,submit) {
  const [city,other,third]=tokyoShuffle(['Kyoto','Osaka','Nagoya','Sendai','Niigata']);
  const num=1+Math.floor(Math.random()*8);
  const code='A'+num,similar='A'+(num+1);
  const target=city+' · '+code;
  const damaged=round===3||(round===5&&Math.random()<.5);
  const tag=damaged?(round===3?city+' · Kod saknas':'Stad saknas · '+code):target;
  const answer=damaged?'Manuell kontroll':target;
  const bins=[target,other+' · B'+num];
  if(round>=1) bins.push(city+' · '+similar);
  if(round>=2) bins.push(third+' · '+code);
  if(round>=4) bins[1]=other+' · '+similar;
  const options=tokyoShuffle(bins);
  if(round>=3) options.push('Manuell kontroll');
  function draw(hint) {
    show('Bagage · '+(round+1)+'/6',`<section class="task15">
      <div class="order15"><small>BAGAGEETIKETT</small>
      <div class="case15"><strong id="tag15">${tag}</strong></div></div>
      <div class="work15"><div class="note15" aria-live="polite">${hint}</div>
      <div class="bins15">${options.map(x=>`<button data-bin="${x}" ${round===3&&x!==answer?'disabled':''}>${x}</button>`).join('')}</div></div></section>`,[]);
    for(const b of document.querySelectorAll('[data-bin]')) {
      b.onclick=()=>{
        if(submit(b.dataset.bin===answer,tag+' → '+(damaged?'Manuell kontroll, eftersom etiketten är ofullständig.':'Fack '+target))) return;
        draw(damaged?'En uppgift saknas. Välj Manuell kontroll.':'Försök igen. Kontrollera både '+city+' och '+code+'.');
      };
    }
  }
  draw(round===3?'Övning: koden saknas. Tryck på Manuell kontroll. Gissa aldrig.':round<3?'Välj fack med samma stad och kod.':'Matcha stad och kod. Saknas en uppgift? Välj Manuell kontroll.');
}
