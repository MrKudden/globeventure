// The map owns only ephemeral view state. The saved journey remains in s.
const atlas=(()=>{
  const reduced=()=>!motionEnabled09||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money=n=>n.toLocaleString('sv-SE')+' kr';
  const name=n=>n==='Rio'?'Rio de Janeiro':n;
  const arrival={Stockholm:'map',London:'arrival',Paris:'arrivalParis',Rom:'arrivalRome',Kairo:'arrivalCairo',Tokyo:'arrivalTokyo',
    Bangkok:'arrivalBangkok',Sydney:'arrivalSydney','New York':'arrivalNewYork',Rio:'arrivalRio',Kiruna:'arrivalKiruna'};
  const classic={
    Stockholm:['Stadshuset · Kungliga slottet · Vasamuseet','Museivärd · Köksbiträde · Fiskhamnen','Elias fotograf · Noras antikaffär'],
    London:['Big Ben · Tower Bridge · Buckingham Palace · British Museum · Hyde Park','Museiassistent · Pubbiträde · Postterminalen','Camden Market'],
    Paris:['Eiffeltornet · Louvren · Notre-Dame · Triumfbågen · Montmartre · Luxemburgträdgården','Bistrobiträde · Bageriet','Montmartre'],
    Rom:['Peterskyrkan · Pantheon · Piazza Navona · Fontana di Trevi · Colosseum · Forum Romanum','Trattoriabiträde · Pizzabagare','Giulias utgrävning'],
    Kairo:['Gizas pyramider · Sfinxen · Egyptiska museet · Kairos citadell · Khan el-Khalili · Al-Azhar-moskén','Fyndassistent · Basarsäljare','Flodguidens uppdrag · Matvandringen']
  };
  function details(city){
    if(classic[city])return classic[city];
    const [places,jobs]=({Tokyo:[tokyoPlaces,tokyoJobs],Bangkok:[bangkokPlaces,bangkokJobs],
      Sydney:[sydneyPlaces,sydneyJobs],'New York':[nyPlaces,nyJobs],Rio:[rioPlaces,rioJobs],
      Kiruna:[kirunaPlaces,kirunaJobs]})[city]||[[],{}];
    return [places.filter(p=>p.icon===0).map(p=>p.name),Object.values(jobs).map(j=>j.role),
      places.filter(p=>p.quest).map(p=>p.name)].map(a=>a.join(' · '));
  }
  const status=n=>n===s.city?'Här är du':s.cities.includes(n)?'Besökt':'Obesökt';
  const paths=Object.fromEntries(Object.entries(atlasPaths).map(([k,v])=>[k,new Path2D(v)]));
  const images=['sea21','land21'].map(id=>{
    const img=new Image();img.src='assets/'+id+'.webp';return img;
  });
  const ready=Promise.all(images.map(im=>im.decode().catch(()=>null)));
  // Natural Earth I forward projection, as in d3-geo (license in ATLAS.md).
  function project(lon,lat){
    const phi=lat*Math.PI/180,u=phi*phi,v=u*u;
    return [900+320*lon*Math.PI/180*(.8707-.131979*u+v*(-.013791+v*(.003971*u-.001529*v))),
      460-320*phi*(1.007226+u*(.015085+v*(-.044475+.028874*u-.005916*v)))];
  }
  const points=new Map(destinations.map(([city,lon,lat])=>[city,project(lon,lat)]));
  const arcs=new Map();
  function arc(from,to){
    const key=from+'→'+to;
    if(arcs.has(key))return arcs.get(key);
    const [a,b]=[from,to].map(n=>{
      const [,lon,lat]=destinations.find(d=>d[0]===n),x=lon*Math.PI/180,y=lat*Math.PI/180;
      return [Math.cos(y)*Math.cos(x),Math.cos(y)*Math.sin(x),Math.sin(y)];
    });
    const angle=Math.acos(Math.max(-1,Math.min(1,a.reduce((sum,v,i)=>sum+v*b[i],0))));
    const route=Array.from({length:101},(_,i)=>{
      if(!angle)return points.get(from);
      const [x,y,z]=a.map((v,j)=>v*Math.sin(angle*(1-i/100))+b[j]*Math.sin(angle*i/100));
      return project(Math.atan2(y,x)*180/Math.PI,Math.atan2(z,Math.hypot(x,y))*180/Math.PI);
    });
    arcs.set(key,route);return route;
  }
  function line(ctx,route,screen,color,width,dash=[]){
    ctx.beginPath();
    route.forEach(([x,y],i)=>{
      const p=screen(x,y);
      if(!i||Math.abs(x-route[i-1][0])>500)ctx.moveTo(...p);
      else ctx.lineTo(...p);
    });
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([]);
  }
  function terrain(ctx,scale){
    const land=images[1];
    ctx.strokeStyle='#205e6736';ctx.lineWidth=.65/scale;ctx.stroke(paths.grid);
    ctx.lineJoin='round';
    for(const [color,w] of [['#f5f7cc33',10],['#fff6d49c',4],['#346b65',1.8]]){
      ctx.strokeStyle=color;ctx.lineWidth=w/scale;ctx.stroke(paths.coast);
    }
    ctx.save();ctx.clip(paths.coast,'evenodd');
    ctx.fillStyle='#c8c083';ctx.fillRect(0,0,1800,920);
    if(land.naturalWidth)ctx.drawImage(land,0,0,1800,920);
    ctx.restore();
    ctx.strokeStyle='#765531ac';ctx.lineWidth=.8/scale;ctx.stroke(paths.borders);
  }
  let cache;
  function paint(ctx,w,h,view,moving){
    const {x,y,k}=view;
    ctx.fillStyle='#79bdbd';ctx.fillRect(0,0,w,h);
    if(images[0].naturalWidth)ctx.drawImage(images[0],0,0,w,h);
    ctx.save();ctx.translate(w/2-x*k,h/2-y*k);ctx.scale(k,k);
    if(moving&&cache)ctx.drawImage(cache,0,0,1800,920);
    else terrain(ctx,k);
    ctx.restore();
  }
  ready.then(()=>{
    cache=document.createElement('canvas');cache.width=2700;cache.height=1380;
    const c=cache.getContext('2d');c.scale(1.5,1.5);terrain(c,1);
  });
  function surface(canvas,w,h){
    const d=Math.min(2,devicePixelRatio);
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
      canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
    }
    const ctx=canvas.getContext('2d');ctx.setTransform(d,0,0,d,0,0);return ctx;
  }
  const symbols={
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',
    pin:'<path d="M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/>',
    trip:'<circle cx="5" cy="6" r="3"/><circle cx="19" cy="18" r="3"/><path d="M8 6h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9"/>',
    links:'<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="m8 11 8-5M8 13l8 5"/>',
    search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
  };
  const icon=id=>`<svg viewBox="0 0 24 24" aria-hidden="true">${symbols[id]}</svg>`;
  const compass=`<svg class="rose21" viewBox="-50 -59 100 109" aria-hidden="true">
    <g fill="none" stroke="#184940"><circle r="34"/><circle r="30"/><circle r="37" stroke-dasharray="1 3"/></g>
    ${Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45}) scale(${i%2?.62:1})" stroke="#194f49" stroke-width=".8">
    <path d="M0 -46L8 0H0Z" fill="#f3da96"/><path d="M0 -46L-8 0H0Z" fill="#194f49"/></g>`).join('')}
    <circle r="5" fill="#d7a64e" stroke="#184940"/><text y="-47" text-anchor="middle" fill="#103f38" font-size="13" font-weight="bold">N</text></svg>`;
  const modes=['Destinationer','Min resa','Reseförbindelser'];
  let session;
  function open(resume=false){
    if(!resume||!session)session={mode:0,view:null};
    const state=session;
    const history=s.trips.filter(t=>points.has(t.from)&&points.has(t.to));
    const links=playableCities.filter(n=>travelOptions(s.city,n).length).map(to=>({from:s.city,to}));
    const layers=[[],history,links].map(list=>{
      const unique=new Map();
      for(const {from,to} of list){
        const id=[from,to].sort().join('/');
        if(!unique.has(id))unique.set(id,arc(from,to));
      }
      return [...unique.values()];
    });
    show('Världsatlas',`<section class="atlas21" aria-label="Världsatlas">
      <header><b>${icon('globe')} Världsatlas</b><div class="modes21">${modes.map((m,i)=>`<button data-mode="${i}">${icon(['pin','trip','links'][i])}${m}</button>`).join('')}</div>
      <label>${icon('search')}<span>Hitta stad</span><select class="atlasPicker" aria-label="Hitta stad"><option value="">Hitta stad</option>
      ${playableCities.slice().sort((a,b)=>a.localeCompare(b,'sv')).map(n=>`<option value="${n}">${name(n)}</option>`).join('')}</select></label></header>
      <div class="stage21" tabindex="0" aria-label="Karta. Zooma med plus och minus, flytta med piltangenter.">
        <canvas></canvas><div class="pins21"></div>${compass}
        <div class="tools21"><button aria-label="Zooma in">+</button><button aria-label="Zooma ut">−</button><button aria-label="Världsöversikt">${icon('globe')}</button></div>
        <div class="key21"><span>Här är du</span><span>Besökt</span><span>Obesökt</span></div>
        <aside hidden></aside>
      </div></section>`,[]);
    const root=$('body').firstChild,stage=root.querySelector('.stage21'),canvas=stage.querySelector('canvas'),
      pins=stage.querySelector('.pins21'),card=stage.querySelector('aside'),picker=root.querySelector('select');
    let w,h,base,view,anim,frame,gesture;
    const fingers=new Map();
    const screen=(x,y)=>[w/2+(x-view.x)*view.k,h/2+(y-view.y)*view.k];
    const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
    function dismiss(){
      card.hidden=true;card.replaceChildren();picker.value='';
    }
    function select(n){
      picker.value=n;
      const [sights,jobs,missions]=details(n);
      card.hidden=false;
      card.innerHTML=`<button class="dismiss21" aria-label="Stäng destinationskort">×</button>
        <div class="hero21"><img src="${A[arrival[n]]}" alt=""><div><small>${country09[n][0]} · ${status(n)}</small>
        <h3>${name(n)}${n==='Kiruna'?' · Bonus':''}</h3></div></div>
        <dl>${[sights,jobs,missions].map((v,i)=>`<dt>${['Sevärdheter','Yrken','Uppdrag'][i]}</dt><dd>${v}</dd>`).join('')}</dl>
        ${n===s.city?'': '<button class="atlasGo">Visa resealternativ →</button>'}`;
      card.querySelector('.dismiss21').onclick=dismiss;
      if(n!==s.city)card.querySelector('.atlasGo').onclick=()=>options(n);
    }
    picker.onchange=()=>picker.value?select(picker.value):dismiss();
    function draw(moving=false){
      if(!root.isConnected||!modal.open||!w||!view)return;
      const ctx=surface(canvas,w,h);
      paint(ctx,w,h,view,moving);
      for(const path of layers[state.mode]){
        line(ctx,path,screen,'#fff6ccbf',3.6);
        line(ctx,path,screen,state.mode===1?'#933d27':'#174e53',1.9,state.mode===1?[]:[5,4]);
      }
      const groups=[];
      for(const [n,p] of points){
        const [x,y]=screen(...p);
        if(x<0||y<0||x>w||y>h)continue;
        let g=groups.find(a=>Math.hypot(a.x-x,a.y-y)<46);
        if(!g)groups.push(g={x,y,names:[]});
        g.names.push(n);
      }
      // Merge again after centering so that adjacent touch targets never coincide.
      for(let i=0;i<groups.length;i++){
        const g=groups[i];
        const positions=g.names.map(n=>screen(...points.get(n)));
        g.x=positions.reduce((a,p)=>a+p[0],0)/positions.length;
        g.y=positions.reduce((a,p)=>a+p[1],0)/positions.length;
        const earlier=groups.slice(0,i).find(a=>Math.hypot(a.x-g.x,a.y-g.y)<44);
        if(earlier){earlier.names.push(...g.names);groups.splice(i--,1)}
      }
      const occupied=groups.map(g=>[g.x-19,g.y-19,g.x+19,g.y+19]);
      if(stage.dataset.note)occupied.push([w/2-92,8,w/2+92,45]);
      const bounds=stage.getBoundingClientRect();
      for(const el of stage.querySelectorAll('.tools21,.key21,.rose21')){
        const r=el.getBoundingClientRect();
        occupied.push([r.left-bounds.left,r.top-bounds.top,r.right-bounds.left,r.bottom-bounds.top]);
      }
      const clear=([l,t,r,b])=>l>=3&&t>=3&&r<w-3&&b<h-3&&!occupied.some(([a,c,d,e])=>l<d&&r>a&&t<e&&b>c);
      const nodes=[];
      ctx.font='bold 14px Georgia';
      for(const {x,y,names} of groups){
        const n=names[0],multi=names.length>1,here=names.includes(s.city);
        const b=document.createElement('button');
        b.className='mark21 '+(here?'here21':names.every(c=>s.cities.includes(c))?'been21':'')+(multi?' group21':'');
        b.style.left=x+'px';b.style.top=y+'px';
        b.dataset.cities=names.join('|');
        b.setAttribute('aria-label',multi?'Zooma in · '+names.map(name).join(', '):name(n)+' · '+status(n));
        b.innerHTML='<i>'+(multi?names.length:here?'★':'')+'</i>';
        b.onclick=()=>{
          if(multi){
            const ps=names.map(c=>points.get(c)),xx=ps.map(p=>p[0]),yy=ps.map(p=>p[1]);
            const span=Math.max(Math.max(...xx)-Math.min(...xx),Math.max(...yy)-Math.min(...yy),.1);
            if(view.k>=base*63){
              card.hidden=false;
              card.innerHTML='<button class="dismiss21" aria-label="Stäng">×</button><div class="near21"></div>';
              card.firstChild.onclick=dismiss;
              for(const city of names){
                const choice=document.createElement('button');
                choice.textContent=name(city);choice.onclick=()=>select(city);
                card.lastChild.append(choice);
              }
              return;
            }
            go({x:(Math.min(...xx)+Math.max(...xx))/2,y:(Math.min(...yy)+Math.max(...yy))/2,
              k:Math.max(view.k*2,Math.min(view.k*8,Math.min(w,h)*.55/span))});
          }else select(n);
        };
        nodes.push(b);
        if(!multi){
          const width=Math.ceil(ctx.measureText(name(n)).width)+19;
          for(const [l,t] of [[x-width/2,y+18],[x-width/2,y-41],[x+20,y-12],[x-width-20,y-12]]){
            const rect=[l,t,l+width,t+23];
            if(!clear(rect))continue;
            occupied.push(rect);
            const tag=document.createElement('span');tag.textContent=name(n);tag.className='tag21';
            tag.style.cssText='left:'+l+'px;top:'+t+'px;width:'+width+'px';
            nodes.push(tag);break;
          }
        }
      }
      pins.replaceChildren(...nodes);
      if(!moving&&view.k/base<3){
        ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.font='italic '+clamp(w/84,11,18)+'px Georgia';ctx.fillStyle='#16535bc9';
        for(const [text,lon,lat] of [['Atlanten',-33,16],['Stilla havet',-139,-13],['Indiska oceanen',78,-20]]){
          const [x,y]=screen(...project(lon,lat)),r=ctx.measureText(text).width/2;
          if(clear([x-r,y-10,x+r,y+10]))ctx.fillText(text,x,y);
        }
      }
      state.view={x:view.x,y:view.y,z:view.k/base};
      stage.dataset.zoom=(view.k/base).toFixed(2);
    }
    function bounded({x,y,k}){
      k=clamp(k,base,64*base);
      const dx=Math.max(0,900-w*.33/k),dy=Math.max(0,460-h*.33/k);
      return {x:clamp(x,900-dx,900+dx),y:clamp(y,460-dy,460+dy),k};
    }
    function go(target,smooth=true){
      dismiss();cancelAnimationFrame(anim);cancelAnimationFrame(frame);
      const start=view,end=bounded(target),time=performance.now();
      function tick(now){
        if(!root.isConnected||!modal.open)return;
        const t=!smooth||reduced()?1:1-Math.pow(1-Math.min(1,(now-time)/340),3);
        const k=start.k*(end.k/start.k)**t;
        view={k,x:end.x+(start.x-end.x)*(1-t)*start.k/k,y:end.y+(start.y-end.y)*(1-t)*start.k/k};
        draw(t<1);
        if(t<1)anim=requestAnimationFrame(tick);
      }
      tick(time);
    }
    function zoom(factor,x=w/2,y=h/2){
      if(!view)return;
      const k=clamp(view.k*factor,base,base*64);
      go({x:view.x+(x-w/2)*(1/view.k-1/k),y:view.y+(y-h/2)*(1/view.k-1/k),k});
    }
    function overview(){if(view)go({x:900,y:460,k:base})}
    const tools=stage.querySelectorAll('.tools21 button');
    tools[0].onclick=()=>zoom(1.8);tools[1].onclick=()=>zoom(1/1.8);tools[2].onclick=overview;
    function mode(i){
      state.mode=i;dismiss();
      stage.dataset.note=i===1?(history.length?'Min resa · '+history.length:'Inga resor ännu'):i===2?'Från '+name(s.city):'';
      root.querySelectorAll('[data-mode]').forEach((el,j)=>{
        el.setAttribute('aria-pressed',j===i);el.onclick=()=>mode(j);
      });
      // A short trip can otherwise be completely covered by a single cluster.
      if(view&&i===1&&history.length){
        const routes=layers[1].flat();
        const xs=routes.map(p=>p[0]),ys=routes.map(p=>p[1]);
        const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
        const k=Math.max(base,Math.min((w-148)/Math.max(1,r-l),(h-152)/Math.max(1,b-t)));
        go({x:(l+r)/2,y:(t+b)/2,k});
      }else if(view&&i===2)overview();
      else draw();
    }
    stage.onkeydown=e=>{
      if(!view||e.target!==stage)return;
      const key=e.key;
      if(key==='+'||key==='=')zoom(2);
      else if(key==='-')zoom(.5);
      else if(key==='Home')overview();
      else if(key.startsWith('Arrow'))go({...view,x:view.x+({'ArrowLeft':-1,'ArrowRight':1}[key]||0)*80/view.k,
        y:view.y+({'ArrowUp':-1,'ArrowDown':1}[key]||0)*80/view.k});
      else return;
      e.preventDefault();
    };
    stage.addEventListener('wheel',e=>{
      if(e.target.closest('aside'))return;
      e.preventDefault();const r=stage.getBoundingClientRect();
      zoom(Math.exp(clamp(-e.deltaY*.003,-.65,.65)),e.clientX-r.left,e.clientY-r.top);
    },{passive:false});
    function measure(){
      const [a,b=a]=fingers.values(),r=stage.getBoundingClientRect();
      return {x:(a.x+b.x)/2-r.left,y:(a.y+b.y)/2-r.top,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
    }
    stage.onpointerdown=e=>{
      if(!view||e.target.closest('aside,.tools21')||e.button!==0)return;
      cancelAnimationFrame(anim);
      if(e.target===canvas)stage.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      gesture={...measure(),view,moved:fingers.size>1};
    };
    stage.onpointermove=e=>{
      if(!fingers.has(e.pointerId))return;
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const p=measure(),g=gesture;
      if(!g.moved&&Math.hypot(p.x-g.x,p.y-g.y)<4)return;
      g.moved=true;stage.setPointerCapture(e.pointerId);
      const k=clamp(g.view.k*p.d/g.d,base,base*64);
      view=bounded({x:g.view.x+(g.x-w/2)/g.view.k-(p.x-w/2)/k,
        y:g.view.y+(g.y-h/2)/g.view.k-(p.y-h/2)/k,k});
      cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>draw(true));
    };
    stage.onpointerup=stage.onpointercancel=e=>{
      if(!fingers.delete(e.pointerId))return;
      if(fingers.size)gesture={...measure(),view,moved:true};
      else if(gesture.moved){cancelAnimationFrame(frame);draw()}
      else if(e.target===canvas||e.target===stage)dismiss();
    };
    function resize(){
      if(w===stage.clientWidth&&h===stage.clientHeight)return;
      w=stage.clientWidth;h=stage.clientHeight;if(!w||!h)return;
      base=Math.min((w-52)/1740,(h-40)/865);
      const old=state.view;
      view=old?bounded({...old,k:base*old.z}):{x:900,y:460,k:base};
      draw();
    }
    const observer=new ResizeObserver(resize);observer.observe(stage);
    const cleanup=()=>{observer.disconnect();cancelAnimationFrame(anim);cancelAnimationFrame(frame);modal.removeEventListener('close',cleanup)};
    modal.addEventListener('close',cleanup);
    const remove=new MutationObserver(()=>{if(!root.isConnected){cleanup();remove.disconnect()}});
    remove.observe($('body'),{childList:true});
    mode(state.mode);
    // Wait until the dialog has been laid out. Briefly opened dialogs need no raster work.
    ready.then(()=>{if(root.isConnected&&modal.open){if(view)draw();else resize()}});
  }
  function transport(mode){
    return /tåg/i.test(mode)?7:/buss/i.test(mode)?9:/båt|färja/i.test(mode)?8:6;
  }
  const energyCost=e=>e+(s.food<20?5:0);
  function options(to){
    if(s.ended)return;
    const fares=travelOptions(s.city,to);
    if(!fares.length)return;
    const min=i=>Math.min(...fares.map(f=>f[i]));
    show('Resa till '+name(to),`<div class="fares21"><span>${name(s.city)} → ${name(to)}</span><b>Saldo ${money(s.cash)}</b></div>`,
      [...fares.map(f=>[f[0],()=>confirm(to,f)]),['‹ Till atlasen',()=>open(true)]]);
    fares.forEach(([mode,cost,h,e],i)=>{
      const b=$('choices').children[i];
      b.className='fare21';
      b.innerHTML=`<img src="${A['i'+transport(mode)]}" alt=""><span><strong>${mode}</strong>
        <small>${h} tim · −${energyCost(e)} energi · −${h*3} mättnad</small></span>
        <span><b>${money(cost)}</b><small>${[h===min(2)?'Snabbast':'',cost===min(1)?'Billigast':''].filter(Boolean).join(' · ')}</small></span>`;
    });
  }
  function confirm(to,offer){
    const from=s.city,[mode,cost,h,e]=offer,canPay=s.cash>=cost;
    let used=false;
    function book(){
      if(used||s.ended||from!==s.city||s.cash<cost)return;
      used=true;
      sound12.effect('travel');s.cash-=cost;tick(h,e);s.city=to;
      if(!s.cities.includes(to)){s.cities.push(to);sound12.effect('stamp')}
      s.trips.push({from,to,mode,cost,h});render();
      journey(from,to,offer);
    }
    show('Bekräfta resa',`<article class="ticket21">
      <div><small>GLOBEVENTURE　 /　 BILJETT</small><span>№ ${String(s.trips.length+1).padStart(4,'0')}</span></div>
      <h3>${name(from)} <img src="${A['i'+transport(mode)]}" alt=""> ${name(to)}</h3>
      <p>${mode} · ${h} tim · −${energyCost(e)} energi · −${h*3} mättnad</p>
      <footer><span>Saldo ${money(s.cash)}<br>${canPay?'Kvar '+money(s.cash-cost):'Saknas '+money(cost-s.cash)}</span><strong>${money(cost)}</strong></footer>
      </article>`,[[canPay?'Boka resa':'Otillräckligt saldo',book],['Tillbaka',()=>options(to)]]);
    $('choices').firstChild.disabled=!canPay;
  }
  function journey(from,to,[mode,cost,hours]){
    let done=false;
    function arrive(){
      if(done||!modal.open||!root.isConnected)return;
      done=true;
      finish('Välkommen till '+to+'!',{title:'Välkommen till '+to+'!',message:'En ny plats väntar på dig.',
        image:to==='Stockholm'?null:arrival[to],
        rows:[['Resa',from+' → '+to],['Färdsätt',mode],['Kostnad',cost+' kr'],['Restid',hours+' timmar'],['Energi',s.energy],['Mättnad',s.food]]});
    }
    show('På väg till '+name(to),`<div id="travelanim" class="journey21"><canvas></canvas><img src="${A['i'+transport(mode)]}" alt="${mode}"><b>${name(from)} → ${name(to)}</b></div>`,[['Hoppa över',arrive]]);
    const root=$('travelanim');
    if(reduced()){arrive();return}
    const path=arc(from,to),start=performance.now(),vehicle=root.querySelector('img');
    const xs=path.map(p=>p[0]),ys=path.map(p=>p[1]);
    const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
    let w,h,screen;
    function step(now){
      if(done||!root.isConnected||!modal.open)return;
      if(now-start>=1800||reduced()){arrive();return}
      if(w!==root.clientWidth||h!==root.clientHeight){
        w=root.clientWidth;h=root.clientHeight;
        const k=Math.min(9,(w-86)/(Math.max(...xs)-Math.min(...xs)),(h-80)/(Math.max(...ys)-Math.min(...ys)));
        screen=(x,y)=>[w/2+(x-cx)*k,h/2-9+(y-cy)*k];
        const ctx=surface(root.querySelector('canvas'),w,h);
        paint(ctx,w,h,{x:cx,y:cy+9/k,k},true);
        line(ctx,path,screen,'#fff2c4',5);line(ctx,path,screen,'#1a4e47',2,[5,4]);
        for(const p of [path[0],path[100]]){
          ctx.beginPath();ctx.arc(...screen(...p),6,0,Math.PI*2);ctx.fillStyle='#ffcb56';ctx.fill();ctx.stroke();
        }
      }
      const i=Math.round(100*Math.min(1,(now-start)/1620)),[x,y]=screen(...path[i]);
      vehicle.style.left=x+'px';vehicle.style.top=y+'px';
      vehicle.style.transform='translate(-50%,-50%) scaleX('+(path[i][0]<path[Math.max(0,i-1)][0]?-1:1)+')';
      requestAnimationFrame(step);
    }
    step(start);
  }
  return {open,options};
})();
