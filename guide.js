'use strict';
// The menu on guide pages. The homepage has its own copy in site.js.
const menu=document.querySelector('.toggle'), nav=document.querySelector('#nav'), header=document.querySelector('header');
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  menu.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}
});
const showShadow=()=>header.classList.toggle('scrolled',scrollY>4);
addEventListener('scroll',showShadow,{passive:true});
showShadow();
