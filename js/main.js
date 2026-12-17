const t=document.querySelector('.tog'),m=document.querySelector('.menu');
t&&t.addEventListener('click',()=>m.classList.toggle('open'));
m&&m.addEventListener('click',e=>{if(e.target.tagName==='A')m.classList.remove('open')});
document.querySelectorAll('.slist button').forEach(b=>b.addEventListener('click',()=>b.classList.toggle('open')));
const f=document.querySelector('form');
f&&f.addEventListener('submit',e=>{e.preventDefault();document.getElementById('ok').style.display='block';f.reset()});
