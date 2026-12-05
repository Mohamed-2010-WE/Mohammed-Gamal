const tx=[...document.querySelectorAll('[data-ar]')].filter(e=>e.dataset.ar!=='');
tx.forEach(e=>e.dataset.en=e.innerHTML);
const words=['Python','Machine Learning','Deep Learning','Data Analysis','NumPy','Pandas','Matplotlib','Scikit-learn','Jupyter','Teamwork'];
const wa=['Python','تعلم الآلة','التعلم العميق','تحليل البيانات','NumPy','Pandas','Matplotlib','Scikit-learn','Jupyter','العمل الجماعي'];
let ar=false;try{ar=localStorage.getItem('lang')==='ar'}catch(e){}
function setLang(){
  document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
  tx.forEach(e=>e.innerHTML=ar?e.dataset.ar:e.dataset.en);
  const w=(ar?wa:words).map(x=>'<span>'+x+'</span>').join('');
  ['mq1','mq2'].forEach(i=>document.getElementById(i).innerHTML=w+w);
  document.getElementById('lang').textContent=ar?'EN':'AR';
  document.title=ar?'محمد جمال سيد | طالب ذكاء اصطناعي':'Mohammed Gamal Sayed | AI Student';
  try{localStorage.setItem('lang',ar?'ar':'en')}catch(e){}
}
document.getElementById('lang').onclick=()=>{ar=!ar;setLang()};setLang();

function tilt(el,t,k){el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${x*k}deg) rotateX(${-y*k}deg)`});el.addEventListener('mouseleave',()=>t.style.transform='')}
const ar_=document.getElementById('arch');tilt(ar_,ar_.firstElementChild,5);
document.querySelectorAll('.pj').forEach(c=>tilt(c,c,3));

const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.rv').forEach(s=>{const l=document.createElement('div');l.className='ldr';l.setAttribute('aria-hidden','true');l.innerHTML='<div class="lt"><span class="sp"></span><b></b></div><span class="sb" style="width:70%"></span><span class="sb" style="width:90%"></span><span class="sb" style="width:55%"></span>';s.prepend(l)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const s=e.target;io.unobserve(s);s.classList.add('v');if(rm)return;s.querySelector('.ldr b').textContent=ar?'جاري التحميل...':'Loading...';s.classList.add('loading');setTimeout(()=>{s.classList.remove('loading');s.classList.add('done')},650+Math.random()*350)}),{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const links=[...document.querySelectorAll('#menu a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));

const ring=document.getElementById('ring'),stage=document.getElementById('stage'),lb=document.getElementById('lb');
let ang=-12,drag=false,sx=0,moved=0,hov=false;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
stage.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;moved=0});
addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-sx;sx=e.clientX;moved+=Math.abs(d);ang+=d*.45});
addEventListener('pointerup',()=>drag=false);
stage.addEventListener('mouseenter',()=>hov=true);stage.addEventListener('mouseleave',()=>hov=false);
stage.addEventListener('click',e=>{const im=e.target.closest('img');if(im&&moved<6){lb.querySelector('img').src=im.src;lb.classList.add('on')}});
lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
(function loop(){requestAnimationFrame(loop);if(!drag&&!hov&&!calm)ang+=.08;ring.style.transform=`rotateX(-4deg) rotateY(${ang}deg)`})();

const lbx=document.getElementById('lb');
document.querySelectorAll('.opencv').forEach(b=>b.onclick=e=>{e.preventDefault();lbx.querySelector('img').src=lbx.dataset.cv;lbx.classList.add('on','cv')});
lbx.addEventListener('click',()=>lbx.classList.remove('cv'));
document.querySelectorAll('.cimg').forEach(i=>i.onclick=()=>{lbx.querySelector('img').src=i.src;lbx.classList.remove('cv');lbx.classList.add('on')});

const nv=document.querySelector('.nav'),bgb=document.getElementById('bg');
bgb.onclick=()=>{const o=nv.classList.toggle('open');bgb.setAttribute('aria-expanded',o)};
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{nv.classList.remove('open');bgb.setAttribute('aria-expanded',false)}));
