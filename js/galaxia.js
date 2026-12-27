/* galaxia.js — galaxia 3D navegable con corazón gigante y recuerdos que se pueden tocar */
SC.gal = cvs("gal");
const G = SC.gal; G.cards = [];
MEMS.forEach((m,i) => { const d=document.createElement("div"); d.className="mem"; d.innerHTML="<img alt=''><span></span>"; d.querySelector("img").src=m.i; d.querySelector("span").textContent=m.t; d.onclick=()=>openMem(i); G.s.appendChild(d); G.cards.push(d); });
/* galaxia 3D navegable con corazón gigante */
const HEARTMSG = "Este corazón gigante es lo que siento por ti; no cabe ni en una galaxia 💖";
const HK = .03, HY = .55, P = new Map(); let lastD = 0;
G.cam = {yaw:.5, pit:.5, dist:7, tz:3.6}; G.vy = 0; G.vp = 0; G.moved = 0; G.pts = [];
for(let i=0;i<1700;i++){ const r=Math.pow(Math.random(),.7); G.pts.push({k:0, r:r*1.3, a:(i%3)*2.094+r*5.5+rnd(-.4,.4)*(1.1-r*.5), y:rnd(-.04,.04)*(1.2-r), s:rnd(.8,2), c:["#fff","#ffc2e0","#d9b3ff","#ff6fb1"][i%4]}); }
for(let i=0;i<1600;i++){ const t=rnd(0,6.283), s=Math.pow(Math.random(),.4), hx=16*Math.pow(Math.sin(t),3), hy=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
  G.pts.push({k:1, x:hx*HK*s, y:(hy+2.5)*HK*s+HY, z:rnd(-1,1)*.26*(1-s*s*.85), s:rnd(1,2.6), c:["#ff2d75","#ff6fb1","#ff9ec9","#e91e63","#ffd1e3"][i%5]}); }
for(let i=0;i<350;i++){ const a=rnd(0,6.283), b=Math.acos(rnd(-1,1)), r=rnd(2.5,5); G.pts.push({k:2, x:r*Math.sin(b)*Math.cos(a), y:r*Math.cos(b), z:r*Math.sin(b)*Math.sin(a), s:rnd(.6,1.4), c:"#fff"}); }
function proj(x,y,z,W,H){ const c=G.cam, cs=Math.cos(c.yaw), sn=Math.sin(c.yaw), x1=x*cs+z*sn, z1=-x*sn+z*cs, cp=Math.cos(c.pit), sp=Math.sin(c.pit), y1=y*cp+z1*sp, z2=-y*sp+z1*cp, d=c.dist+z2;
  if(d<.35) return null; const f=Math.min(W,H)*1.25/d; return [W/2+x1*f, H*.56-y1*f, f, d]; }
G.cards.forEach((d,i) => { d.onclick = () => { if(G.moved<8) openMem(i); }; });
G.s.addEventListener("pointerdown", e => { P.set(e.pointerId,[e.clientX,e.clientY]); G.moved=0; G.vy=0; G.vp=0; });
addEventListener("pointermove", e => { if(!P.has(e.pointerId)||cur!==G) return; const o=P.get(e.pointerId), dx=e.clientX-o[0], dy=e.clientY-o[1]; P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===1){ G.cam.yaw+=dx*.006; G.cam.pit=clamp(G.cam.pit+dy*.005,-1.2,1.4); G.vy=dx*.006; G.vp=dy*.005; G.moved+=Math.abs(dx)+Math.abs(dy); }
  else if(P.size===2){ const p=[...P.values()], d=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]); if(lastD) G.cam.tz=clamp(G.cam.tz*lastD/d,1.2,8); lastD=d; G.moved+=10; } });
["pointerup","pointercancel"].forEach(ev => addEventListener(ev, e => { P.delete(e.pointerId); lastD=0; }));
G.s.addEventListener("wheel", e => { e.preventDefault(); G.cam.tz=clamp(G.cam.tz*(1+e.deltaY*.001),1.2,8); }, {passive:false});
G.s.addEventListener("click", e => { if(G.moved>8||e.target.closest(".mem")) return; const q=proj(0,HY,0,G.W,G.H); if(q&&Math.hypot(e.clientX-q[0],e.clientY-q[1])<q[2]*.55) openMsg("Mi corazón",HEARTMSG); });
G.draw = t => { const g=G.g, W=G.W, H=G.H, c=G.cam;
  if(!P.size){ c.yaw+=G.vy; c.pit=clamp(c.pit+G.vp,-1.2,1.4); G.vy*=.95; G.vp*=.95; if(Math.abs(G.vy)<.0004) c.yaw+=.0007; }
  c.dist+=(c.tz-c.dist)*.1;
  g.clearRect(0,0,W,H); g.globalCompositeOperation="lighter";
  const b=1+.07*Math.pow(Math.max(0,Math.sin(t*.004)),3), hc=proj(0,HY,0,W,H);
  if(hc){ const gr=g.createRadialGradient(hc[0],hc[1],0,hc[0],hc[1],hc[2]*.9); gr.addColorStop(0,"rgba(255,60,140,.45)"); gr.addColorStop(1,"rgba(255,60,140,0)"); g.fillStyle=gr; g.fillRect(0,0,W,H); }
  for(const p of G.pts){ let x,y,z,al;
    if(p.k===0){ const a=p.a+t*.00014*(1.3-p.r); x=Math.cos(a)*p.r; z=Math.sin(a)*p.r; y=p.y; al=.5+.5*Math.sin(t*.002+p.a*9); }
    else if(p.k===1){ x=p.x*b; y=(p.y-HY)*b+HY; z=p.z*b; al=.9; }
    else { x=p.x; y=p.y; z=p.z; al=.6; }
    const q=proj(x,y,z,W,H); if(!q) continue; g.globalAlpha=al; g.fillStyle=p.c; const sz=p.s*Math.min(2.2,q[2]/110); g.fillRect(q[0],q[1],sz,sz); }
  g.globalCompositeOperation="source-over"; g.globalAlpha=1;
  G.cards.forEach((el,i) => { const a=i/G.cards.length*6.283+t*.00006, r=.8+.3*(i%3)/2, q=proj(Math.cos(a)*r,(i%2?.08:-.08),Math.sin(a)*r,W,H);
    if(!q){ el.style.display="none"; return; } el.style.display="";
    el.style.transform="translate("+q[0]+"px,"+q[1]+"px) translate(-50%,-50%) scale("+clamp(3.4/q[3],.45,1.5)+")"; el.style.zIndex=Math.round(1000-q[3]*100); });
};

document.querySelectorAll(".nm").forEach(e => e.textContent=NAME);
function meses(){ const n=new Date(); const mo=(n.getFullYear()-START.getFullYear())*12+n.getMonth()-START.getMonth()-(n.getDate()<START.getDate()?1:0);
  const last=new Date(START.getFullYear(),START.getMonth()+mo,START.getDate()); $("meses").textContent=mo+" meses y "+Math.floor((n-last)/864e5)+" días juntos"; }
meses(); setInterval(meses,60000);
run(G);
