const $ = id => document.getElementById(id);
const menu = document.querySelector('.menu');
function openMenu(on) {
  menu.setAttribute('aria-expanded', String(on));
  $('links').classList.toggle('show',on);
}
menu.onclick=()=>openMenu(menu.getAttribute('aria-expanded')==='false');
document.addEventListener('click',e=>{if(!menu.contains(e.target))openMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openMenu(false)});
const navLinks=[...document.querySelectorAll('nav a')];
function highlight(){
 const section = innerHeight+scrollY >= document.documentElement.scrollHeight - 4 ? '#contact' :
 ['about','research'].find(id=>$(id)&&$(id).getBoundingClientRect().top<130);
 for(const a of navLinks) {
  if(!a.dataset.orig) a.dataset.orig=a.classList.contains('on')?'1':'0';
  a.classList.toggle('on', section?a.hash===(section==='#contact'?section:'#'+section):a.dataset.orig==='1');
 }
}
addEventListener('scroll',highlight,{passive:true});highlight();
if($('search')){
 const rows=[...document.querySelectorAll('.row')];
 const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/₂/g,'2');
 const terms=rows.map(r=>normal(r.textContent+' '+r.dataset.extra));
 const views=[...document.querySelectorAll('[data-view]')];
 let view='all';
 function filter(){
  views.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  const words=normal($('search').value).trim().split(/\s+/);
  let count=0;
  rows.forEach((row,i)=>{
   row.hidden=(view!=='all'&&row.dataset.access!==view)||!words.every(w=>terms[i].includes(w))||['year','type'].some(k=>$(k).value&&row.dataset[k]!==$(k).value);
   if(!row.hidden)count++;
  });
  $('count').textContent=count+(count===1?' work':' works');
  $('empty').hidden=count>0;
  $('reset').hidden=view==='all'&&!['search','year','type'].some(k=>$(k).value);
 }
 for(const k of ['search','year','type'])$(k).oninput=filter;
 views.forEach(b=>b.onclick=()=>{view=b.dataset.view;filter()});
 $('reset').onclick=()=>{view='all';for(const k of ['search','year','type'])$(k).value='';filter();$('search').focus()};
 addEventListener('pageshow',filter);filter();
}
if($('copy'))$('copy').onclick=async()=>{
 const status=document.querySelector('[role=status]');
 try{await navigator.clipboard.writeText($('apa').innerText);status.textContent='Citation copied.'}
 catch{const range=document.createRange();range.selectNodeContents($('apa'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent='Citation selected. Use Ctrl+C or ⌘C to copy.'}
};
