if(window.lucide)window.lucide.createIcons();const snow=document.getElementById('snow');for(let i=0;i<42;i++){const f=document.createElement('span');f.className='snowflake';f.textContent='';f.style.left=(Math.random()*100)+'%';f.style.fontSize=(5+Math.random()*10)+'px';f.style.animationDuration=(9+Math.random()*15)+'s';f.style.animationDelay=(-Math.random()*22)+'s';f.style.setProperty('--drift',((Math.random()-.5)*130)+'px');snow.appendChild(f)}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));const toggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));

/* Ouverture cinématique : jouée une fois par session */
(()=>{
 const intro=document.getElementById('portfolioIntro');
 if(!intro)return;
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let seen=false;
 try{seen=sessionStorage.getItem('portfolio-intro-seen')==='1'}catch(e){}
 if(reduced||seen){intro.remove();return;}
 const close=()=>{
  if(!intro.isConnected)return;
  intro.classList.add('is-leaving');
  window.setTimeout(()=>{intro.classList.add('is-hidden');window.setTimeout(()=>intro.remove(),1200)},1050);
  try{sessionStorage.setItem('portfolio-intro-seen','1')}catch(e){}
 };
 window.setTimeout(close,1550);
 window.addEventListener('keydown',e=>{if(e.key==='Escape')close()},{once:true});
})();

/* Barre de progression de lecture — légère et compatible mobile */
(()=>{
 const bar=document.getElementById('scrollProgress');
 if(!bar)return;
 const update=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const ratio=max>0?window.scrollY/max:0;
  bar.style.width=(Math.min(1,Math.max(0,ratio))*100)+'%';
 };
 window.addEventListener('scroll',update,{passive:true});
 window.addEventListener('resize',update,{passive:true});
 update();
})();
