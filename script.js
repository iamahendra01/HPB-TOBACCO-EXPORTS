const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const age=$('#age');$$('.yr').forEach(e=>e.textContent=new Date().getFullYear());let ok;try{ok=localStorage.getItem('age')}catch(e){}
if(!ok){age.showModal();age.oncancel=e=>e.preventDefault()}
$('#yes').onclick=()=>{try{localStorage.setItem('age',1)}catch(e){}age.close()};
$('#mb').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('#m').classList.toggle('open'));
$$('[data-d]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.d).showModal());
$$('.x').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.documentElement.classList.add('js');
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('on')));$$('.rv .card').forEach(c=>c.style.transitionDelay=([...c.parentNode.children].indexOf(c)%4)*90+'ms');
$$('.card i').forEach(n=>{const end=+n.textContent;new IntersectionObserver((l,o)=>{if(!l[0].isIntersecting||calm)return;o.disconnect();let k=0;const t=setInterval(()=>{n.textContent=String(++k).padStart(2,'0');if(k>=end)clearInterval(t)},130)}).observe(n)});
$$('.rv').forEach(x=>io.observe(x));
const vo=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&!calm?e.target.play().catch(()=>{}):e.target.pause()));$$('video').forEach(v=>vo.observe(v));
const p=new URLSearchParams(location.search).get('p');if(p&&$('select'))$('select').value=p;
$$('.f').forEach(f=>f.onsubmit=e=>{e.preventDefault();const t=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');location.href='https://wa.me/918160985935?text='+encodeURIComponent('Trade enquiry\n'+t)});
if(!calm)for(let i=0,n=innerWidth<900?8:20;i<n;i++){const d=i%3,s=14+d*9;document.body.insertAdjacentHTML('beforeend',`<svg class="leaf" viewBox="0 0 20 40" width="${s}" style="left:${Math.random()*95}vw;opacity:${.18+d*.08};animation-duration:${22-d*5}s;animation-delay:-${Math.random()*20}s"><path fill="${['#C2A15A','#77762f','#7A4E2D'][i%3]}" d="M10 0C24 12 18 30 10 40C2 30-4 12 10 0Z"/><path stroke="#F4EEE2" d="M10 5V38"/></svg>`)}