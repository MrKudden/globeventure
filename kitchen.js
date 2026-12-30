// Stable seats keep other targets still when someone leaves.
function serviceShift25(menu,random=Math.random){
  const state={elapsed:0,orders:[],served:0,items:0,wrong:0,missed:0};
  const arrival=[0,0,18000,39000];
  let serial=0;
  function pick(xs){return xs[Math.floor(random()*xs.length)]}
  function leave(o){
    state.orders[o.seat]=null;
    arrival[o.seat]=state.elapsed+1100-state.elapsed*.01;
  }
  function advance(ms){
    state.elapsed=Math.min(ms,60000);
    if(ms>=60000)return false;
    arrival.forEach((at,seat)=>{
      const o=state.orders[seat];
      if(o){
        if(ms>=o.end){state.missed++;leave(o)}
        return;
      }
      if(ms<at)return;
      const faces=[0,1,2,3,4,5].filter(f=>!state.orders.some(c=>c?.face===f));
      const count=1+Number(random()<ms/32000)+Number(random()<(ms-25000)/35000);
      const products=[];
      for(let i=0;i<count;i++){
        const pool=menu.map((_,j)=>j).filter(j=>!products.includes(j));
        const distinct=pool.filter(j=>!state.orders.some(c=>c?.products[c.index]===j));
        products.push(pick(!i&&distinct.length?distinct:pool));
      }
      const life=17500-ms*.16+2600*(count-1);
      state.orders[seat]={seat,id:++serial,face:pick(faces),life,end:ms+life,products,index:0};
    });
    return true;
  }
  function drop(product,id){
    const o=state.orders.find(c=>c&&c.id===id);
    if(!o||state.elapsed>=60000)return;
    if(o.products[o.index]!==product){
      state.wrong++;o.end-=1400;
      if(o.end<=state.elapsed){state.missed++;leave(o)}
      return 'wrong';
    }
    state.items++;
    if(++o.index===o.products.length){state.served++;leave(o);return 'served'}
    return 'checked';
  }
  return {state,advance,drop};
}

const kitchen25=(()=>{
  function open(){
    if(!developerMode||s.city!=='Rom'||s.ended)return;
    const key='Kök · Rom · '+Math.floor(s.time/24);
    if(s.jobs[key])return show('Servering','<p>Dagens pass är klart.</p>',[]);
    show('Servering · Trattoria Roma','<p>Dra från disken till gästen i bildordning, från vänster till höger. Fel vara kostar lite tålamod. Varje komplett beställning ger 50 kr och 5 XP.</p>',
      [['Starta · 60 s · 20 energi',()=>{if(can(0,20))run(key,romeService25)}]]);
  }
  function run(key,menu){
    const game=serviceShift25(menu),state=game.state,owner=s;
    show('Servering',`<section class="service25">
      <div class="guests25"></div>
      <div class="shelf25">${menu.map(([name,icon],i)=>`<div data-product="${i}">${icon}<b>${name}</b></div>`).join('')}</div>
      <aside><time></time><strong></strong></aside>
    </section>`,[]);
    const root=document.querySelector('.service25'),find=q=>root.querySelector(q);
    const guests=find('.guests25');
    let frame,last=performance.now(),done=false,drag,orderKey;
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
      finish('Servering · '+wage+' kr',{title:'Passet är klart',ok:n>0,
        message:n+' kompletta beställningar',rows:[['Lön',wage+' kr'],['Resenärs-XP','+'+xp],['Restaurang · XP','+'+xp],
        ['Produkter',state.items],['Felserveringar',state.wrong],['Gäster som gick',state.missed],['Rekord',s.records[record]]]});
    }
    function sync(){
      if(done||!root.isConnected||!modal.open||owner!==s){cleanup();return false}
      const now=performance.now(),delta=document.hidden?0:Math.max(0,now-last);
      last=now;
      if(!game.advance(state.elapsed+delta)){end();return false}
      return true;
    }
    function text(el,value){if(el.textContent!==value)el.textContent=value}
    function draw(){
      const ms=state.elapsed,ids=state.orders.map(c=>c&&c.id+'-'+c.index).join();
      if(ids!==orderKey){
        orderKey=ids;
        guests.innerHTML=state.orders.map(c=>!c?'<div></div>':`<div data-guest="${c.id}">
          <i style="background-position:${c.face%3*50}% ${Math.floor(c.face/3)*100}%"></i>
          <div>${c.products.map((item,j)=>`<span aria-label="${menu[item][0]}" class="${j<c.index?'checked25':''}">${menu[item][1]}</span>`).join('')}</div>
          <b><em></em></b></div>`).join('');
      }
      state.orders.forEach((c,i)=>{
        if(!c)return;
        const bar=guests.children[i].querySelector('em'),ratio=(c.end-ms)/c.life;
        bar.style.transform='scaleX('+ratio+')';
        bar.style.background=ratio<.25?'#ed5436':ratio<.5?'#edac41':'#52ce92';
      });
      text(find('time'),Math.ceil((60000-ms)/1000)+' s');
      text(find('strong'),state.served*50+' kr');
    }
    function move(e){drag.ghost.style.transform=`translate3d(${e.clientX-drag.size/2}px,${e.clientY-drag.size*.85}px,0)`}
    function reset(){
      if(!drag)return;
      const {ghost,id}=drag;drag=null;
      ghost.remove();
      if(root.hasPointerCapture(id))root.releasePointerCapture(id);
    }
    root.onpointerdown=e=>{
      const source=e.target.closest('[data-product]');
      if(!source||drag||e.button!==0||!sync())return;
      e.preventDefault();
      root.setPointerCapture(e.pointerId);
      const ghost=source.querySelector('svg').cloneNode(true);
      ghost.setAttribute('class','ghost25');
      root.append(ghost);
      drag={id:e.pointerId,product:+source.dataset.product,ghost,size:ghost.getBoundingClientRect().width};
      move(e);
    };
    root.onpointermove=e=>{if(drag?.id===e.pointerId)move(e)};
    root.onpointercancel=root.onlostpointercapture=e=>{if(drag?.id===e.pointerId)reset()};
    root.onpointerup=e=>{
      if(!sync()||drag?.id!==e.pointerId)return;
      const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-guest]');
      const result=game.drop(drag.product,Number(target?.dataset.guest));
      if(result==='wrong'){
        target.classList.add('reject25');setTimeout(()=>target.classList.remove('reject25'),320);
        sound12.effect('incorrect');
      }else if(result){
        sound12.effect('correct');
        if(result==='served'){
          const check=document.createElement('span');
          check.className='served25';check.textContent='✓';
          check.style.left=target.offsetLeft+target.offsetWidth/2+'px';
          guests.append(check);setTimeout(()=>check.remove(),450);
        }
      }
      reset();draw();
    };
    function loop(){if(sync()){draw();frame=requestAnimationFrame(loop)}}
    loop();
  }
  return {open};
})();
