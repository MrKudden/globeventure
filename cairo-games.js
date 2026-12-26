// Each shift has one settlement. Closing the dialog before completion forfeits pay.
function cairoShift(museum) {
  const title = museum ? 'Fyndrestaurering' : 'Basarbeställningar';
  const career = museum ? 'Konservering' : 'Handel';
  const key = title + Math.floor(s.time / 24);
  if (s.jobs[key]) return show(title,'<p>Dagens pass är klart. Kom tillbaka i morgon.</p>',[]);
  const intro = museum
    ? 'Provpassa fyra skärvor på varje övningskopia. Vrid tills alla yttre kanter är raka (–) och samma bokstäver möts inuti.'
    : 'Packa fyra kundorder. Tryck en gång per vara. Du kan ångra innan du lämnar över påsen.';
  show(title,`<p>${intro}</p><p>4 timmar · 20 energi · 100 kr per rätt och 100 kr extra för ett felfritt pass. Avbryter du får du ingen lön.</p>`,[
    ['Starta passet', () => {
      if (!can(0,20)) return;
      let round = 0, score = 0;
      function settle(right) {
        if (s.jobs[key]) return;
        sound12.effect(right ? 'right' : 'wrong');
        if (right) score++;
        round++;
        if (round < 4) {
          show(title,`<p>${right ? 'Rätt!' : 'Inte riktigt.'} Resultat: ${score} av ${round}.</p>`,[['Nästa',playRound]]);
          return;
        }
        const wage = score*100 + (score===4 ? 100 : 0);
        const xp = 5 + score*10;
        s.jobs[key] = true;
        s.records[title] = Math.max(s.records[title] || 0,score);
        tick(4,20);
        s.cash += wage;
        s.earned += wage;
        s.xp += xp;
        s.career[career] = (s.career[career] || 0) + xp;
        finish(title+' · '+wage+' kr',{
          title:'Arbetspasset är klart',ok:score>0,
          message:score===4?'Felfritt arbete! Du får 100 kr i bonus.':'Kom tillbaka i morgon för ett nytt pass.',
          rows:[['Rätt',score+'/4'],['Rekord',s.records[title]+'/4'],['Lön',wage+' kr'],
                [career,'+'+xp+' XP'],['Resenärs-XP','+'+xp],['Arbetstid','4 timmar']]
        });
      }
      function playRound() {
        if (museum) restoreCairo(round,settle);
        else packCairo(round,settle);
      }
      playRound();
    }]
  ]);
}

function restoreCairo(round,settle) {
  const name = ['Skål','Kakelplatta','Relief','Krus'][round];
  // Edge order is north, east, south, west. Each internal join has a unique pair.
  const pieces = ['–AB–','––CA','BD––','C––D'];
  const turns = pieces.map(() => Math.floor(Math.random()*4));
  if (turns.every(t=>!t)) turns[0]=1;
  function draw() {
    show(name+' · '+(round+1)+'/4',
      '<p>Vrid skärvorna med ett tryck. Placera – längs ytterkanten och para ihop bokstäverna.</p><div id="fragments"></div>',
      [['Kontrollera passformen',()=>settle(turns.every(t=>!t))]]);
    pieces.forEach((edges,i)=>{
      const b = document.createElement('button');
      b.type='button';
      const rotated = edges.slice(4-turns[i])+edges.slice(0,4-turns[i]);
      b.setAttribute('aria-label',`Vrid skärva ${i+1}, medurs från toppen: ${[...rotated].join(', ')}`);
      b.innerHTML = [...rotated].map(c=>'<span>'+c+'</span>').join('');
      b.onclick=()=>{
        turns[i]=(turns[i]+1)%4;
        sound12.effect('sort');
        draw();
        $('fragments').children[i].focus({preventScroll:true});
      };
      $('fragments').append(b);
    });
  }
  draw();
}

function packCairo(round,settle) {
  const goods = ['Sjal','Lykta','Fat','Armband'];
  const order = goods.map(()=>Math.floor(Math.random()*(round<2?2:3)));
  order[round] = 1+Math.floor(Math.random()*2);
  const bag = [];
  function draw() {
    const counts = goods.map((_,i)=>bag.filter(x=>x===i).length);
    show('Kund '+(round+1)+'/4',
      '<table class="order14"><tr><th>Vara</th><th>Beställt</th><th>Packat</th></tr>'+
      goods.map((g,i)=>`<tr><th>${g}</th><td>${order[i]}</td><td>${counts[i]}</td></tr>`).join('')+'</table>',
      [...goods.map((g,i)=>['+ '+g,()=>{bag.push(i);sound12.effect('sort');draw()}]),
       ['Ångra senaste',()=>{bag.pop();draw()}],
       ['Lämna över',()=>settle(counts.every((n,i)=>n===order[i]))]]);
  }
  draw();
}
