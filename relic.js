// Grow cracks through the actual alpha silhouette. Every claim comes from a
// four-connected neighbour, so neither a hole nor a handle can split a shard.
function fractureRelic(image,count){
  const n=192,side=n*2,total=n*n;
  const pixels=image.getContext('2d',{willReadFrequently:true}).getImageData(0,0,side,side);
  const alpha=new Uint8Array(total);
  for(let i=0;i<total;i++){
    const p=(Math.floor(i/n)*side+i%n)*8+3;
    alpha[i]=Math.max(...[p,p+4,p+side*4,p+side*4+4].map(k=>pixels.data[k]));
  }
  // Faint isolated WebP fringes must not seed a second, floating component.
  // Keep the entire connected outline, including antialiasing and internal holes.
  const visited=new Uint8Array(total);
  let inside=[];
  for(let i=0;i<total;i++){
    if(!alpha[i]||visited[i])continue;
    const region=[i];
    visited[i]=1;
    for(const k of region)for(const j of [k-n,k+n,k-1,k+1]){
      if(!alpha[j]||visited[j]||Math.abs(j%n-k%n)>1)continue;
      visited[j]=1;
      region.push(j);
    }
    if(region.length>inside.length)inside=region;
  }
  for(const i of inside)visited[i]=2;
  for(let i=0;i<total;i++){
    if(visited[i]===2)continue;
    alpha[i]=0;
    const p=(Math.floor(i/n)*side+i%n)*8+3;
    for(const j of [p,p+4,p+side*4,p+side*4+4])pixels.data[j]=0;
  }
  image.getContext('2d').putImageData(pixels,0,0);
  if(inside.length<count*25)throw Error('Otillräcklig bildyta');
  const xs=inside.map(i=>i%n),ys=inside.map(i=>Math.floor(i/n));
  const extent=Math.max(Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys))+1;
  let best=0,labels;
  for(let attempt=0;attempt<10;attempt++){
    // Spread seeds over solid material, then balance their areas by retaining
    // the partition with the largest smallest piece.
    const seeds=[],distance=new Float32Array(total).fill(Infinity);
    for(let k=0;k<count;k++){
      let seed=inside[Math.floor(Math.random()*inside.length)];
      for(let j=0;j<40;j++){
        const candidate=inside[Math.floor(Math.random()*inside.length)];
        if(distance[candidate]>distance[seed])seed=candidate;
      }
      if(!distance[seed])seed=inside.find(i=>distance[i]>0);
      seeds.push(seed);
      const x=seed%n,y=Math.floor(seed/n);
      for(const i of inside)distance[i]=Math.min(distance[i],(x-i%n)**2+(y-Math.floor(i/n))**2);
    }
    const ids=new Uint8Array(total),sizes=Array(count).fill(0);
    // Random travel times break the straight edges of a geometric Voronoi cut.
    const buckets=[seeds.slice()],cost=new Uint8Array(total);
    for(const i of inside)cost[i]=1+Math.floor(Math.random()*9);
    seeds.forEach((v,i)=>ids[v]=i+1);
    for(let t=0;t<buckets.length;t++){
      if(!buckets[t])continue;
      for(const i of buckets[t]){
        sizes[ids[i]-1]++;
        for(const j of [i-n,i+n,i-1,i+1]){
          if(!alpha[j]||ids[j]||Math.abs(j%n-i%n)>1)continue;
          ids[j]=ids[i];
          (buckets[t+cost[j]]??=[]).push(j);
        }
      }
    }
    if(sizes.reduce((a,b)=>a+b,0)!==inside.length)throw Error('Föremålet har fristående delar');
    const min=Math.min(...sizes);
    if(min>best){best=min;labels=ids}
    if(min>=inside.length/count*.64)break;
  }
  const parts=Array.from({length:count},(_,i)=>({id:i+1,cells:[],edges:new Set()}));
  for(const i of inside){
    const part=parts[labels[i]-1];
    part.cells.push(i);
    for(const j of [i-n,i+n,i-1,i+1])if(labels[j]&&labels[j]!==part.id)part.edges.add(labels[j]);
  }
  // Rasterise the union from the uncut source each time. Interior joins have
  // neither a stroke nor a transparent seam, even after repeated rotations.
  function surface(members){
    const ids=new Set(members.map(p=>p.id));
    const cells=members.flatMap(p=>p.cells);
    let left=n,top=n,right=0,bottom=0;
    for(const i of cells){
      const x=i%n,y=Math.floor(i/n);
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    const art=document.createElement('canvas');
    const w=art.width=(right-left+1)*2,h=art.height=(bottom-top+1)*2;
    const ctx=art.getContext('2d'),out=ctx.createImageData(w,h);
    const src=new Uint32Array(pixels.data.buffer),dst=new Uint32Array(out.data.buffer);
    for(const i of cells){
      const x=i%n,y=Math.floor(i/n);
      const a=2*(x+y*side),b=2*(x-left+(y-top)*w);
      dst[b]=src[a];dst[b+1]=src[a+1];dst[b+w]=src[a+side];dst[b+w+1]=src[a+side+1];
      if((labels[i-n]&&!ids.has(labels[i-n]))||(labels[i-1]&&!ids.has(labels[i-1]))){
        for(let c=0;c<3;c++)out.data[4*b+c]=out.data[4*b+c]*.55+107;
      }
    }
    ctx.putImageData(out,0,0);
    return {members,cells,art,left,top,w:w/2,h:h/2,cx:left+w/4,cy:top+h/4};
  }
  return {parts,surface,n,labels,extent};
}

function relicTurn(x,y,turn){
  return [[x,y],[-y,x],[-x,-y],[y,-x]][(turn+4)%4];
}

async function restoreRelic({title,source,sheetIndex,count,onComplete}){
  show(title,`<section class="relic237">
    <div class="bench237"><canvas aria-label="Arbetsbord med skärvor"></canvas></div>
    <aside><div class="sample237"></div><output aria-live="polite">…</output>
      <div><button aria-label="Vrid åt vänster">↶</button><button aria-label="Vrid åt höger">↷</button></div>
      <button class="scatter237">Sprid ut</button></aside></section>`,[]);
  const root=document.querySelector('.relic237'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
  const [left,right,scatter]=root.querySelectorAll('button'),progress=root.querySelector('output');
  left.disabled=right.disabled=scatter.disabled=true;
  const sourceArt=document.createElement('canvas');
  sourceArt.width=sourceArt.height=384;
  sourceArt.setAttribute('aria-label',title);
  const img=new Image();
  img.src=source;
  let fracture;
  try{
    await img.decode();
    if(!root.isConnected||!modal.open)return;
    const ix=sheetIndex??0,w=img.naturalWidth/(sheetIndex==null?1:5),h=img.naturalHeight/(sheetIndex==null?1:4);
    sourceArt.getContext('2d',{willReadFrequently:true}).drawImage(img,(ix%5)*w,Math.floor(ix/5)*h,w,h,0,0,384,384);
    fracture=fractureRelic(sourceArt,count);
  }catch(error){
    if(root.isConnected&&modal.open)show(title,'<p>Föremålet kunde inte läsas in. Ingen arbetstid har dragits.</p>',
      [['Försök igen',()=>restoreRelic({title,source,sheetIndex,count,onComplete})]]);
    return;
  }
  root.querySelector('.sample237').append(sourceArt);
  const {parts,surface,n}=fracture;
  const groups=parts.map(p=>({...surface([p]),turn:count===4?0:Math.floor(Math.random()*4)}));
  let width,height,scale,selected=null,drag=null,finished=false;
  // Positions are object origins. A correct join has identical origins and angles.
  function center(g){
    const [dx,dy]=relicTurn(g.cx,g.cy,g.turn);
    return [g.x+dx*scale,g.y+dy*scale];
  }
  function place(g,x,y){
    const [dx,dy]=relicTurn(g.cx,g.cy,g.turn);
    const a=scale*(g.turn%2?g.h:g.w)/2,b=scale*(g.turn%2?g.w:g.h)/2;
    g.x=Math.max(a+2,Math.min(width-a-2,x))-dx*scale;
    g.y=Math.max(b+2,Math.min(height-b-2,y))-dy*scale;
  }
  function spread(){
    // Pack by silhouette, leaving a finger-width target even for narrow handles.
    scale=(Math.min(width,height)-12)/fracture.extent;
    const ordered=shuffleItems(groups).sort((a,b)=>b.cells.length-a.cells.length);
    const unit=6,stride=Math.ceil(width/unit)+2;
    for(let pass=0;pass<8;pass++){
      const busy=new Set();
      let ok=true;
      for(const g of ordered){
        const points=new Set();
        for(const i of g.cells){
          const [x,y]=relicTurn(i%n+.5-g.cx,Math.floor(i/n)+.5-g.cy,g.turn);
          points.add(Math.round(x*scale/unit)+stride*Math.round(y*scale/unit));
        }
        let best=Infinity,spot;
        const w=(g.turn%2?g.h:g.w)*scale,h=(g.turn%2?g.w:g.h)*scale;
        for(let trial=0;trial<130;trial++){
          const x=w/2+3+Math.random()*(width-w-6),y=h/2+3+Math.random()*(height-h-6);
          const origin=Math.round(x/unit)+stride*Math.round(y/unit);
          let cost=0;
          for(const pt of points)if(busy.has(pt+origin)&&++cost>=best)break;
          if(cost<best){best=cost;spot={x,y,origin}}
          if(!best)break;
        }
        place(g,spot.x,spot.y);
        if(best)ok=false;
        for(const pt of points)for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)
          busy.add(spot.origin+pt+x+y*stride);
      }
      if(ok||pass===7)break;
      scale*=.96;
    }
    draw();
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h||finished||w===width&&h===height)return;
    drag=null;width=w;height=h;
    const ratio=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    spread();
  }
  function draw(){
    ctx.clearRect(0,0,width,height);
    for(const g of groups){
      const [x,y]=center(g);
      ctx.save();
      ctx.translate(x,y);ctx.rotate(g.turn*Math.PI/2);
      ctx.shadowOffsetY=3;ctx.shadowColor='#180d09df';ctx.shadowBlur=6;
      const w=g.w*scale,h=g.h*scale;
      ctx.drawImage(g.art,-w/2,-h/2,w,h);
      if(g===selected){
        ctx.shadowOffsetY=0;ctx.shadowBlur=8;ctx.shadowColor='#ffdf68';
        for(let k=0;k<4;k++)ctx.drawImage(g.art,-w/2,-h/2,w,h);
      }
      ctx.restore();
    }
    left.disabled=right.disabled=!selected;
    scatter.disabled=false;
    progress.textContent=groups.length+' delar';
  }
  function pick(x,y){
    let nearest=null,distance=22**2;
    for(let k=groups.length-1;k>=0;k--){
      const g=groups[k];
      const [u,v]=relicTurn((x-g.x)/scale,(y-g.y)/scale,-g.turn);
      for(const i of g.cells){
        const d=((u-i%n-.5)**2+(v-Math.floor(i/n)-.5)**2)*scale**2;
        if(d<=scale**2*.51)return g;
        if(d<distance){distance=d;nearest=g}
      }
    }
    return nearest;
  }
  function join(){
    if(!selected||finished)return;
    const a=selected;
    const beside=b=>a.members.some(p=>b.members.some(q=>p.edges.has(q.id)));
    const distance=b=>Math.hypot(a.x-b.x,a.y-b.y);
    const b=groups.filter(g=>g!==a&&g.turn===a.turn&&beside(g)&&distance(g)<=Math.min(32,Math.max(17,scale*15)))
      .sort((u,v)=>distance(u)-distance(v))[0];
    if(b){
      groups.splice(groups.indexOf(b),1);
      Object.assign(a,surface([...a.members,...b.members]),{x:b.x,y:b.y});
      place(a,...center(a));
      sound12.effect('sort');
      if(groups.length===1){
        finished=true;observer.disconnect();
        show('Föremålet är återställt!','<div class="relicReveal237"></div>',[['Fortsätt',onComplete]]);
        document.querySelector('.relicReveal237').append(sourceArt);
        return;
      }
      return join();
    }
    draw();
  }
  function position(e){
    const box=canvas.getBoundingClientRect();
    return [e.clientX-box.left,e.clientY-box.top];
  }
  canvas.onpointerdown=e=>{
    if(drag||!e.isPrimary||e.button!==0)return;
    const [x,y]=position(e);
    selected=pick(x,y);
    if(selected){
      groups.push(groups.splice(groups.indexOf(selected),1)[0]);
      const [cx,cy]=center(selected);
      drag={id:e.pointerId,x,y,cx,cy};
      canvas.setPointerCapture(e.pointerId);
    }
    draw();
  };
  function move(e){
    const [x,y]=position(e);
    if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)<3)return;
    drag.moved=true;
    place(selected,drag.cx+x-drag.x,drag.cy+y-drag.y);
    draw();
  }
  canvas.onpointermove=e=>{if(drag?.id===e.pointerId)move(e)};
  canvas.onpointerup=e=>{
    if(drag?.id!==e.pointerId)return;
    move(e);
    const moved=drag.moved;
    drag=null;
    if(moved)join();
  };
  canvas.onlostpointercapture=canvas.onpointercancel=e=>{
    if(drag?.id!==e.pointerId)return;
    place(selected,drag.cx,drag.cy);drag=null;draw();
  };
  function rotate(step){
    if(drag||!selected)return;
    const c=center(selected);
    selected.turn=(selected.turn+step+4)%4;
    place(selected,...c);
    join();
  }
  left.onclick=()=>rotate(-1);
  right.onclick=()=>rotate(1);
  scatter.onclick=()=>{if(!drag){selected=null;spread()}};
  const observer=new ResizeObserver(()=>{
    if(!canvas.isConnected)observer.disconnect();
    else resize();
  });
  observer.observe(canvas);
  resize();
  return {groups,canvas,fracture,center,pick,get scale(){return scale}};
}
