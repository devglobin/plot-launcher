(()=> {
  const root=document.documentElement;
  const modeButton=document.querySelector('[data-mode-toggle]');
  const mq=matchMedia('(prefers-color-scheme: dark)');
  let stored;try{stored=localStorage.getItem('plot-site-mode')}catch{}
  function applyMode(mode){root.dataset.mode=mode;if(modeButton){modeButton.textContent=mode==='dark'?'☀':'☾';modeButton.setAttribute('aria-label',mode==='dark'?'Switch to light mode':'Switch to dark mode');}}
  applyMode(stored || (mq.matches?'dark':'light'));
  modeButton?.addEventListener('click',()=>{const next=root.dataset.mode==='dark'?'light':'dark';applyMode(next);stored=next;try{localStorage.setItem('plot-site-mode',next)}catch{}});
  mq.addEventListener?.('change',e=>{if(!stored)applyMode(e.matches?'dark':'light')});
  const nav=document.querySelector('.nav'),menu=document.querySelector('.menu-toggle');
  menu?.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
  nav?.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';menu.focus()}});
  const config=window.PLOT_CONFIG||{};
  let playUrl='';try{const u=new URL(config.playStoreUrl);if(u.protocol==='https:'&&u.hostname==='play.google.com'&&u.pathname==='/store/apps/details'&&u.searchParams.get('id'))playUrl=u.href}catch{}
  document.querySelectorAll('[data-play-link]').forEach(link=>{if(playUrl){link.href=playUrl;link.removeAttribute('aria-disabled');link.textContent='Get on Google Play ↗'}else{link.removeAttribute('href');link.setAttribute('aria-disabled','true');link.textContent='Google Play — coming soon'}});
  document.querySelectorAll('[data-privacy-email]').forEach(el=>{const email=String(config.privacyEmail||'').trim();if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){el.href='mailto:'+email;el.textContent=email}else{el.removeAttribute('href');el.textContent='Privacy contact to be confirmed before publication.'}});
  const themeData=window.PLOT_THEMES||{};
  function setTheme(phone,name){const t=themeData[name];if(!phone||!t)return;['bg','surface','fg','line'].forEach((k,i)=>phone.style.setProperty('--phone-'+k,t[i]));for(let i=0;i<6;i++)phone.style.setProperty('--t'+(i+1),t[4]?.[i]||t[1]);}
  document.querySelectorAll('[data-fixed-theme]').forEach(el=>setTheme(el,el.dataset.fixedTheme));
  document.querySelectorAll('[data-theme-demo]').forEach(group=>{
    const phone=group.querySelector('[data-live-phone]'),label=group.querySelector('[data-current-theme]');
    const buttons=[...group.querySelectorAll('[data-theme]')];
    const choose=button=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));setTheme(phone,button.dataset.theme);if(label)label.textContent=button.dataset.theme;};
    buttons.forEach(b=>b.addEventListener('click',()=>choose(b)));if(buttons.length)choose(buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0]);
    const layouts=[...group.querySelectorAll('[data-layout]')];layouts.forEach(b=>b.addEventListener('click',()=>{layouts.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));phone?.classList.toggle('variant-2',b.dataset.layout==='quiet')}));
  });
  const list=document.querySelector('[data-widget-list]');
  if(list){const search=document.querySelector('[data-widget-search]'),buttons=[...document.querySelectorAll('[data-category]')],items=[...list.querySelectorAll('[data-widget]')],count=document.querySelector('[data-count]'),empty=document.querySelector('[data-empty]');let category='all';const filter=()=>{const q=search.value.trim().toLowerCase();let n=0;items.forEach(card=>{const match=(category==='all'||card.dataset.widget===category)&&card.textContent.toLowerCase().includes(q);card.hidden=!match;if(match)n++});count.textContent=n+' widget'+(n===1?'':'s');empty.hidden=n!==0;};search.addEventListener('input',filter);buttons.forEach(btn=>btn.addEventListener('click',()=>{category=btn.dataset.category;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));filter()}));filter();}
})();
