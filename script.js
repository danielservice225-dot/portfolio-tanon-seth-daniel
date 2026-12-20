if(window.lucide)window.lucide.createIcons();
(()=>{
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
 const gsap=window.gsap;
 const ScrollTrigger=window.ScrollTrigger;
 if(gsap&&ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
 const boot=document.getElementById('bootScreen');
 const progress=document.getElementById('bootProgress');
 const progressValue=document.getElementById('bootProgressValue');
 const skip=document.getElementById('bootSkip');
 const main=document.querySelector('main'),header=document.querySelector('.topbar'),footer=document.querySelector('footer');
 let introClosed=false,introTimeline=null,introFallback=null;
 const setPageInert=value=>[main,header,footer].forEach(el=>{if(el)el.inert=value});
 const finishIntro=()=>{
  if(!boot||introClosed)return;
  introClosed=true;
  if(introTimeline)introTimeline.kill();
  if(introFallback)clearTimeout(introFallback);
  setPageInert(false);
  document.body.classList.remove('intro-active');
  if(gsap&&!reduce)gsap.to(boot,{autoAlpha:0,duration:.62,ease:'power3.inOut',onComplete:()=>{boot.hidden=true;boot.setAttribute('aria-hidden','true')}});
  else{boot.hidden=true;boot.setAttribute('aria-hidden','true')}
 };
 const introExplore=document.querySelector('.boot-explore');
 if(introExplore)introExplore.addEventListener('click',event=>{event.preventDefault();finishIntro();window.setTimeout(()=>document.querySelector('#projets')?.scrollIntoView({behavior:reduce?'auto':'smooth'}),680)});
 if(boot){
  document.body.classList.add('intro-active');
  boot.setAttribute('aria-hidden','false');
  setPageInert(true);
  if(skip)skip.addEventListener('click',finishIntro);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!introClosed)finishIntro()});
  if(skip)skip.focus({preventScroll:true});
  if(gsap&&!reduce){
   gsap.set('.boot-intro-copy > *, .boot-work-label, .boot-work-card',{y:24,autoAlpha:0});
   gsap.set('.boot-frame',{scale:.985,autoAlpha:0});
   introTimeline=gsap.timeline({defaults:{ease:'power3.out'},onComplete:()=>{introFallback=setTimeout(finishIntro,450)}});
   introTimeline.to('.boot-frame',{scale:1,autoAlpha:1,duration:.72})
    .to('.boot-intro-copy > *',{y:0,autoAlpha:1,duration:.72,stagger:.085},'-=.35')
    .to('.boot-work-label',{y:0,autoAlpha:1,duration:.5},'-=.42')
    .to('.boot-work-card',{y:0,autoAlpha:1,duration:.58,stagger:.09},'-=.32')
    .to(progress,{scaleX:1,duration:1.5,ease:'power2.inOut'},'-=1.15')
    .to({value:0},{value:100,duration:1.5,ease:'power2.inOut',onUpdate(){if(progressValue)progressValue.textContent=String(Math.round(this.targets()[0].value)).padStart(2,'0')+'%'}},'<');
  }else{
   if(progress)progress.style.transform='scaleX(1)';
   if(progressValue)progressValue.textContent='100%';
   introFallback=setTimeout(finishIntro,reduce?150:900);
  }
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
 if(gsap&&ScrollTrigger&&!reduce){
  gsap.set(reveals,{autoAlpha:0,y:28,filter:'blur(5px)'});
  reveals.forEach((el)=>{
   gsap.to(el,{autoAlpha:1,y:0,filter:'blur(0px)',duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.utils.toArray('.project-card').forEach((card,i)=>{
   gsap.fromTo(card,{y:34,scale:.985},{y:0,scale:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 88%',once:true}});
  });
  gsap.to('.hero-bg',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}});
  gsap.to('.visual-card',{y:-18,rotateZ:1.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
 }else{
  if('IntersectionObserver'in window&&!reduce){
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -7% 0px'});
   reveals.forEach(el=>observer.observe(el));
  }else reveals.forEach(el=>el.classList.add('visible'));
 }
 const links=[...document.querySelectorAll('#nav a[href^="#"]')],targets=[...document.querySelectorAll('main section[id]')];
 if('IntersectionObserver'in window){const activeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(link=>{const active=link.getAttribute('href')==='#'+entry.target.id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}),{rootMargin:'-35% 0px -55% 0px'});targets.forEach(section=>activeObserver.observe(section))}
 if(!reduce&&finePointer){
  const visual=document.querySelector('.visual-card'),hero=document.querySelector('.hero-visual');
  if(visual&&hero){hero.addEventListener('pointermove',event=>{const r=hero.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;if(gsap)gsap.to(visual,{rotateY:-8+x*8,rotateX:3-y*6,y:-2,duration:.65,ease:'power3.out',overwrite:true});else visual.style.transform='rotateY('+(-8+x*8)+'deg) rotateX('+(3-y*6)+'deg) translateY(-2px)'});hero.addEventListener('pointerleave',()=>{if(gsap)gsap.to(visual,{rotateY:-8,rotateX:3,y:0,duration:.8,ease:'elastic.out(1,.55)'});else visual.style.transform=''})}
  document.querySelectorAll('.project-card').forEach(card=>{
   card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--pointer-x',((e.clientX-r.left)/r.width*100)+'%');card.style.setProperty('--pointer-y',((e.clientY-r.top)/r.height*100)+'%');if(gsap)gsap.to(card,{rotateX:-y*2.2,rotateY:x*2.8,y:-3,duration:.45,ease:'power2.out',overwrite:true})},{passive:true});
   card.addEventListener('pointerleave',()=>{if(gsap)gsap.to(card,{rotateX:0,rotateY:0,y:0,duration:.7,ease:'elastic.out(1,.6)',clearProps:'transform'});else card.style.transform=''});
  });
  document.querySelectorAll('.button.primary,.button.light').forEach(button=>{
   button.addEventListener('pointermove',e=>{const r=button.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(gsap)gsap.to(button,{x:Math.max(-5,Math.min(5,x*.08)),y:Math.max(-4,Math.min(4,y*.12)),duration:.35,ease:'power3.out',overwrite:true})},{passive:true});
   button.addEventListener('pointerleave',()=>{if(gsap)gsap.to(button,{x:0,y:0,duration:.65,ease:'elastic.out(1,.5)',clearProps:'transform'})});
  });
 }
 if(gsap&&!reduce){
  gsap.utils.toArray('.floating-tag').forEach((tag,i)=>gsap.to(tag,{y:i%2?-10:10,duration:3.4+i*.45,repeat:-1,yoyo:true,ease:'sine.inOut'}));
  gsap.utils.toArray('.visual-orbit').forEach((orbit,i)=>gsap.to(orbit,{rotation:360,duration:28+i*9,repeat:-1,ease:'none'}));
 }
 window.addEventListener('load',()=>{if(ScrollTrigger)ScrollTrigger.refresh()},{once:true});
})();
