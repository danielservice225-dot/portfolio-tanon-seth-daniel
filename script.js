if(window.lucide)window.lucide.createIcons();
(()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const boot=document.getElementById('bootScreen');
 const bootLog=document.getElementById('bootLog');
 const bootProgress=document.getElementById('bootProgress');
 const bootValue=document.getElementById('bootProgressValue');
 const bootLabel=document.getElementById('bootProgressLabel');
 const bootReady=document.getElementById('bootReady');
 const bootSkip=document.getElementById('bootSkip');
 const main=document.querySelector('main'),header=document.querySelector('.topbar'),footer=document.querySelector('footer');
 let introTimer=null,introClosed=false;
 const finishIntro=()=>{
  if(!boot||introClosed)return;
  introClosed=true;
  if(introTimer)clearInterval(introTimer);
  boot.classList.add('is-exiting');
  document.body.classList.remove('intro-active');
  [main,header,footer].forEach(el=>{if(el)el.inert=false});
  window.setTimeout(()=>{boot.hidden=true;boot.setAttribute('aria-hidden','true')},reduce?0:600);
 };
 if(boot){
  document.body.classList.add('intro-active');
  boot.setAttribute('aria-hidden','false');
  [main,header,footer].forEach(el=>{if(el)el.inert=true});
  const lines=['Initialisation du noyau visuel…','Chargement des projets et des expériences…','Vérification des modules interactifs…','Synchronisation de l’interface responsive…','Accès autorisé. Bienvenue.'];
  let step=0;
  if(bootSkip)bootSkip.addEventListener('click',finishIntro);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!introClosed)finishIntro()});
  if(bootSkip)bootSkip.focus({preventScroll:true});
  const advance=()=>{
   if(introClosed)return;
   if(step<lines.length){
    const p=document.createElement('p');p.textContent=lines[step];if(bootLog)bootLog.appendChild(p);
    step++;const percent=Math.round(step/lines.length*100);
    if(bootProgress)bootProgress.style.width=percent+'%';
    if(bootValue)bootValue.textContent=String(percent).padStart(2,'0')+'%';
    if(bootLabel)bootLabel.textContent=step===lines.length?'SYSTÈME PRÊT':'CHARGEMENT DES MODULES';
    if(step===lines.length){if(bootReady)bootReady.textContent='SYSTÈME PRÊT · BIENVENUE';if(introTimer)clearInterval(introTimer);window.setTimeout(finishIntro,reduce?180:650)}
   }
  };
  if(reduce){
   if(bootLog)bootLog.textContent='Accès autorisé. Bienvenue.';
   if(bootProgress)bootProgress.style.width='100%';
   if(bootValue)bootValue.textContent='100%';
   if(bootLabel)bootLabel.textContent='SYSTÈME PRÊT';
   if(bootReady)bootReady.textContent='SYSTÈME PRÊT · BIENVENUE';
   window.setTimeout(finishIntro,250)
  }
  else{introTimer=window.setInterval(advance,560);advance()}
 }
 const nav=document.getElementById('nav'),toggle=document.getElementById('menuToggle');
 if(toggle&&nav){
  const closeMenu=()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Ouvrir le menu')};
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 }
 const bar=document.getElementById('scrollProgress');
 const updateScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;if(bar)bar.style.width=(max>0?Math.min(1,Math.max(0,window.scrollY/max))*100:0)+'%'};
 window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll,{passive:true});updateScroll();
 const reveals=[...document.querySelectorAll('.reveal')];
 if(reduce||!('IntersectionObserver'in window))reveals.forEach(el=>el.classList.add('visible'));
 else{const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -7% 0px'});reveals.forEach(el=>revealObserver.observe(el))}
 const links=[...document.querySelectorAll('#nav a[href^="#"]')],targets=[...document.querySelectorAll('main section[id]')];
 if('IntersectionObserver'in window){const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(link=>{const active=link.getAttribute('href')==='#'+entry.target.id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}),{rootMargin:'-35% 0px -55% 0px'});targets.forEach(section=>activeObserver.observe(section))}
 if(!reduce&&!window.matchMedia('(pointer: coarse)').matches){
  const visual=document.querySelector('.visual-card'),hero=document.querySelector('.hero-visual');
  if(visual&&hero){hero.addEventListener('pointermove',event=>{const r=hero.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;visual.style.transform='rotateY('+(-8+x*8)+'deg) rotateX('+(3-y*6)+'deg) translateY(-2px)'});hero.addEventListener('pointerleave',()=>visual.style.transform='')}
 }
})();
/* Progressive motion enhancements: no external runtime dependency */
(()=> {
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
 const title=document.querySelector('.hero h1');
 if(title&&!reduce&&!title.dataset.motionReady){
  title.dataset.motionReady='true';
  const original=title.innerHTML;
  const lines=[...title.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE||n.nodeName==='BR');
  let lineIndex=0;
  const rebuilt=document.createDocumentFragment();
  title.childNodes.forEach(node=>{
   if(node.nodeName==='BR'){rebuilt.appendChild(node.cloneNode());lineIndex++;return}
   if(node.nodeType===Node.TEXT_NODE){
    const value=node.textContent.trim();
    if(value){const word=document.createElement('span');word.className='motion-word';const inner=document.createElement('span');inner.textContent=value;word.appendChild(inner);rebuilt.appendChild(word);rebuilt.appendChild(document.createTextNode(' '))}
   }else rebuilt.appendChild(node.cloneNode(true));
  });
  title.replaceChildren(rebuilt);
  title.setAttribute('aria-label','TANON SETH DANIEL');
 }
 if(!finePointer||reduce)return;
 const addSpotlight=el=>{
  if(el.dataset.motionSpotlight)return;
  el.dataset.motionSpotlight='true';
  el.addEventListener('pointermove',e=>{
   const r=el.getBoundingClientRect();
   el.style.setProperty('--pointer-x',((e.clientX-r.left)/r.width*100)+'%');
   el.style.setProperty('--pointer-y',((e.clientY-r.top)/r.height*100)+'%');
   el.classList.add('is-pointer-active');
  },{passive:true});
  el.addEventListener('pointerleave',()=>el.classList.remove('is-pointer-active'),{passive:true});
 };
 document.querySelectorAll('.project-card,.skill-card,.hero-visual').forEach(addSpotlight);
 document.querySelectorAll('.project-card').forEach(card=>{
  const art=card.querySelector('.project-art');
  if(!art)return;
  card.addEventListener('pointermove',e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.transform='perspective(1100px) rotateX('+(-y*2.2)+'deg) rotateY('+(x*2.8)+'deg) translateY(-3px)';
  },{passive:true});
  card.addEventListener('pointerleave',()=>{card.style.transform=''}, {passive:true});
 });
 document.querySelectorAll('.button.primary,.button.light').forEach(button=>{
  button.addEventListener('pointermove',e=>{
   const r=button.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
   button.style.transform='translate3d('+Math.max(-5,Math.min(5,x*.08))+'px,'+Math.max(-4,Math.min(4,y*.12))+'px,0)';
  },{passive:true});
  button.addEventListener('pointerleave',()=>{button.style.transform=''}, {passive:true});
 });
})();
