// Temporary artwork shared by counter, dragged item and order slip.
function serviceIcon25(content){
  return '<svg viewBox="0 0 100 100" aria-hidden="true">'+content+'</svg>';
}
function pizza25(topping){
  let art='<circle cx="50" cy="50" r="47" fill="#edaa51" stroke="#984823" stroke-width="4"/><circle cx="50" cy="50" r="39" fill="#c13e20"/><circle cx="50" cy="50" r="34" fill="#ffdb88"/>';
  for(const [x,y,a] of [[48,28,-20],[28,55,30],[66,62,-30]])art+='<g transform="translate('+x+' '+y+') rotate('+a+')">'+topping+'</g>';
  return serviceIcon25(art);
}
const romeService25=[
  ['Margherita',pizza25('<circle r="14" fill="ivory"/><path d="M-9 10Q-13 -8 10 -11Q14 7 -9 10" fill="#298140"/>')],
  ['Funghi',pizza25('<path d="M-5 13V2H-15C-16 -20 16 -20 15 2H5V13Z" stroke="#59331c" stroke-width="3" fill="#bb865c"/>')],
  ['Prosciutto',pizza25('<rect x="-13" y="-13" width="26" height="26" rx="5" fill="#ed7583" stroke="#ad3547" stroke-width="2"/><path d="M-10 -7L9 5" stroke="pink" stroke-width="5"/>')],
  ['Vatten',serviceIcon25('<path d="M18 10H82L74 92H26Z" fill="#ddfaff" stroke="#32769e" stroke-width="5"/><path d="M26 34H74L69 86H31Z" fill="#2db5ed"/><path d="M39 72L36 42" stroke="white" stroke-width="6"/>')],
  ['Läsk',serviceIcon25('<path d="M54 33L60 8H82" fill="none" stroke="#cb3824" stroke-width="7"/><path d="M17 28H83L73 95H27Z" fill="#e74220"/><path d="M31 30L38 94H47L44 30M57 30L55 94H64L70 30" fill="#fff3cd"/><rect x="12" y="21" width="76" height="10" rx="5" fill="#84261b"/>')],
  ['Kaffe',serviceIcon25('<circle cx="76" cy="56" r="17" stroke="#613723" stroke-width="8" fill="none"/><path d="M10 35Q10 90 43 90Q76 90 76 35" fill="#fffaf0" stroke="#613723" stroke-width="5"/><ellipse cx="43" cy="35" rx="33" ry="13" fill="#512812" stroke="#bc865a" stroke-width="4"/>')]
];
