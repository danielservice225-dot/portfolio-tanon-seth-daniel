if(window.lucide)window.lucide.createIcons();
(()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const nav=document.getElementById('nav');
 const toggle=document.getElementById('menuToggle');
 if(toggle&&nav){
  toggle.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
   nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
  }));
 }
 const bar=document.getElementById('scrollProgress');
 const updateScroll=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  if(bar)bar.style.width=(max>0?Math.min(1,Math.max(0,window.scrollY/max))*100:0)+'%';
 };
 window.addEventListener('scroll',updateScroll,{passive:true});
 window.addEventListener('resize',updateScroll,{passive:true});updateScroll();
 const sections=[...document.querySelectorAll('.reveal')];
 if(reduce||!('IntersectionObserver'in window)){sections.forEach(el=>el.classList.add('visible'))}
 else{
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:'0px 0px -7% 0px'});
  sections.forEach(el=>revealObserver.observe(el));
 }
 const links=[...document.querySelectorAll('#nav a[href^="#"]')];
 const targets=[...document.querySelectorAll('main section[id]')];
 if('IntersectionObserver'in window){
  const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting)links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
  }),{rootMargin:'-35% 0px -55% 0px'});
  targets.forEach(section=>activeObserver.observe(section));
 }
 if(!reduce&&!window.matchMedia('(pointer: coarse)').matches){
  const visual=document.querySelector('.visual-card');
  const hero=document.querySelector('.hero-visual');
  if(visual&&hero){
   hero.addEventListener('pointermove',event=>{
    const r=hero.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
    visual.style.transform='rotateY('+(-8+x*8)+'deg) rotateX('+(3-y*6)+'deg) translateY(-2px)';
   });
   hero.addEventListener('pointerleave',()=>visual.style.transform='');
  }
 }
})();