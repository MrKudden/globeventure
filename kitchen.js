function kitchenShift25(random=Math.random){
  const s={elapsed:0,orders:[],boards:[[],[]],oven:null,served:0,missed:0,burnt:0,wrong:0};
  let serial=0,next=0,deck=[],last;
  function invite(){
    const available=r=>r!==last&&!s.orders.some(o=>o.recipe===r);
    if(!deck.some(available))deck=pizzaMenu25.slice();
    const pool=deck.filter(available),simple=pool.filter(r=>r[1].length===3);
    const choices=simple.length&&random()>s.elapsed/60000?simple:pool;
    last=choices[Math.floor(random()*choices.length)];
    deck.splice(deck.indexOf(last),1);
    const faces=[0,1,2,3,4,5].filter(f=>!s.orders.some(o=>o.face===f));
    const life=24000-s.elapsed*.16;
    s.orders.push({id:++serial,face:faces[Math.floor(random()*faces.length)],recipe:last,life,end:s.elapsed+life});
    next=s.elapsed+9500-s.elapsed*.09;
  }
  function advance(ms){
    s.elapsed=Math.min(60000,ms);
    const valid=s.orders.filter(o=>o.end>ms);
    s.missed+=s.orders.length-valid.length;
    s.orders=valid;
    if(ms>=60000)return false;
    const oven=s.oven;
    if(oven&&ms>=oven.burn&&!oven.burnt){oven.burnt=true;s.burnt++}
    if(oven&&ms>=oven.burn+1700)s.oven=null;
    if(!s.orders.length||(ms>=next&&s.orders.length<1+(ms>=10500)+(ms>=34000)))invite();
    return true;
  }
  function drop(from,to){
    if(s.elapsed>=60000)return;
    const dough=s.boards[to];
    if(from.startsWith('i')&&dough&&!dough.cooked){
      const id=+from.slice(1);
      if(!pantry25[id]||dough.includes(id))return;
      dough.push(id);return 'added';
    }
    const hot=from==='oven';
    const pie=hot?s.oven?.pie:s.boards[from];
    if(!pie?.length)return;
    if(hot&&(s.oven.burnt||s.elapsed<s.oven.ready))return;
    if(!hot&&!pie.cooked){
      if(to==='undo'){pie.pop();return 'undo'}
      if(to!=='oven'||s.oven)return;
      s.oven={pie,ready:s.elapsed+2200,burn:s.elapsed+8000-s.elapsed*.035};
      s.boards[from]=[];
      return 'bake';
    }
    if(hot&&dough&&!dough.length){
      pie.cooked=true;s.boards[to]=pie;s.oven=null;
      return 'park';
    }
    if(to!=='bin'){
      const order=s.orders.find(o=>'c'+o.id===to);
      if(!order)return;
      if(pie.slice().sort().join('')!==order.recipe[1]){s.wrong++;return 'wrong'}
      s.orders.splice(s.orders.indexOf(order),1);
      s.served++;
      if(!s.orders.length)invite();
    }
    if(hot)s.oven=null;else s.boards[from]=[];
    return to==='bin'?'discard':'served';
  }
  return {state:s,advance,drop};
}

const kitchen25=(()=>{
  function open(){
    if(!developerMode||s.city!=='Rom'||s.ended)return;
    const key='Kök · Rom · '+Math.floor(s.time/24);
    if(s.jobs[key])return show('Pizzerian','<p>Dagens pass är klart.</p>',[]);
    show('Pizzerian · Trattoria Roma',`<section class="recipes25">
      <p>Dra varor till valfri deg. Tryck på degen för att ångra senaste valet. Dra pizzan till ugnen.</p>
      <div>${pizzaMenu25.map(([name,ids])=>`<article><b>${name}</b><span>${[...ids].map(i=>pantry25[i]).join(' · ')}</span></article>`).join('')}</div>
      <p>Grönt = klar! Dra till kunden eller en tom arbetsyta. Väntar du för länge bränns pizzan. Släng felbak i korgen.</p>
      </section>`,[['Starta · 60 s · 20 energi',()=>{if(can(0,20))run(key)}]]);
    $('body').scrollTop=0;
  }
  function run(key){
    const game=kitchenShift25(),state=game.state,owner=s;
    show('Pizzerian',`<section class="pizzeria25">
      <div class="guests25"></div>
      <div class="bench25">
        <div class="board25" data-zone="0"></div><div class="board25" data-zone="1"></div>
        <div class="oven25" data-zone="oven"><div class="fire25"></div><div class="inside25"></div><b></b><span><i></i></span></div>
      </div>
      <div class="shelf25">${pantry25.map((label,i)=>`<div data-zone="i${i}"><i class="layer25 t${i}">${'<em></em>'.repeat(5)}</i><b>${label}</b></div>`).join('')}</div>
      <aside><time></time><strong></strong><div data-zone="bin" aria-label="Släng pizza"><svg viewBox="0 0 32 32" width="32" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 8h22M12 7V4h8v3M8 11l2 17h12l2-17M14 13v11m4-11v11"/></svg></div></aside>
    </section>`,[]);
    const root=document.querySelector('.pizzeria25'),find=q=>root.querySelector(q);
    const guests=find('.guests25'),oven=find('.oven25'),boards=root.querySelectorAll('.board25');
    let frame,last=performance.now(),done=false,drag,orderKey,ovenKey;
    function cleanup(){
      done=true;cancelAnimationFrame(frame);reset();
      observer.disconnect();document.removeEventListener('visibilitychange',visibility);
    }
    const observer=new MutationObserver(()=>{if(!root.isConnected||!modal.open)cleanup()});
    observer.observe(modal,{attributes:true,attributeFilter:['open'],subtree:true,childList:true});
    function visibility(){last=performance.now();reset()}
    document.addEventListener('visibilitychange',visibility);
    function end(){
      cleanup();
      if(owner!==s||s.jobs[key])return;
      const n=state.served,wage=n*50,xp=n*5,record='Kök · Rom';
      s.records??={};s.records[record]=Math.max(n,s.records[record]||0);
      s.jobs[key]=true;s.cash+=wage;s.earned+=wage;s.xp+=xp;
      s.career.Restaurang=(s.career.Restaurang||0)+xp;
      if(!s.used.includes('Trattoria Roma'))s.used.push('Trattoria Roma');
      tick(4,20);
      finish('Pizzerian · '+wage+' kr',{title:'Kökspasset är klart',ok:n>0,
        message:n+' pizzor serverade',rows:[['Lön',wage+' kr'],['Resenärs-XP','+'+xp],['Restaurang · XP','+'+xp],
        ['Brända',state.burnt],['Felserveringar',state.wrong],['Gäster som gick',state.missed],['Rekord',s.records[record]]]});
    }
    function sync(){
      if(done||!root.isConnected||!modal.open||owner!==s){cleanup();return false}
      const now=performance.now(),delta=document.hidden?0:Math.max(0,now-last);
      last=now;
      if(!game.advance(state.elapsed+delta)){end();return false}
      if(drag?.from==='oven'&&(!state.oven||state.oven.burnt))reset();
      return true;
    }
    function text(el,value){if(el.textContent!==value)el.textContent=value}
    function draw(){
      const ms=state.elapsed,o=state.oven,ids=state.orders.map(c=>c.id).join();
      if(ids!==orderKey){
        orderKey=ids;
        guests.innerHTML=state.orders.map(c=>`<div data-zone="c${c.id}"><i style="background-position:${c.face%3*50}% ${Math.floor(c.face/3)*100}%"></i><div><b>${c.recipe[0]}</b><span><i></i></span></div></div>`).join('');
      }
      state.orders.forEach((c,i)=>{
        const el=guests.children[i],ratio=(c.end-ms)/c.life;
        el.querySelector('span i').style.transform='scaleX('+ratio+')';
        el.classList.toggle('urgent25',ratio<.28);
      });
      state.boards.forEach((a,i)=>{
        const key=String(!!a.cooked)+a.join();
        if(boards[i].dataset.key===key)return;
        boards[i].dataset.key=key;
        boards[i].innerHTML=pizzaArt25(a,a.cooked)+(a.cooked?'<b>✓</b>':'');
      });
      const stage=!o?'empty':o.burnt?'burnt':ms>=o.ready?'ready':'baking';
      if(stage!==ovenKey){
        ovenKey=stage;oven.dataset.stage=stage;
        find('.inside25').innerHTML=o?pizzaArt25(o.pie,ms>=o.ready):'';
        text(oven.querySelector('b'),{empty:'Ugn',baking:'Gräddas',ready:'✓ Klar',burnt:'Bränd'}[stage]);
      }
      if(o)oven.querySelector('span i').style.transform='scaleX('+Math.max(0,ms<o.ready?1-(o.ready-ms)/2200:(o.burn-ms)/(o.burn-o.ready))+')';
      text(find('time'),Math.ceil((60000-ms)/1000)+' s');
      text(find('strong'),state.served*50+' kr');
    }
    // Same captured pointer and finger-relative drag copy as the conveyor.
    function move(e){drag.ghost.style.transform=`translate3d(${e.clientX-drag.dx}px,${e.clientY-drag.dy}px,0)`}
    function reset(){
      if(!drag)return;
      const {ghost,id,origin}=drag;drag=null;
      ghost.remove();origin.classList.remove('lift25');
      if(root.hasPointerCapture(id))root.releasePointerCapture(id);
    }
    root.onpointerdown=e=>{
      if(drag||e.button!==0||!sync())return;
      const origin=e.target.closest('[data-zone]'),from=origin?.dataset.zone;
      if(!from)return;
      const item=from.startsWith('i');
      if(!item&&(from==='oven'?ovenKey!=='ready':!state.boards[from]?.length))return;
      e.preventDefault();
      const el=origin.querySelector(item?'.layer25':'.pie25'),box=el.getBoundingClientRect();
      const ghost=el.cloneNode(true);
      ghost.classList.add('ghost25');ghost.style.width=box.width+'px';ghost.style.height=box.height+'px';
      root.append(ghost);origin.classList.add('lift25');
      drag={from,origin,ghost,id:e.pointerId,x:e.clientX,y:e.clientY,dx:box.width/2,dy:box.height*.7};
      root.setPointerCapture(e.pointerId);move(e);
    };
    root.onpointermove=e=>{if(drag?.id===e.pointerId)move(e)};
    root.onpointercancel=root.onlostpointercapture=e=>{if(drag?.id===e.pointerId)reset()};
    root.onpointerup=e=>{
      if(!sync()||drag?.id!==e.pointerId)return;
      const {from,x,y,ghost}=drag;
      const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-zone]');
      const tap=Math.hypot(x-e.clientX,y-e.clientY)<9;
      const to=tap&&from===target?.dataset.zone?'undo':target?.dataset.zone;
      const result=game.drop(from,to);
      if(result==='served'){
        move(e);
        const token=ghost.cloneNode(true);
        root.append(token);
        token.classList.add('serve25');
        setTimeout(()=>token.remove(),480);
        sound12.effect('correct');
      }
      if(result==='wrong'){
        target.classList.add('reject25');setTimeout(()=>target.classList.remove('reject25'),380);
        sound12.effect('incorrect');
      }
      reset();draw();
    };
    function loop(){if(sync()){draw();frame=requestAnimationFrame(loop)}}
    loop();
  }
  return {open};
})();
