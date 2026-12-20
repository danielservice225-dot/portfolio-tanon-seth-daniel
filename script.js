const snow=document.getElementById('snow');
if(snow){for(let i=0;i<42;i++){const f=document.createElement('span');f.className='snowflake';f.textContent=i%5===0?'✦':'•';f.style.left=(Math.random()*100)+'%';f.style.fontSize=(5+Math.random()*10)+'px';f.style.animationDuration=(9+Math.random()*15)+'s';f.style.animationDelay=(-Math.random()*22)+'s';f.style.setProperty('--drift',((Math.random()-.5)*130)+'px');snow.appendChild(f)}}
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}
const projectObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');projectObserver.unobserve(entry.target)}}),{threshold:.18,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.project-card').forEach(card=>projectObserver.observe(card));
if(!reduceMotion&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('.project-art').forEach(art=>{
  art.addEventListener('pointermove',event=>{const r=art.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;art.style.transform='perspective(900px) rotateY('+(x*5)+'deg) rotateX('+(-y*5)+'deg) translateY(-3px)';});
  art.addEventListener('pointerleave',()=>{art.style.transform=''});
 });
}
