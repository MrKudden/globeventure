function nyShift(id){
  const taxi=id==='nyTaxi';
  playShift(nyJobs[id],5,taxi
    ? 'Kör från TAXI till MÅL på kortast tid. Siffran är hela gatans restid, även vid kö. Utan pil får du köra åt båda håll. Tryck på nästa korsning. Du kan ångra eller be Marcus om hjälp före leverans.'
    : 'Följ det gula kortet. Börja överst och arbeta nedåt. Välj lampans bokstav, färg och styrka. Se ljuset på scenen och kontrollera inställningarna före premiären.',
    taxi?nyTaxiRound:nyLightRound);
}

// Each street connects consecutive horizontal or vertical nodes on a 3-column grid.
// The last field is minutes. A cross closes the street in both directions.
const nyStreets=[
  ['A','E','AB1 AD1 BE1 DE1'],
  ['A','F','AB1 BC4 AD1 BE3 CF1 DE1 EF1'],
  ['D','C','A>B1 B>C1 D>A1 D>E1 B>E1 E>F1 C>F1'],
  ['G','C','AB1 BC1 A>D1 D>E1 B>E1 CF1 DG1 ExH EF4 FI1 G>H1 H>I1'],
  ['A','I','A>B1 B>C1 AD2 B>E4 CxF D>E1 E>F1 DG1 ExH FI1 H>G1 I>H1']
];
function nyStreetMap(round,mirror=false){
  const [from,to,streets]=nyStreets[round];
  const flip=id=>mirror?'CBAFEDIHG'[id.charCodeAt(0)-65]:id;
  const start=flip(from),goal=flip(to);
  const links=streets.split(' ').map(code=>{
    const [,a,rule,b,time]=code.match(/^([A-I])([>x]?)([A-I])(\d?)$/);
    return {a:flip(a),b:flip(b),rule,time:+time};
  });
  const nodes=[...new Set(links.flatMap(e=>[e.a,e.b]))];
  const exits=id=>links.filter(e=>e.rule!=='x'&&(e.a===id||(!e.rule&&e.b===id)))
    .map(e=>({to:e.a===id?e.b:e.a,time:e.time}));
  // Relax directed edges backwards from the goal, counting traffic in minutes.
  const dist=Object.fromEntries(nodes.map(n=>[n,n===goal?0:Infinity]));
  for(let pass=1;pass<nodes.length;pass++)
    for(const n of nodes) for(const e of exits(n)) dist[n]=Math.min(dist[n],e.time+dist[e.to]);
  return {start,goal,nodes,links,exits,dist};
}
function nyTaxiRound(round,submit){
  const {start,goal,nodes,links,exits,dist}=nyStreetMap(round,Math.random()<.5);
  const idx=n=>n.charCodeAt(0)-65;
  const x=n=>idx(n)%3*40+10,y=n=>Math.floor(idx(n)/3)*40+10;
  const height=Math.max(...nodes.map(y))+10;
  let path=[start],minutes=[0],hint='';
  function draw(){
    const at=path.at(-1),spent=minutes.at(-1),moves=exits(at),arrived=at===goal;
    const over=spent+dist[at]>dist[start];
    const next=moves.find(e=>e.time+dist[e.to]===dist[at]);
    const advice=over?(Number.isFinite(dist[at])?'Ångra steget för att nå bästa tid.':'Ångra steget. Härifrån saknas väg till målet.'):arrived?'Tryck på Släpp av.':'Kör till '+next.to+' · '+next.time+' min.';
    const roads=links.map(({a,b,rule,time})=>{
      const vertical=x(a)===x(b);
      const arrow=rule==='>'?(vertical?'↓':x(b)>x(a)?'→':'←'):'';
      const description=rule==='x'?a+'–'+b+' stängd':a+(rule==='>'?' till ':' åt båda håll ')+b+', '+time+' min';
      return `<span role="img" aria-label="${description}" class="road18 ${vertical?'vert18':''} ${time>1?'slow18':''}" style="left:${(x(a)+x(b))/2}%;top:${(y(a)+y(b))*50/height}%"><b>${rule==='x'?'✕':arrow+time}</b></span>`;
    }).join('');
    const stops=nodes.map(n=>`<button data-stop="${n}" style="left:${x(n)}%;top:${y(n)*100/height}%"
      class="${n===at?'cab18':n===goal?'end18':''}" ${!arrived&&moves.some(e=>e.to===n)?'':'disabled'}>
      ${n}${n===at?'<small>TAXI</small>':n===goal?'<small>MÅL</small>':''}</button>`).join('');
    show('New York Taxi · '+(round+1)+'/5',`<section class="task18">
      <div class="grid18" style="--height:${height}">${roads}${stops}</div>
      <div class="brief18"><b>Till ${goal} · ${spent} av ${dist[start]} min</b>
      <p>Minuter per gata · orange = kö<br>Pil = enkelriktat · ✕ = stängt</p>
      <strong role="status">${hint||(over?advice:arrived?'Framme! Släpp av kunden.':'Tryck på nästa gröna korsning.')}</strong></div></section>`,
      [['Ångra',()=>{path.pop();minutes.pop();hint='';draw()}],
       ['Ledtråd',()=>{hint=advice;draw()}],
       ['Släpp av',()=>{
         if(!submit(!over,'Bästa tid till '+goal+' · '+dist[start]+' min. Din tid · '+spent+' min.')){
           path=[start];minutes=[0];hint='Försök igen. Följ Ledtråd om du vill.';draw();
         }
       }]]);
    $('choices').firstChild.disabled=path.length===1;
    $('choices').lastChild.disabled=!arrived;
    for(const b of document.querySelectorAll('[data-stop]:enabled')) b.onclick=()=>{
      const move=moves.find(e=>e.to===b.dataset.stop);
      path.push(move.to);minutes.push(spent+move.time);hint='';sound12.effect('sort');draw();
    };
  }
  draw();
}

const nyColors={Guld:'#ffcb47',Blå:'#5bb9ff',Rosa:'#ff78ba',Grön:'#60e6a1',Lila:'#c991ff'};
function nyLightRound(round,submit){
  const colors=Object.keys(nyColors).slice(0,Math.min(5,round+2));
  const levels=round<2?[50,100]:[25,50,75,100];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const cues=shuffleItems(['A','B','C']).slice(0,[1,1,2,2,3][round]).map(n=>[n,pick(colors),pick(levels)]);
  const made=[];
  const describe=([n,color,power])=>n+' · '+color+' · '+power+'%';
  function draw(error=''){
    const index=Math.floor(made.length/3),field=made.length%3,done=index===cues.length;
    const instruction=done?'Kontrollera scenen mot korten.':
      'Kort '+(index+1)+' · Välj '+['lampa ','färg ','styrka '][field]+cues[index][field]+(field===2?'%':'');
    const stage=['A','B','C'].map(n=>{
      const i=made.findIndex((v,k)=>k%3===0&&v===n);
      const color=i<0?'':made[i+1],power=i<0?0:made[i+2];
      return `<div><b>${n}</b><span style="background:${nyColors[color]||'transparent'};opacity:${(power||0)/100}"></span>
        <small>${i<0?'Av':(color||'Vald')+(power?' '+power+'%':'')}</small></div>`;
    }).join('');
    const cards=cues.map((cue,i)=>`<div class="${i===index?'cue18':''}"><i style="background:${nyColors[cue[1]]}"></i>${describe(cue)}</div>`).join('');
    const options=done?[]:[['A','B','C'],colors,levels][field];
    show('Broadway · '+(round+1)+'/5',`<section class="task18">
      <div><div class="stage18">${stage}</div><div class="sheet18">${cards}</div></div>
      <div class="brief18"><strong role="status">${error||instruction}</strong>
      <div class="keys18">${options.map((v,k)=>`<button data-light="${k}" ${!field&&made.includes(v)?'disabled':''}>${field===1?'<i style="background:'+nyColors[v]+'"></i>':''}${v}${field===2?'%':''}</button>`).join('')}</div></div></section>`,
      [['Ångra',()=>{made.pop();draw()}],['Visa scen',()=>{
        const wanted=cues.flat(),wrong=wanted.findIndex((v,k)=>v!==made[k]);
        if(!submit(wrong<0,'Evelyns ljuskort · '+cues.map(describe).join(' / '))){
          made.length=wrong;draw('Välj '+wanted[wrong]+(wrong%3===2?'%':'')+' enligt kortet.');
        }
      }]]);
    $('choices').firstChild.disabled=!made.length;
    $('choices').lastChild.disabled=!done;
    for(const b of document.querySelectorAll('[data-light]:enabled')) b.onclick=()=>{
      made.push(options[+b.dataset.light]);sound12.effect('sort');draw();
    };
  }
  draw();
}
