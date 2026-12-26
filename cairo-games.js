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
 const name=['Skål','Kakelplatta','Relief','Krus'][round];
 const colors=['#b66b3c','#287d83','#bd9860','#79513a'];
 const color=colors[round];
 const art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#ead9b8"/><path d="M25 42 Q100 20 175 42 L160 140 Q100 190 40 140 Z" fill="'+color+'" stroke="#60452e" stroke-width="4"/><path d="M29 53 Q100 31 171 53 M35 70 Q100 48 165 70 M42 133 Q100 160 158 133" fill="none" stroke="#f4d49b" stroke-width="7"/><path d="M49 90 L70 113 L91 85 L112 113 L133 85 L151 105" fill="none" stroke="#f4d49b" stroke-width="6"/><circle cx="100" cy="125" r="9" fill="#f4d49b"/></svg>';
 const url='data:image/svg+xml,'+encodeURIComponent(art);
 let order=[0,1,2,3].sort(()=>Math.random()-.5), turns=order.map(()=>Math.floor(Math.random()*4)), selected=-1;
 if(order.every((v,i)=>v===i)&&turns.every(t=>!t))turns[0]=1;
 function tile(i){let p=order[i];return '<div style="width:100%;height:100%;background-image:url(&quot;'+url+'&quot;);background-size:200% 200%;background-position:'+(p%2*100)+'% '+(Math.floor(p/2)*100)+'%;transform:rotate('+turns[i]*90+'deg)"></div>'}
 function draw(){
 show(name+' · '+(round+1)+'/4','<p>Återskapa motivet. Tryck på två bitar för att byta plats. Markera en bit och välj Vrid.</p><div style="display:flex;align-items:center;justify-content:center;gap:16px"><div style="text-align:center"><small>Förebild</small><img src="'+url+'" style="display:block;width: min(24vw,110px);float:none;margin:auto"></div><div id="fragments" style="display:grid;grid-template-columns:repeat(2,1fr);gap:3px;width:min(42vw,180px)"></div></div>',[['Vrid markerad bit',()=>{if(selected>=0){turns[selected]=(turns[selected]+1)%4;draw()}}],['Kontrollera',()=>{if(order.every((v,i)=>v===i)&&turns.every(t=>!t)){show('Föremålet är återställt!','<img src="'+url+'" style="display:block;float:none;margin:auto;width:min(45vw,180px)"><p>'+name+'</p>',[['Fortsätt',()=>settle(true)]])}else show('Inte riktigt ännu','<p>Jämför motivet med förebilden. Du kan fortsätta försöka eller lämna in föremålet.</p>',[['Fortsätt pussla',draw],['Lämna in',()=>settle(false)]])}]]);
 order.forEach((p,i)=>{let b=document.createElement('button');b.style.cssText='padding:0;aspect-ratio:1;overflow:hidden;border:3px solid '+(selected===i?'#dca640':'#96754d')+';border-radius:4px';b.innerHTML=tile(i);b.setAttribute('aria-label','Skärva '+(i+1));b.onclick=()=>{if(selected<0)selected=i;else if(selected===i)selected=-1;else{[order[i],order[selected]]=[order[selected],order[i]];[turns[i],turns[selected]]=[turns[selected],turns[i]];selected=-1}draw()};$('fragments').append(b)});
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
