// Pure shift model. Time is elapsed active milliseconds, never the device date.
function kitchenShift25(menu,random=Math.random){
  const state={orders:[],selected:0,served:0,missed:0,errors:0,elapsed:0};
  let serial=0,next=0,deck=[],lastRecipe;
  function recipe(){
    if(!deck.length)deck=menu.slice();
    const available=deck.filter(r=>r!==lastRecipe&&!state.orders.some(o=>o.recipe===r));
    const pool=available.length?available:menu.filter(r=>r!==lastRecipe&&!state.orders.some(o=>o.recipe===r));
    const short=pool.filter(r=>r[1].length<=3);
    const list=short.length&&random()>state.elapsed/60000?short:pool;
    const pick=list[Math.floor(random()*list.length)];
    deck=deck.filter(r=>r!==pick);
    lastRecipe=pick;
    return pick;
  }
  function advance(ms){
    state.elapsed=Math.min(60000,ms);
    const expired=state.orders.filter(o=>ms>=o.end);
    state.missed+=expired.length;
    state.orders=state.orders.filter(o=>ms<o.end);
    if(ms>=60000)return false;
    if(!state.orders.length)next=ms;
    const progress=ms/60000,limit=1+(ms>=20000)+(ms>=40000);
    if(ms>=next&&state.orders.length<limit){
      const life=18000-progress*8500;
      state.orders.push({id:++serial,recipe:recipe(),tray:[],life,end:ms+life});
      next=ms+4200-progress*2500;
    }
    if(!state.orders.some(o=>o.id===state.selected))state.selected=state.orders[0]?.id;
    return true;
  }
  function act(type,value){
    const order=state.orders.find(o=>o.id===state.selected);
    if(!order||state.elapsed>=60000)return;
    if(type==='select'&&state.orders.some(o=>o.id===value))state.selected=value;
    if(type==='item'&&Number.isInteger(value)&&value>=0&&value<6){
      const i=order.tray.indexOf(value);
      if(i<0)order.tray.push(value);
      else order.tray.splice(i,1);
    }
    if(type!=='serve'||!order.tray.length)return;
    if(order.tray.slice().sort().join('')!==order.recipe[1]){
      state.errors++;
      order.end-=1500;
      return false;
    }
    state.served++;
    state.orders=state.orders.filter(o=>o!==order);
    state.selected=state.orders[0]?.id;
    // Keep service continuous for a fast player.
    if(!state.orders.length)next=state.elapsed;
    advance(state.elapsed);
    return true;
  }
  return {state,advance,act};
}

const kitchen25=(()=>{
  // Set to true only once both local sheets have been integrated and reviewed.
  const artwork=false;
  const cities=Object.keys(kitchens25);
  function open(city){
    if(city!==s.city||s.ended)return;
    const site=kitchens25[city],career=site.career||'Restaurang';
    const record='Kök · '+city,key=record+' · '+Math.floor(s.time/24);
    if(s.jobs[key])return show(site.title,'<p>Dagens kökspass är klart. Välkommen tillbaka i morgon!</p>',[]);
    const recipes=site.menu.map(([name,ids])=>`<article><b>${name}</b><span>${[...ids].map(i=>site.items[i]).join(' · ')}</span></article>`).join('');
    show(site.title+' · Recept',`<section class="recipes25">
      <p>Välj kund och varor. Tryck igen för att ta bort. Servera innan tiden tar slut. Fel kostar 1,5 s.</p>
      <div>${recipes}</div><p>60 s · 4 tim · 20 energi · 50 kr + 5 XP per order · Rekord ${s.records?.[record]||0}</p>
      </section>`,[['Starta passet',()=>{if(can(0,20))run(city,site,career,record,key)}]]);
    $('body').scrollTop=0;
  }
  function run(city,site,career,record,key){
    const game=kitchenShift25(site.menu),state=game.state,owner=s;
    const row=cities.indexOf(city);
    function icon(i){
      if(site.pastries)return pastryIconParis(site.pastries[i]);
      if(!artwork)return '<span aria-hidden="true">'+site.icons.split(' ')[i]+'</span>';
      return `<i class="piece25" style="background-position:${i*20}% ${(row-1)*25}%"></i>`;
    }
    const items=site.items.map((name,i)=>`<button data-item="${i}">${icon(i)}<small>${name}</small></button>`).join('');
    show(site.title,`<section class="kitchen25${artwork?' art25':''}" style="--x:${row%2*100}%;--y:${Math.floor(row/2)*50}%">
      <header><b>${site.title}</b><span id="feedback25" role="status"></span><strong id="score25"></strong><time></time></header>
      <div id="orders25"></div><div class="counter25"><div id="plate25"></div><button data-serve>Servera</button></div>
      <div class="pantry25">${items}</div></section>`,[]);
    const root=document.querySelector('.kitchen25'),orders=$('orders25'),plate=$('plate25');
    const serve=root.querySelector('[data-serve]'),buttons=root.querySelectorAll('[data-item]');
    let last=performance.now(),frame,ended=false,signature='',until=0;
    function cleanup(){
      ended=true;cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange',visibility);
      observer.disconnect();
    }
    const observer=new MutationObserver(()=>{if(!root.isConnected||!modal.open)cleanup()});
    observer.observe(modal,{attributes:true,attributeFilter:['open'],subtree:true,childList:true});
    function visibility(){last=performance.now()}
    document.addEventListener('visibilitychange',visibility);
    function finishShift(){
      cleanup();
      if(owner!==s||s.jobs[key])return;
      const n=state.served,wage=n*50,xp=n*5;
      s.records??={};
      s.records[record]=Math.max(n,s.records[record]||0);
      s.jobs[key]=true;
      s.cash+=wage;s.earned+=wage;s.xp+=xp;
      s.career[career]=(s.career[career]||0)+xp;
      if(!s.used.includes(site.place))s.used.push(site.place);
      tick(4,20);
      finish(site.title+' · '+wage+' kr',{title:'Kökspasset är klart',ok:n>0,
        message:n?'Du serverade '+n+' beställningar.':'Inga beställningar serverades.',
        rows:[['Lön',wage+' kr'],['Resenärs-XP','+'+xp],[career+' · XP','+'+xp],
          ['Felserveringar',state.errors],['Gäster som gick',state.missed],['Rekord',s.records[record]]]});
    }
    function sync(){
      if(ended||!modal.open||!root.isConnected||owner!==s){cleanup();return false}
      const now=performance.now(),delta=document.hidden?0:Math.max(0,now-last);
      last=now;
      const missed=state.missed;
      if(!game.advance(state.elapsed+delta)){finishShift();return false}
      if(state.missed!==missed)notice('Kunden gick');
      return true;
    }
    function notice(text){$('feedback25').textContent=text;until=state.elapsed+1100}
    function draw(){
      const active=state.orders.find(o=>o.id===state.selected);
      const sig=state.orders.map(o=>o.id).join('-')+':'+state.selected+':'+active?.tray;
      if(sig!==signature){
        signature=sig;
        orders.innerHTML=state.orders.map(o=>`<button data-select="${o.id}" aria-pressed="${o===active}"><b>${o.recipe[0]}</b><span></span><i></i></button>`).join('');
        const tray=active?.tray||[];
        const layers=tray.slice().sort();
        // Transparent, registered layers share one origin and stack in recipe order.
        const assemble=artwork&&!site.pastries;
        plate.classList.toggle('stack25',assemble);
        plate.innerHTML=assemble?layers.map(i=>`<i class="piece25" role="img" aria-label="${site.items[i]}" style="background-position:${i*20}% ${(row-1)*25}%"></i>`).join(''):layers.map(i=>`<button data-item="${i}" aria-label="Ta bort ${site.items[i]}">${icon(i)}</button>`).join('');
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',tray.includes(i)));
        serve.disabled=!tray.length;
        $('score25').textContent=state.served+' klara';
      }
      state.orders.forEach((o,i)=>{
        const b=orders.children[i],ratio=Math.max(0,(o.end-state.elapsed)/o.life);
        const seconds=Math.ceil(ratio*o.life/1000)+' s';
        if(b.children[1].textContent!==seconds)b.children[1].textContent=seconds;
        b.lastChild.style.transform='scaleX('+ratio+')';
        b.classList.toggle('urgent25',ratio<.25);
      });
      const time=root.querySelector('time'),left=Math.ceil((60000-state.elapsed)/1000)+' s';
      if(time.textContent!==left)time.textContent=left;
      if(until&&state.elapsed>=until){$('feedback25').textContent='';until=0}
    }
    root.onclick=e=>{
      const b=e.target.closest('button');
      const before=state.selected;
      if(!b||!sync())return;
      if(before!==state.selected){draw();return}
      const d=b.dataset;
      const result=d.serve!==undefined?game.act('serve'):d.select?game.act('select',+d.select):game.act('item',+d.item);
      if(result!==undefined){
        sound12.effect(result?'correct':'incorrect');
        notice(result?'+50 kr':'Fel · −1,5 s');
      }
      draw();
    };
    function loop(){if(sync()){draw();frame=requestAnimationFrame(loop)}}
    loop();
  }
  return {open,offer:city=>['Kökspass · '+kitchens25[city].title,()=>open(city)]};
})();
