const nav=document.getElementById('nav'),toggle=document.getElementById('toggle');
const setMenu=o=>{nav.classList.toggle('open',o);toggle.setAttribute('aria-expanded',o)};
toggle.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section').forEach(s=>spy.observe(s));
document.getElementById('form').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);
location.href='mailto:kambleanvisha581@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\nReply to: '+d.get('email'));
document.getElementById('note').textContent='Your email app should open. Press send there. If nothing opens, email kambleanvisha581@gmail.com.';};

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!still){
document.documentElement.classList.add('js');
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}));
document.querySelectorAll('section').forEach(s=>rv.observe(s));
const t=document.getElementById('type'),full=t.textContent;let n=0;t.textContent='';
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();const i=setInterval(()=>{t.textContent=full.slice(0,++n);if(n>=full.length)clearInterval(i)},35)}).observe(t);
}
const c=document.getElementById('sky'),x=c.getContext('2d'),cols=['#ee92bd','#f7b3cf','#c98be0'];let petals=[];
const size=()=>{c.width=innerWidth;c.height=innerHeight;petals=Array.from({length:Math.max(16,innerWidth/38|0)},(_,i)=>({x:Math.random()*c.width,y:Math.random()*c.height,s:5+Math.random()*5,v:.4+Math.random()*.6,p:Math.random()*7,c:cols[i%3]}))};
size();addEventListener('resize',size);
(function draw(t){x.clearRect(0,0,c.width,c.height);for(const f of petals){f.y+=f.v;f.x+=Math.sin(t/1100+f.p)*.6+.15;
if(f.y>c.height+12){f.y=-12;f.x=Math.random()*c.width}
x.save();x.translate(f.x,f.y);x.rotate(t/1400+f.p);x.scale(1,.4+.6*Math.abs(Math.sin(t/700+f.p)));x.globalAlpha=.65;x.fillStyle=f.c;x.beginPath();x.moveTo(0,f.s);x.bezierCurveTo(-f.s*1.2,0,-f.s*.6,-f.s,-f.s*.15,-f.s*.75);x.lineTo(0,-f.s*.5);x.lineTo(f.s*.15,-f.s*.75);x.bezierCurveTo(f.s*.6,-f.s,f.s*1.2,0,0,f.s);x.fill();x.restore()}
requestAnimationFrame(draw)})(0);
