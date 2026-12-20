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
 const shots=boot?[...boot.querySelectorAll('[data-film-shot]')]:[];
 const setPageInert=value=>[main,header,footer].forEach(el=>{if(el)el.inert=value});
 const finishIntro=()=>{
  if(!boot||introClosed)return;
  introClosed=true;
  if(introTimeline)introTimeline.kill();
  if(introFallback)clearTimeout(introFallback);
  const revealPage=()=>{
   boot.hidden=true;
   boot.setAttribute('aria-hidden','true');
   setPageInert(false);
   document.body.classList.remove('intro-active');
  };
  if(gsap&&!reduce)gsap.to(boot,{autoAlpha:0,duration:.78,ease:'power4.inOut',onComplete:revealPage});
  else revealPage();
 };
 if(boot){
  document.body.classList.add('intro-active');
  boot.hidden=false;
  boot.setAttribute('aria-hidden','false');
  setPageInert(true);
  if(skip)skip.addEventListener('click',finishIntro);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!introClosed)finishIntro()});
  if(skip)skip.focus({preventScroll:true});
  if(gsap&&!reduce){
   const meter={value:0};
   gsap.set('.film-shell',{autoAlpha:0,y:18});
   gsap.set('.film-title-line',{yPercent:112});
   gsap.set('.film-kicker,.film-role,.film-lead,.film-proof,.film-copy-bottom,.film-stage-index,.film-stage-foot,.film-footer',{autoAlpha:0,y:14});
   gsap.set(shots,{autoAlpha:0,scale:1.018});
   if(shots[0])gsap.set(shots[0],{autoAlpha:1,scale:1});
   gsap.set('.film-shot-caption > *',{autoAlpha:0,y:18});
   gsap.set('.film-shot img',{scale:1.12,xPercent:2});
   introTimeline=gsap.timeline({defaults:{ease:'power3.out'},onComplete:()=>{introFallback=setTimeout(finishIntro,420)}});
   introTimeline
    .to('.film-shell',{autoAlpha:1,y:0,duration:.68})
    .from('.film-brand',{autoAlpha:0,y:-10,duration:.48},'-=.34')
    .to('.film-kicker',{autoAlpha:1,y:0,duration:.42},'-=.18')
    .to('.film-title-line',{yPercent:0,duration:.82,stagger:.13,ease:'power4.out'},'-=.08')
    .to('.film-role,.film-lead',{autoAlpha:1,y:0,duration:.55,stagger:.12},'-=.18')
    .to('.film-proof,.film-copy-bottom,.film-stage-index,.film-stage-foot,.film-footer',{autoAlpha:1,y:0,duration:.42,stagger:.06},'-=.12')
    .to(shots[0],{scale:1,autoAlpha:1,duration:.25},'-=.35')
    .to(shots[0].querySelector('img'),{scale:1,xPercent:0,duration:1.25,ease:'power2.out'},'<')
    .to(shots[0].querySelectorAll('.film-shot-caption > *'),{autoAlpha:1,y:0,duration:.36,stagger:.07},'-=.82')
    .to('#bootProgress',{scaleX:1,duration:6.15,ease:'none'},1.65)
    .to(meter,{value:100,duration:6.15,ease:'none',onUpdate(){const value=document.getElementById('bootProgressValue');if(value)value.textContent=String(Math.round(this.targets()[0].value)).padStart(2,'0')+'%'}},1.65);
   shots.forEach((shot,index)=>{
    if(index===0)return;
    const previous=shots[index-1];
    const at=2.15+(index-1)*1.12;
    introTimeline.to(previous,{autoAlpha:0,scale:1.012,duration:.34,ease:'power2.inOut'},at)
     .call(()=>{const counter=document.getElementById('filmCounter');if(counter)counter.textContent=String(index+1).padStart(2,'0')+' / 04'},null,at+.28)
     .set(shot,{autoAlpha:1,scale:1.018},at+.28)
     .to(shot,{scale:1,autoAlpha:1,duration:.18},at+.28);
    const image=shot.querySelector('img');
    if(image)introTimeline.fromTo(image,{scale:1.13,xPercent:index%2?3:-3},{scale:1,xPercent:0,duration:.92,ease:'power2.out'},at+.28);
    else introTimeline.fromTo(shot.querySelector('.film-type-art'),{scale:1.08,xPercent:3},{scale:1,xPercent:0,duration:.92,ease:'power2.out'},at+.28);
    introTimeline.to(shot.querySelectorAll('.film-shot-caption > *'),{autoAlpha:1,y:0,duration:.34,stagger:.055},at+.62);
   });
   introTimeline.to({}, {duration:.35},6.15);
  }else if(reduce){
   if(shots.length)shots.forEach((shot,index)=>shot.classList.toggle('is-active',index===0));
   const value=document.getElementById('bootProgressValue');
   if(value)value.textContent='100%';
   const meter=document.getElementById('bootProgress');
   if(meter)meter.style.transform='scaleX(1)';
   introFallback=setTimeout(finishIntro,1100);
  }else{
   let index=0;
   const counter=document.getElementById('filmCounter');
   const value=document.getElementById('bootProgressValue');
   const meter=document.getElementById('bootProgress');
   const showNext=()=>{
    index=Math.min(index+1,shots.length-1);
    shots.forEach((shot,i)=>shot.classList.toggle('is-active',i===index));
    if(counter)counter.textContent=String(index+1).padStart(2,'0')+' / 04';
    if(value)value.textContent=String(Math.round(index/(shots.length-1)*100)).padStart(2,'0')+'%';
    if(index<shots.length-1)introFallback=setTimeout(showNext,1050);
    else introFallback=setTimeout(finishIntro,650);
   };
   if(meter){meter.style.transition='transform 5.1s linear';requestAnimationFrame(()=>meter.style.transform='scaleX(1)')}
   introFallback=setTimeout(showNext,1450);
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

 const backToTop=document.getElementById('backToTop');
 const updateBackToTop=()=>{if(backToTop)backToTop.classList.toggle('is-visible',window.scrollY>520)};
 if(backToTop){
  backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
  window.addEventListener('scroll',updateBackToTop,{passive:true});
  updateBackToTop();
 }
 const contactDock=document.getElementById('contactDock');
 const dockToggle=document.getElementById('contactDockToggle');
 const dockPanel=document.getElementById('contactDockPanel');
 const setDockOpen=open=>{
  if(!contactDock||!dockToggle||!dockPanel)return;
  contactDock.classList.toggle('is-open',open);
  dockToggle.setAttribute('aria-expanded',String(open));
  dockToggle.setAttribute('aria-label',open?'Fermer les moyens de contact':'Ouvrir les moyens de contact');
  dockPanel.setAttribute('aria-hidden',String(!open));
 };
 if(contactDock&&dockToggle){
  dockToggle.addEventListener('click',()=>setDockOpen(!contactDock.classList.contains('is-open')));
  document.addEventListener('pointerdown',event=>{if(!contactDock.contains(event.target))setDockOpen(false)});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setDockOpen(false)});
 }

 window.addEventListener('load',()=>{if(ScrollTrigger)ScrollTrigger.refresh()},{once:true});
})();
