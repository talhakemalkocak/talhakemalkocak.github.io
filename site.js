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

// Optional audience measurement. No Google script is loaded before opt-in.
(() => {
  if (location.origin !== 'https://talhakemalkocak.github.io') return;
  const id = 'G-44B24S4JEJ', key = 'tkk-analytics-v1', duration = 180 * 86400000;
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && saved.until > Date.now() && ['yes','no'].includes(saved.value)) return saved.value;
    } catch {}
    return '';
  };
  const panel = document.createElement('section');
  panel.id = 'reader-choice';
  panel.setAttribute('aria-label', 'Optional analytics');
  panel.innerHTML = '<style>#reader-choice{position:fixed;z-index:9999;bottom:14px;left:14px;width:min(425px,calc(100% - 28px));max-height:65vh;overflow:auto;padding:18px 20px;border:1px solid var(--rule);border-radius:14px;background:#fffefa;box-shadow:0 8px 32px #102e2a29;color:var(--ink);font:15px/1.45 var(--sans)}#reader-choice[hidden]{display:none}#reader-choice strong{font:600 20px var(--serif)}#reader-choice p{margin:8px 0 12px}#reader-choice button{border:1px solid var(--pine);border-radius:8px;padding:8px;color:var(--pine);font-weight:600;flex:1;min-height:42px}#reader-choice button:hover{background:var(--soft)}#reader-choice a,#reader-controls{text-decoration:underline;text-underline-offset:3px}#reader-choice summary{color:var(--pine);font-weight:600}#reader-choice div{display:flex;gap:10px;margin-top:14px}.end{flex-wrap:wrap;gap:10px}@media print{#reader-choice,#reader-controls{display:none}}</style>' +
    '<strong>Optional analytics</strong><p>May I use Google Analytics cookies to see which studies people visit, which files they click and how often they follow links to ResearchGate? All content is available either way.</p>' +
    '<details><summary>How this works</summary><p>If you agree, Google processes information such as pages viewed, referring sites, device type, approximate location, scrolls and link clicks. I use the reports to understand readership. Advertising features are off.</p><p>This browser remembers your choice for up to 180 days. You can withdraw consent at any time under Analytics settings below. Withdrawal stops future collection on this site. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a></p></details>' +
    '<div><button type="button" data-answer="no">Decline</button><button type="button" data-answer="yes">Allow analytics</button></div>';
  const controls = document.createElement('button');
  controls.id = 'reader-controls';
  controls.type = 'button';
  controls.setAttribute('aria-controls', panel.id);
  const bar = document.querySelector('footer .end');
  if (!bar) return;
  bar.insertBefore(controls,bar.lastElementChild);
  document.body.append(panel);
  let choice = read(), loaded = false;
  const render = visible => {
    panel.hidden = !visible;
    controls.textContent = 'Analytics settings' + (choice ? (choice === 'yes' ? ' (on)' : ' (off)') : '');
    controls.setAttribute('aria-expanded', String(visible));
  };
  const clearCookies = () => {
    for (const item of document.cookie.split(';')) {
      const name = item.trim().split('=')[0];
      if (/^_ga(?:_|$)/.test(name)) document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
    }
  };
  const start = () => {
    if (loaded || choice !== 'yes') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    let source = '';
    try { source = new URL(document.referrer).origin + '/'; } catch {}
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_expires:15552000,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:source});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (choice === 'yes' && a && /(^|[.])researchgate[.]net$/i.test(a.hostname)) {
        gtag('event','researchgate_click',{link_domain:a.hostname,link_url:a.origin+a.pathname});
      }
    },true);
  };
  function apply(value) {
    choice = value;
    render(!choice);
    if (choice === 'yes') start();
    else {
      window['ga-disable-' + id] = true;
      clearCookies();
      if (loaded) location.reload();
    }
  }
  controls.onclick = () => {
    render(panel.hidden);
    if (!panel.hidden) panel.querySelector('summary').focus();
  };
  for (const b of panel.querySelectorAll('button')) b.onclick = () => {
    const value = b.dataset.answer;
    try { localStorage.setItem(key,JSON.stringify({value,until:Date.now()+duration})); } catch {}
    apply(value);
    controls.focus({preventScroll:true});
  };
  addEventListener('storage',e => { if (!e.key || e.key === key) apply(read()); });
  addEventListener('pageshow',e => { if (e.persisted) apply(read()); });
  apply(choice);
})();
