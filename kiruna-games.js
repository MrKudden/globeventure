function kirunaShift(id){
  const mine=id==='ore';
  playShift(kirunaJobs[id],5,mine?
    'Lennart visar vägen. Läs vagnens mål och vikt. Ställ första växeln på A eller B och välj sedan ett spår till rätt mål. Både växeln och spåret måste tåla lasten. Kontrollera den markerade vägen och tryck Kör. Skicka alla vagnar.':
    'Elins verkstad. Jämför förlagan med isen. Behåll de blå rutorna och tryck bort rutorna med kryss. Du kan ångra även ett felhugg. Tryck Klar när silhuetterna matchar. Ledtråd visar nästa steg.',
    mine?oreRound:iceRound,true);
}

// Fictional switch limits in tonnes. Tracks are paired by branch.
const orePlans=[
  [[12],[['Kross',10],['Silo',12]],[['Kross',8]]],
  [[12,18],[['Silo',12],['Kross',10],['Lastkaj',18],['Silo',15]],[['Lastkaj',14]]],
  [[12,20],[['Kross',12],['Silo',10],['Kross',18],['Silo',20]],[['Kross',16],['Silo',9]]],
  [[16,24],[['Lastkaj',24],['Kross',16],['Silo',20],['Lastkaj',22]],[['Lastkaj',20],['Kross',15],['Silo',17]]],
  [[22,18],[['Kross',17],['Silo',22],['Silo',21],['Kross',19]],[['Silo',20],['Kross',18],['Silo',15],['Kross',16]]]
];
function oreRound(round,submit){
  const [limits,tracks,loads]=orePlans[round];
  const queue=shuffleItems(loads);
  let wagon=0,branch=-1,track=-1;
  function draw(hint=false){
    const [goal,weight]=queue[wagon];
    const valid=i=>tracks[i][0]===goal && tracks[i][1]>=weight && limits[i>>1]>=weight;
    const best=tracks.findIndex((_,i)=>valid(i));
    const suggested=hint?(branch===(best>>1)?'track':'switch'):'';
    const route=i=>'AB'[i>>1]+(i%2+1);
    const tip=branch<0?'Välj växel '+(round?'för '+goal:'A')+'.':
      limits[branch]<weight?'Växeln tål för lite. Byt växel.':
      !tracks.some((_,i)=>(i>>1)===branch && valid(i))?'Byt växel. Ingen väg här klarar uppdraget.':
      track<0?'Välj spår till '+goal+'.':tracks[track][0]!==goal?'Fel mål. Byt spår.':
      tracks[track][1]<weight?'Spåret tål för lite. Byt väg.':'Kör via '+route(track)+'.';
    show('Gruvan · '+(round+1)+'/5',`<section class="task20">
      <strong>Vagn ${wagon+1}/${queue.length} · ${weight} t → ${goal}</strong>
      <div class="rails20">${limits.map((limit,b)=>`<div>
        <button data-switch="${b}" class="${suggested==='switch'&&b===(best>>1)?'hint20':''}" aria-pressed="${branch===b}">Växel ${'AB'[b]} · max ${limit} t</button>
        ${tracks.slice(2*b,2*b+2).map(([name,max],j)=>{
          const i=2*b+j;
          return `<button data-track="${i}" class="${suggested==='track'&&i===best?'hint20':''}" aria-pressed="${i===track}" ${branch===b?'':'disabled'}>${route(i)} → ${name}<br>max ${max} t</button>`;
        }).join('')}</div>`).join('')}</div>
      <div role="status">${hint?'Välj växel '+route(best)[0]+' → '+route(best)+'.':tip}</div></section>`,
      [['Ledtråd',()=>draw(true)],['Kör',()=>{
        if(track<0||!valid(track))return;
        if(++wagon===queue.length)return submit(true,'Alla vagnar kom rätt inom båda viktgränserna.');
        branch=track=-1;sound12.effect('sort');draw();
      }]]);
    $('choices').lastChild.disabled=track<0||!valid(track);
    $('body').querySelectorAll('[data-switch]').forEach(b=>b.onclick=()=>{
      branch=+b.dataset.switch;track=-1;sound12.effect('sort');draw(hint && branch===(best>>1));
    });
    $('body').querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{
      track=+b.dataset.track;sound12.effect('sort');draw();
    });
  }
  draw();
}

const iceModels=[
  ['Fjälltopp','010','111','111'],
  ['Kristall','010','111','010'],
  ['Isport','0110','1111','1001','1001'],
  ['Gran','00100','01110','00100','11111','00100'],
  ['Fjällräv','10001','11011','11111','01110','00100']
];
function iceRound(round,submit){
  const [name,...rows]=iceModels[round],model=rows.join('');
  const cuts=[];
  show('Isateljén · '+(round+1)+'/5',`<section class="task20 ice20" style="--n:${rows.length}">
    <div><strong>${name}</strong><div class="model20" aria-label="Förlaga">${[...model].map(v=>
      v==='1'?'<span class="keep20"></span>':'<span>×</span>').join('')}</div>
    <div>Blå = spara<br>× = ta bort</div><div role="status"></div></div>
    <div class="block20">${[...model].map((v,i)=>`<button data-ice="${i}" aria-label="Rad ${1+Math.floor(i/rows.length)}, kolumn ${1+i%rows.length}"></button>`).join('')}</div>
    </section>`,[['Ångra',()=>{cuts.pop();draw()}],['Ledtråd',()=>draw(true)],
      ['Klar',()=>{if(matches())submit(true,name+' är klar! Du tog bort '+cuts.length+' isblock.')} ]]);
  const cells=[...$('body').querySelectorAll('[data-ice]')];
  const matches=()=>cells.every((_,i)=>cuts.includes(i)===(model[i]==='0'));
  function draw(hint=false){
    const error=cuts.some(i=>model[i]==='1');
    const next=cells.findIndex((_,i)=>model[i]==='0'&&!cuts.includes(i));
    cells.forEach((b,i)=>{
      const cut=cuts.includes(i);
      const ref=$('body').querySelector('.model20').children[i];
      ref.classList.toggle('matched20',cut && model[i]==='0');
      ref.classList.toggle('hint20',hint && i===next && !error);
      b.className=cut?(model[i]==='1'?'error20':'cut20'):hint&&i===next&&!error?'hint20':'keep20';
      b.textContent=cut?(model[i]==='1'?'!':''):hint&&!error&&i===next?'×':'';
      b.disabled=cut||error;
      b.setAttribute('aria-pressed',String(cut));
      b.setAttribute('aria-description',model[i]==='1'?'Spara':'Ta bort');
      b.onclick=()=>{cuts.push(i);sound12.effect('sort');draw()};
    });
    $('body').querySelector('.ice20 [role=status]').textContent=error?'Ångra felhugget!':matches()?'Tryck Klar!':
      hint?'Ta bort × i isen.':(model.split('0').length-1-cuts.length)+' kvar';
    $('choices').firstChild.disabled=!cuts.length;
    $('choices').children[1].disabled=matches()||error;
    $('choices').lastChild.disabled=!matches();
  }
  draw(round===0);
}
