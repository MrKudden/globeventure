// Development drawings of replicas. Swap the source below when the final sheet is supplied.
const cairoReplicas=[
  ['Lotusskål','M9 35Q13 75 40 77L35 84H65L60 77Q87 75 91 35Z'],
  ['Oljekrus','M36 9H64L60 25C95 55 74 75 64 87H36C26 75 5 55 40 25Z'],
  ['Bronspegel','M45 62A28 28 0 1 1 55 62L59 91H41Z'],
  ['Skarabé','M36 24Q50 2 64 24C91 24 93 86 50 91C7 86 9 24 36 24ZM50 42V90M21 42H79'],
  ['Solskiva','M50 8A42 42 0 1 1 49.9 8ZM50 23A27 27 0 1 0 50.1 23Z'],
  ['Rökelsekärl','M16 32H84Q77 52 56 56L55 77L77 87H23L45 77L44 56Q23 52 16 32ZM31 28Q50 1 69 28Z'],
  ['Papyruskolonn','M24 10H76L60 33V80L73 91H27L40 80V33Z'],
  ['Halskrage','M7 25Q50 134 93 25L71 17Q50 70 29 17Z'],
  ['Kattfigur','M35 10L47 20H59L71 9L68 38L58 46Q82 59 75 84H90V91H18Q13 56 40 44L33 34Z'],
  ['Gravstele','M17 90V40A33 33 0 0 1 83 40V90Z'],
  ['Amfora','M33 8H67L60 24Q107 9 75 54L55 84L60 93H40L45 84L25 54Q-7 9 40 24ZM69 30Q87 21 75 44ZM31 30Q13 21 25 44Z'],
  ['Ankh','M46 41C-2 -3 102 -3 54 41H78V53H56L59 93H41L44 53H22V41ZM50 35C25 7 75 7 50 35Z'],
  ['Flodbåt','M5 51Q50 79 95 51L78 79H22ZM48 65V9L17 50H48M53 15L81 51H53Z'],
  ['Falk','M23 92L38 53Q22 10 54 14L82 26L64 32Q84 65 54 79L69 89H40L48 75Z'],
  ['Lotusblomma','M48 91V63Q20 61 7 28L33 39L50 9L67 39L93 28Q80 61 52 63V91Z'],
  ['Kanopkärl','M25 37L33 21Q50 1 67 21L75 37L67 44Q81 56 69 91H31Q19 56 33 44ZM27 40H73'],
  ['Bevingad sol','M39 42A14 14 0 1 1 61 42L96 26L89 56L60 61L50 82L40 61L11 56L4 26Z'],
  ['Ögonamulett','M6 48Q40 6 94 48Q66 66 44 61L39 89L33 59ZM50 35A10 10 0 1 0 50.1 35Z'],
  ['Sistrum','M43 66C-7 -13 107 -13 57 66L61 94H39ZM49 58C15 -5 85 -5 51 58ZM21 29H79M22 43H78'],
  ['Sfinxrelief','M5 81L16 56L44 50L56 22L83 11L93 31L80 35L77 61L96 70V82Z']
];
function replicaSource(i){
  const color=['#177770','#ae5835','#376294','#1a5864','#9d4534'][i%5];
  const shape=cairoReplicas[i][1];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs><linearGradient id="sand" x2=".4" y2="1"><stop stop-color="#fff3cd"/><stop offset="1" stop-color="#bc7a49"/></linearGradient>
  <linearGradient id="glaze" x2=".87" y2=".48"><stop stop-color="#eac478"/><stop offset=".37" stop-color="${color}"/><stop offset="1" stop-color="#143c46"/></linearGradient>
  <clipPath id="cut"><path d="${shape}"/></clipPath></defs>
  <rect width="100" height="100" fill="url(#sand)"/>
  <g fill="none" stroke="#925533" opacity=".55">${Array.from({length:10},(_,k)=>`<path d="M0 ${k*11} Q35 ${k*7-15} 100 ${k*12+4}" stroke-width=".6"/>`).join('')}</g>
  <rect x="3" y="3" width="94" height="94" fill="none" stroke="#70452b" stroke-width="1.6"/>
  <path d="${shape}" stroke="#512e1d" stroke-width="2" fill="url(#glaze)"/>
  <g clip-path="url(#cut)" fill="none" stroke="#ffdc8c" stroke-width="1.4">
  <path d="M0 24Q55 40 100 19M0 29Q55 45 100 24M0 67Q45 80 100 64M0 73Q45 86 100 70"/>
  <path d="M0 48L12 56L24 45L36 56L48 45L60 56L72 45L84 56L96 45"/>
  <circle cx="48" cy="50" r="13"/><circle cx="48" cy="50" r="8"/></g></svg>`;
  return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
const cairoSheet=null;
function restoreCairo(round,settle){
  const ids=Array.from({length:5},(_,i)=>round*5+i);
  const plays=id=>s.restorations?.[id]||0;
  const min=Math.min(...ids.map(plays));
  const index=shuffleItems(ids.filter(id=>plays(id)===min))[0];
  const image=cairoSheet?{source:cairoSheet,columns:5,rows:4,index}:{source:replicaSource(index)};
  restoreArtwork({...image,title:cairoReplicas[index][0]+' · '+(round+1)+'/4',
    size:round+2,rotate:round>0,onComplete:()=>{
      s.restorations??={};
      s.restorations[index]=plays(index)+1;
      save();
      settle(true);
    }});
}
