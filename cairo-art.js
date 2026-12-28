// Row-major order is part of the save format. Do not reorder existing IDs.
const cairoReplicas=[
  'Lotusskål','Oljekrus','Bronspegel','Skarabé','Bevingad solspegel',
  'Rökelsekärl','Papyrusrulle','Halskrage','Kattfigur','Gravstele',
  'Amfora','Ankh','Flodbåt','Falk','Lotusblomma',
  'Kanopkärl','Bevingad solskiva','Ögonamulett','Sistrum','Sfinx'
];
const cairoSheet='assets/cairo-restoration.webp';
function restoreCairo(round,settle){
  const ids=Array.from({length:5},(_,i)=>round*5+i);
  const plays=id=>s.restorations?.[id]||0;
  const min=Math.min(...ids.map(plays));
  const index=shuffleItems(ids.filter(id=>plays(id)===min))[0];
  return restoreRelic({source:cairoSheet,sheetIndex:index,title:cairoReplicas[index]+' · '+(round+1)+'/4',
    count:[4,6,9,12][round],onComplete:()=>{
      s.restorations??={};
      s.restorations[index]=plays(index)+1;
      save();
      settle(true);
    }});
}
