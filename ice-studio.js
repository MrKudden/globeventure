// Preserve the original facet coordinates for the ten hand-polished silhouettes.
const polishedGrids=new Map([
  [['Fjälltopp','010','111','111'],['Timglas','111','010','111']],
  [['Isport','0110','1111','1001','1001'],['Bägare','1111','0110','0110','1111']],
  [['Gran','00100','01110','00100','11111','00100'],['Hjärta','01010','11111','11111','01110','00100']],
  [['Fjällräv','10001','11011','11111','01110','00100'],['Norrskensstjärna','00100','01110','11111','01110','00100']],
  [['Renhorn','100001','101101','111111','001100','001100'],['Snölykta','001100','011110','110011','110011','011110']]
].flat().map(([name,...rows])=>[name,rows]));

// Hand-polished outlines in the same 100-unit grid as each completed carving.
const polishedIce={
  'Fjälltopp':'M5 294L38 146 99 114 157 6 214 115 260 155 295 294Z',
  'Timglas':'M17 8H283L279 42Q250 92 174 119V181Q250 208 279 258L283 292H17L21 258Q50 208 126 181V119Q50 92 21 42Z',
  'Isport':'M8 396V169Q200 -145 392 169V396H306V229Q200 84 94 229V396Z',
  'Bägare':'M8 6H392Q390 153 240 193V292L378 348V392H22V348L160 292V193Q10 153 8 6Z',
  'Gran':'M250 5L392 197H291L482 388H290V495H210V388H18L209 197H108Z',
  'Hjärta':'M250 490L30 248C-65 76 129 -92 250 83C371 -92 565 76 470 248Z',
  'Fjällräv':'M10 6L180 159 250 194 320 159 490 6 461 268 250 491 39 268Z',
  'Norrskensstjärna':'M250 4L309 166 496 250 309 334 250 496 191 334 4 250 191 166Z',
  'Renhorn':'M7 6L77 44 87 195 193 232 155 98 213 132 300 266 387 132 445 98 407 232 513 195 523 44 593 6 574 254 378 319 362 493H238L222 319 26 254Z',
  'Snölykta':'M7 401L30 212 222 72 240 9H360L378 72 570 212 593 401 480 490H120Z M181 380H419V263Q300 112 181 263Z'
};

function iceRim(rows){
  let rim='';
  rows.forEach((row,y)=>[...row].forEach((value,x)=>{
    if(value!=='1')return;
    const a=100*x,b=100*y;
    if(rows[y-1]?.[x]!=='1')rim+=`M${a} ${b+2}h100`;
    if(rows[y+1]?.[x]!=='1')rim+=`M${a} ${b+98}h100`;
    if(row[x-1]!=='1')rim+=`M${a+2} ${b}v100`;
    if(row[x+1]!=='1')rim+=`M${a+98} ${b}v100`;
  }));
  return rim;
}

function iceSurface(rows,id,guide=false,motif=''){
  if(polishedGrids.has(motif))rows=polishedGrids.get(motif);
  const w=rows[0].length,h=rows.length;
  let facets='',rim=iceRim(rows);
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
  }));
  const blocks=polishedIce[motif]||rows.map((row,y)=>[...row].map((v,x)=>v==='1'?`M${x*100} ${y*100}h100v100h-100Z`:'').join('')).join('');
  if(polishedIce[motif])rim=blocks;
  const frost=Array.from({length:44},(_,i)=>
    `<circle cx="${(i*137)% (100*w)}" cy="${(i*i*31+29)%(100*h)}" r="${i%4+1}" fill="#f3ffff" opacity=".58"/>`).join('');
  return `<svg aria-hidden="true" preserveAspectRatio="xMidYMax meet" viewBox="0 0 ${100*w} ${100*h}">
    <defs><linearGradient id="${id}" x2=".45" y2="1">
    <stop stop-color="#ecffff"/><stop offset=".45" stop-color="#68d5ec"/>
    <stop offset=".7" stop-color="#a3e9f4"/><stop offset="1" stop-color="#4288cb"/></linearGradient>
    <clipPath id="${id}Shape"><path clip-rule="evenodd" d="${blocks}"/></clipPath></defs>
    ${motif?`<defs>
      <linearGradient id="reflection235" x2="0" y1="1" y2="0"><stop stop-color="#cdfaff" stop-opacity=".48"/><stop offset="1" stop-color="#458ac4" stop-opacity="0"/></linearGradient>
      </defs>
      <path d="${blocks}" fill-rule="evenodd" transform="translate(0 ${100*h*1.17}) scale(1 -.17)" fill="url(#reflection235)" opacity=".55"/>`:''}
    <path fill-rule="evenodd" d="${blocks}" fill="url(#${id})"/>
    <g clip-path="url(#${id}Shape)">${guide?'':facets+frost}</g>
    ${motif==='Fjällräv'?'<path fill="#164164" d="M92 250L190 284L151 300Z M408 250L310 284L349 300Z M212 424H288L250 470Z"/>':''}
    <path d="${rim}" stroke="#eeffff" stroke-width="4" fill="none"/>
    <g clip-path="url(#${id}Shape)"><path class="glint235" d="M-150 600L80 -50" stroke="white" opacity=".25" stroke-width="48"/></g></svg>`;
}

function iceRound(round,submit,award=()=>{}){
  const [name,...rows]=chooseIce(round);
  const target=rows.join(''),w=rows[0].length,h=rows.length;
  const cuts=[];
  let errors=0,done=false;
  const current=()=>rows.map((row,y)=>[...row].map((_,x)=>cuts.includes(y*w+x)?'0':'1').join(''));
  const dimensions='--cols:'+w+';--rows:'+h;
  show('Isateljén · '+(round+1)+'/5',`<section class="task20 ice20" style="${dimensions}">
    <div class="plan235"><strong>${name}</strong>
      <div class="model20" aria-label="Förlaga">${iceSurface(rows,'sample235',true)}
        ${[...target].map(v=>`<span aria-label="${v==='1'?'is':'tomt'}"></span>`).join('')}</div>
      <small role="status"></small>
      <button class="zoom236" aria-pressed="false">Förstora</button></div>
    <div class="pan236"><div class="block20"><div class="surface235"></div>
      ${[...target].map((_,i)=>`<button data-ice="${i}" aria-label="Rad ${1+Math.floor(i/w)}, kolumn ${1+i%w}"></button>`).join('')}
    </div></div></section>`,[['Ångra',()=>{cuts.pop();draw()}],['Granska',review]]);
  const block=$('body').querySelector('.block20'),cells=[...block.querySelectorAll('button')];
  const status=$('body').querySelector('[role=status]');
  const pan=block.parentElement,zoom=$('body').querySelector('.zoom236');
  // Show the viewport on the reference, without evaluating any individual cut.
  const model=$('body').querySelector('.model20');
  const frame=document.createElement('i');
  frame.className='frame236';
  model.append(frame);
  function locate(){
    frame.hidden=!pan.classList.contains('large236');
    frame.style.left=100*pan.scrollLeft/pan.scrollWidth+'%';
    frame.style.top=100*pan.scrollTop/pan.scrollHeight+'%';
    frame.style.width=100*pan.clientWidth/pan.scrollWidth+'%';
    frame.style.height=100*pan.clientHeight/pan.scrollHeight+'%';
  }
  pan.onscroll=locate;
  const observer=new ResizeObserver(()=>{
    if(!pan.isConnected)observer.disconnect();
    else locate();
  });
  observer.observe(pan);
  locate();
  zoom.onclick=()=>{
    const large=pan.classList.toggle('large236');
    zoom.textContent=large?'Översikt':'Förstora';
    zoom.setAttribute('aria-pressed',String(large));
    pan.scrollTop=pan.scrollLeft=0;
    locate();
  };
  // Keep the crystal facets in place. Only update the cut outline and clipping path.
  const surface=block.firstElementChild;
  surface.innerHTML=iceSurface(current(),'work235');
  function draw(){
    status.textContent='';
    const outline=[...target].map((_,i)=>cuts.includes(i)?'':
      `M${i%w*100} ${Math.floor(i/w)*100}h100v100h-100Z`).join('');
    surface.querySelectorAll('clipPath path,svg>path[fill-rule]').forEach(path=>path.setAttribute('d',outline));
    surface.querySelector('svg>path[stroke]').setAttribute('d',iceRim(current()));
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
    const precision=collectIce(name,cuts.length,errors);
    show(name,`<div class="reveal235" style="${dimensions}"><div>${iceSurface(rows,'final235',false,name)}</div></div>`,
      [['Visa resultat',()=>{
        if(done)return;
        done=true;award(points);
        submit(true,name+' · '+precision+' % precision · '+errors+' felhugg · +'+points+' kr i kvalitetsbonus');
      }]]);
  }
  draw();
}
