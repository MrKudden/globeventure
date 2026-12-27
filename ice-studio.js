// Each pair shares a difficulty level. The same geometry drives reference, cuts and reveal.
const iceModels=[
  [['Fjälltopp','010','111','111'],['Timglas','111','010','111']],
  [['Isport','0110','1111','1001','1001'],['Bägare','1111','0110','0110','1111']],
  [['Gran','00100','01110','00100','11111','00100'],['Hjärta','01010','11111','11111','01110','00100']],
  [['Fjällräv','10001','11011','11111','01110','00100'],['Norrskensstjärna','00100','01110','11111','01110','00100']],
  [['Renhorn','100001','101101','111111','001100','001100'],['Snölykta','001100','011110','110011','110011','011110']]
];

function iceSurface(rows,id,guide=false){
  const w=rows[0].length,h=rows.length;
  let facets='',rim='';
  rows.forEach((row,y)=>[...row].forEach((value,x)=>{
    if(value!=='1')return;
    const a=100*x,b=100*y;
    const m=24+(x*19+y*23)%52,n=27+(x*37+y*11)%46;
    facets+=`<g transform="translate(${a} ${b})">
      <path d="M0 0H100L${m} ${n}Z" fill="#ffffff" opacity=".32"/>
      <path d="M100 0V100L${m} ${n}Z" fill="#125198" opacity=".24"/>
      <path d="M0 100V0L${m} ${n}Z" fill="#c6ffff" opacity=".24"/>
      <path d="M10 80L${m} ${n} 89 6" fill="none" stroke="#fff" opacity=".5"/>
      <circle cx="${m}" cy="${n}" r="2" fill="white"/></g>`;
    if(rows[y-1]?.[x]!=='1')rim+=`M${a} ${b+2}h100`;
    if(rows[y+1]?.[x]!=='1')rim+=`M${a} ${b+98}h100`;
    if(row[x-1]!=='1')rim+=`M${a+2} ${b}v100`;
    if(row[x+1]!=='1')rim+=`M${a+98} ${b}v100`;
  }));
  const blocks=rows.map((row,y)=>[...row].map((v,x)=>v==='1'?`M${x*100} ${y*100}h100v100h-100Z`:'').join('')).join('');
  return `<svg aria-hidden="true" viewBox="0 0 ${100*w} ${100*h}">
    <defs><linearGradient id="${id}" x2=".45" y2="1">
    <stop stop-color="#ecffff"/><stop offset=".45" stop-color="#68d5ec"/>
    <stop offset=".7" stop-color="#a3e9f4"/><stop offset="1" stop-color="#4288cb"/></linearGradient>
    <clipPath id="${id}Shape"><path d="${blocks}"/></clipPath></defs>
    <path d="${blocks}" fill="url(#${id})"/>
    ${guide?'':facets}<path d="${rim}" stroke="#eeffff" stroke-width="4" fill="none"/>
    <g clip-path="url(#${id}Shape)"><path class="glint235" d="M-150 600L80 -50" stroke="white" opacity=".25" stroke-width="48"/></g></svg>`;
}

function iceRound(round,submit,award=()=>{}){
  const [name,...rows]=iceModels[round][Math.floor(Math.random()*2)];
  const target=rows.join(''),w=rows[0].length,h=rows.length;
  const cuts=[];
  let errors=0,done=false;
  const current=()=>rows.map((row,y)=>[...row].map((_,x)=>cuts.includes(y*w+x)?'0':'1').join(''));
  const dimensions='--cols:'+w+';--rows:'+h;
  show('Isateljén · '+(round+1)+'/5',`<section class="task20 ice20" style="${dimensions}">
    <div class="plan235"><strong>${name}</strong>
      <div class="model20" aria-label="Förlaga">${iceSurface(rows,'sample235',true)}
        ${[...target].map(v=>`<span aria-label="${v==='1'?'is':'tomt'}"></span>`).join('')}</div>
      <small role="status"></small></div>
    <div class="block20"><div class="surface235"></div>
      ${[...target].map((_,i)=>`<button data-ice="${i}" aria-label="Rad ${1+Math.floor(i/w)}, kolumn ${1+i%w}"></button>`).join('')}
    </div></section>`,[['Ångra',()=>{cuts.pop();draw()}],['Granska',review]]);
  const block=$('body').querySelector('.block20'),cells=[...block.querySelectorAll('button')];
  const status=$('body').querySelector('[role=status]');
  function draw(){
    status.textContent='';
    block.firstElementChild.innerHTML=iceSurface(current(),'work235');
    cells.forEach((b,i)=>{b.disabled=cuts.includes(i);b.setAttribute('aria-pressed',String(b.disabled))});
    $('choices').firstChild.disabled=!cuts.length;
  }
  cells.forEach((b,i)=>b.onclick=()=>{
    if(target[i]==='1')errors++;
    cuts.push(i);sound12.effect('sort');draw();
    if(document.querySelector('.motionoff')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    for(let j=0;j<6;j++){
      const flake=document.createElement('i');
      flake.style.setProperty('--dx',(j-2.5)*12+'px');
      flake.style.setProperty('--dy',(-9-Math.random()*20)+'px');
      b.append(flake);
      setTimeout(()=>flake.remove(),500);
    }
  });
  function review(){
    if(current().join('')!==target){
      status.textContent='Formen skiljer sig från förlagan.';
      return;
    }
    const points=Math.max(0,20-5*errors);
    show(name,`<div class="reveal235" style="${dimensions}"><div>${iceSurface(rows,'final235')}</div></div>`,
      [['Visa resultat',()=>{
        if(done)return;
        done=true;award(points);
        submit(true,name+' · '+errors+' felhugg · +'+points+' kr i kvalitetsbonus');
      }]]);
  }
  draw();
}
