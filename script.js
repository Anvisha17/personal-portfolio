const nav=document.getElementById('nav'),toggle=document.getElementById('toggle');
const setMenu=o=>{nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o)};
toggle.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));
document.getElementById('form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
location.href='mailto:kambleanvisha581@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\nReply to: '+d.get('email'));
document.getElementById('note').textContent='Your email app should open. Press send there. If nothing opens, email kambleanvisha581@gmail.com.';};
