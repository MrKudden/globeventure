function kirunaShift(id){
  const mine=id==='ore';
  let quality=0;
  playShift(kirunaJobs[id],5,mine?
    'Lennart visar vägen. Läs vagnens mål och vikt. Ställ första växeln på A eller B och välj sedan ett spår till rätt mål. Både växeln och spåret måste tåla lasten. Kontrollera den markerade vägen och tryck Kör. Skicka alla vagnar.':
    'Jämför silhuetten med isblocket. Välj Förstora och dra för att flytta ett stort block. Tryck bort is tills formen stämmer. Ångra återställer senaste biten. Välj Granska för att se skulpturen. Varje motiv ger 20 kr i kvalitetsbonus, minus 5 kr per felhugg även om du ångrar.',
    mine?oreRound:(round,submit)=>iceRound(round,submit,points=>quality+=points),true,mine?null:()=>quality);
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
