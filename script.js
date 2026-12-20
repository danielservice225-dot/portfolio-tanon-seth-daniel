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

/* Cinematic intro runtime: matrix rain and progress */
(()=>{
 const intro=document.getElementById('portfolioIntro'),canvas=document.getElementById('introMatrix');if(!intro||!canvas)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){intro.remove();return}
 let seen=false;try{seen=sessionStorage.getItem('portfolio-intro-seen')==='1'}catch(e){}if(seen){intro.remove();return}
 const ctx=canvas.getContext('2d');let w=0,h=0,drops=[],raf=0,last=0;
 const chars='01アイウエオカキクケコサシスセソ<>[]{}#$%';
 const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);drops=Array.from({length:Math.ceil(w/18)},()=>Math.random()*-h/14)};
 const draw=t=>{if(!intro.isConnected)return;if(t-last>48){last=t;ctx.fillStyle='rgba(3,7,13,.13)';ctx.fillRect(0,0,w,h);ctx.font='11px monospace';for(let i=0;i<drops.length;i++){ctx.fillStyle=i%7===0?'#8affc7':'#2e9b70';ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*18,drops[i]*14);drops[i]+=Math.random()*.8+.25;if(drops[i]*14>h&&Math.random()>.975)drops[i]=0}}raf=requestAnimationFrame(draw)};
 resize();addEventListener('resize',resize,{passive:true});raf=requestAnimationFrame(draw);
 const pct=document.getElementById('introPercent');let value=0;const progress=setInterval(()=>{value=Math.min(100,value+Math.ceil(Math.random()*7));if(pct)pct.textContent=String(value).padStart(2,'0')+'%';if(value>=100)clearInterval(progress)},55);
 const close=()=>{if(!intro.isConnected)return;cancelAnimationFrame(raf);clearInterval(progress);intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),950);try{sessionStorage.setItem('portfolio-intro-seen','1')}catch(e){}};
 document.getElementById('introSkip')?.addEventListener('click',close);setTimeout(close,3100);addEventListener('keydown',e=>{if(e.key==='Escape')close()},{once:true});
})();
(()=>{
 const nodes=[...document.querySelectorAll('.reveal')],io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const siblings=nodes.filter(n=>n.parentElement===entry.target.parentElement);entry.target.style.transitionDelay=Math.min(siblings.indexOf(entry.target)*85,340)+'ms';entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.13,rootMargin:'0px 0px -7% 0px'});nodes.forEach(n=>io.observe(n));
 const links=[...document.querySelectorAll('#nav a[href^="#"]')],sections=[...document.querySelectorAll('main section[id]')],active=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>active.observe(s));
})();
(()=>{
 if(matchMedia('(pointer: coarse)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.querySelectorAll('.project-card,.visual-card').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;if(card.classList.contains('visual-card'))card.style.transform='perspective(900px) rotateY('+(x*5)+'deg) rotateX('+(-y*4)+'deg) translateY(-3px)'});card.addEventListener('pointerleave',()=>{if(card.classList.contains('visual-card'))card.style.transform=''})});
})();
