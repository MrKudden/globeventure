// Recipe digits refer to the ingredient shelf, independent of placement order.
const pizzaMenu25=[
  ['Margherita','012'],['Funghi','013'],['Prosciutto','014'],
  ['Olive','015'],['Cotto e funghi','0134'],['Bosco','0123']
];
const pantry25=['Tomat','Mozzarella','Basilika','Svamp','Skinka','Oliver'];

// Temporary scalable illustrations for the playtest.
function pizzaArt25(items,baked=false){
  return '<div class="pie25 '+(baked?'gold25':'')+'">'+items.slice().sort().map(i=>
    '<i class="layer25 t'+i+'">'+(i?Array.from({length:i===1?10:6},(_,j)=>{
      const a=j*2*Math.PI/(i===1?10:6)+i*.83,r=j%2?32:17;
      return `<em style="left:${50+r*Math.cos(a)}%;top:${50+r*Math.sin(a)}%;transform:translate(-50%,-50%) rotate(${j*57+i*26}deg)"></em>`;
    }).join(''):'')+'</i>').join('')+'</div>';
}
