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
// Falling petals: runs without stopping
const c=document.getElementById('sky'),x=c.getContext('2d'),cols=['#e8679f','#f08fb8','#b877d6'];
let W=0,H=0,petals=[],last=0;
const make=y=>({x:Math.random()*W,y,s:7+Math.random()*7,v:35+Math.random()*45,p:Math.random()*7,c:cols[Math.random()*3|0]});
const size=()=>{const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0);
const n=Math.max(22,Math.min(55,W/26|0));while(petals.length<n)petals.push(make(Math.random()*H));petals.length=n};
size();addEventListener('resize',size);
const draw=t=>{const dt=Math.min((t-last)/1000,.05);last=t;x.clearRect(0,0,W,H);
for(const f of petals){f.y+=f.v*dt;f.x+=(Math.sin(t/1100+f.p)*30+12)*dt;
if(f.y>H+20||f.x>W+20)Object.assign(f,make(-20));
x.save();x.translate(f.x,f.y);x.rotate(t/1400+f.p);x.scale(1,.45+.55*Math.abs(Math.sin(t/700+f.p)));x.globalAlpha=.75;x.fillStyle=f.c;
x.beginPath();x.moveTo(0,f.s);x.bezierCurveTo(-f.s,f.s*.3,-f.s*.8,-f.s*.9,-f.s*.2,-f.s);x.lineTo(0,-f.s*.7);x.lineTo(f.s*.2,-f.s);x.bezierCurveTo(f.s*.8,-f.s*.9,f.s,f.s*.3,0,f.s);x.fill();x.restore()}
requestAnimationFrame(draw)};
requestAnimationFrame(draw);
