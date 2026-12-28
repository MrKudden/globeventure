// Source can be a single square or a square cell in a rectangular sprite sheet.
function restoreArtwork({title,source,columns=1,rows=1,index=0,size,rotate,onComplete}){
  const count=size*size;
  const pieces=shuffleItems(Array.from({length:count},(_,id)=>({
    id,turn:rotate?Math.floor(Math.random()*4):0
  })));
  const correct=i=>pieces[i].id===i&&!pieces[i].turn;
  // No solved pieces at launch. Fixed points are swapped with an adjacent piece.
  for(let i=0;i<count;i++)if(pieces[i].id===i){
    const j=(i+1)%count;
    [pieces[i],pieces[j]]=[pieces[j],pieces[i]];
  }
  function paint(el,part=0,n=1){
    const x=(index%columns)*n+part%n,y=Math.floor(index/columns)*n+Math.floor(part/n);
    el.style.backgroundImage='url("'+source+'")';
    el.style.backgroundSize=columns*n*100+'% '+rows*n*100+'%';
    el.style.backgroundPosition=x*100/Math.max(1,columns*n-1)+'% '+y*100/Math.max(1,rows*n-1)+'%';
  }
  show(title,`<section class="atelier237">
    <aside><div class="original237" aria-label="Förlaga" role="img"></div>
    <div class="turn237" ${rotate?'':'hidden'}><button aria-label="Vrid åt vänster">↶</button>
    <button aria-label="Vrid åt höger">↷</button></div><b role="status"></b></aside>
    <div id="fragments" style="--n:${size}"></div></section>`,[]);
  const board=$('fragments'),root=board.parentElement;
  paint(root.querySelector('.original237'));
  const arrows=root.querySelectorAll('aside button');
  let selected=-1,drag=null,finished=false;
  const tiles=pieces.map((_,i)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','Rad '+(1+Math.floor(i/size))+', kolumn '+(1+i%size));
    b.append(document.createElement('div'));
    b.onpointerdown=e=>{
      if(drag||!e.isPrimary||e.button!==0||correct(i))return;
      const previous=selected;
      selected=i;
      draw();
      b.setPointerCapture(e.pointerId);
      drag={i,previous,id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    b.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.hypot(dx,dy)<6)return;
      drag.moved=true;
      b.style.transform='translate('+dx+'px,'+dy+'px)';
    };
    b.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      const {previous,moved,x,y}=drag;
      drag=null;
      b.style.transform='';
      const box=board.getBoundingClientRect();
      const col=Math.floor((e.clientX-box.left)*size/box.width);
      const row=Math.floor((e.clientY-box.top)*size/box.height);
      if(moved||Math.hypot(e.clientX-x,e.clientY-y)>=6){
        if(col>=0&&col<size&&row>=0&&row<size)swap(i,row*size+col);
      }else if(previous>=0&&previous!==i)swap(previous,i);
    };
    b.onlostpointercapture=b.onpointercancel=e=>{
      if(drag?.id===e.pointerId){drag=null;b.style.transform=''}
    };
    b.onclick=e=>{
      if(e.detail||correct(i)||drag)return;
      if(selected>=0&&selected!==i)swap(selected,i);
      else{selected=i;draw()}
    };
    board.append(b);
    return b;
  });
  function swap(i,j){
    if(i===j||correct(j))return;
    [pieces[i],pieces[j]]=[pieces[j],pieces[i]];
    selected=-1;
    draw();
  }
  arrows.forEach((b,i)=>b.onclick=()=>{
    if(selected<0||drag)return;
    const piece=pieces[selected];
    piece.turn=(piece.turn+(i?1:3))%4;
    draw();
  });
  function draw(){
    if(selected>=0&&correct(selected))selected=-1;
    let joined=0;
    tiles.forEach((b,i)=>{
      const part=b.firstChild;
      paint(part,pieces[i].id,size);
      part.style.transform='rotate('+pieces[i].turn*90+'deg)';
      b.setAttribute('aria-pressed',String(i===selected));
      b.disabled=correct(i);
      if(b.disabled)joined++;
    });
    arrows.forEach(b=>b.disabled=selected<0);
    root.querySelector('b').textContent=joined+' / '+count;
    if(joined===count&&!finished){
      finished=true;
      show('Föremålet är återställt!',`<div class="restored237" role="img" aria-label="${title}"></div>`,[['Fortsätt',onComplete]]);
      paint(document.querySelector('.restored237'));
    }
  }
  draw();
}
