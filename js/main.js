const t=document.querySelector('.tog'),m=document.querySelector('.menu');
t&&t.addEventListener('click',()=>m.classList.toggle('open'));
m&&m.addEventListener('click',e=>{if(e.target.tagName==='A')m.classList.remove('open')});
document.querySelectorAll('.slist button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('open')));
const md=document.querySelector('.modal');
document.querySelectorAll('[data-p]').forEach(c=>c.addEventListener('click',()=>{const d=JSON.parse(c.dataset.p);
 md.querySelector('.ph').innerHTML='<img src="'+d.i+'" alt="'+d.n+'">';md.querySelector('h3').textContent=d.n;md.querySelector('p').textContent=d.d;md.classList.add('open')}));
md&&md.addEventListener('click',e=>{if(e.target===md||e.target.tagName==='BUTTON')md.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&md)md.classList.remove('open')});
const f=document.querySelector('form');
f&&f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').style.display='block';f.reset()});

const chips=document.querySelectorAll('.chip');
chips.forEach(ch=>ch.addEventListener('click',()=>{
 chips.forEach(x=>x.setAttribute('aria-pressed',x===ch));
 let n=0;document.querySelectorAll('.card[data-cat]').forEach(cd=>{const s=ch.dataset.f==='all'||cd.dataset.cat===ch.dataset.f;cd.classList.toggle('hide',!s);if(s)n++});
 const e=document.getElementById('empty');if(e)e.style.display=n?'none':'block'}));

document.querySelectorAll('.chips button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.chips button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const f=b.dataset.f;let n=0;
 document.querySelectorAll('.grid .card').forEach(c=>{const s=f==='all'||c.dataset.cat===f;c.classList.toggle('hide',!s);if(s)n++});
 const e=document.querySelector('.none');if(e)e.style.display=n?'none':'block'}));
