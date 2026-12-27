/* login.js — candado de amor: se escribe la fecha corrida (los guiones se ponen solos) y se abre solo al acertar */
const OK = [("0"+ANN.d).slice(-2)+("0"+ANN.m).slice(-2)+String(ANN.y).slice(-2), ("0"+ANN.d).slice(-2)+("0"+ANN.m).slice(-2)+ANN.y];
let opened = false;
function fmt(v){ const d=v.replace(/\D/g,"").slice(0,8); return d.length>4 ? d.slice(0,2)+"-"+d.slice(2,4)+"-"+d.slice(4) : d.length>2 ? d.slice(0,2)+"-"+d.slice(2) : d; }
function tryOpen(){
  if(opened) return; const v=$("dt").value.replace(/\D/g,"");
  if(OK.includes(v)){
    opened=true; $("pad").classList.add("open"); $("lm").textContent="Siempre supiste la clave de mi corazón 💜";
    try{ sessionStorage.setItem("ok","1"); }catch(e){}
    startMusic(); burst();
    setTimeout(() => { $("lock").style.opacity=0; }, 1800);
    setTimeout(() => { location.href="paginas/galaxia.html#ok"; }, 2900);
  } else {
    const p=$("pad"); p.classList.remove("shake"); void p.offsetWidth; p.classList.add("shake");
    $("lm").textContent="Ese no es el día… piensa en cuando todo empezó 💜";
  }
}
$("dt").addEventListener("input", () => { $("dt").value=fmt($("dt").value); if(OK.includes($("dt").value.replace(/\D/g,""))) tryOpen(); });
$("go").onclick=tryOpen; $("dt").addEventListener("keydown", e => { if(e.key==="Enter") tryOpen(); });
if(GIF_LOGIN){ $("gif").src=asset(GIF_LOGIN); $("gif").style.display="block"; }

/* ---------- adornos del candado ---------- */
const FX = $("fx"), fg = FX.getContext("2d"), LK = $("lock");
let fw=0, fh=0, cx=0, cy=0, S=[], K=[], HP=[], CON=[], conf=[], shoot=null;
const hx = t => 16*Math.pow(Math.sin(t),3), hy = t => 13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
function setup(){ const d=Math.min(devicePixelRatio||1,2); fw=LK.clientWidth; fh=LK.clientHeight; FX.width=fw*d; FX.height=fh*d; fg.setTransform(d,0,0,d,0,0);
  const r=$("pad").getBoundingClientRect(), l=LK.getBoundingClientRect(); cx=r.left-l.left+r.width/2; cy=r.top-l.top+r.height/2;
  S=Array.from({length:70}, () => ({x:rnd(0,fw), y:rnd(0,fh), ph:rnd(0,6), s:rnd(.8,2.2)}));
  K=Array.from({length:9}, () => ({x:rnd(0,fw), y:rnd(0,fh), v:rnd(.25,.7), ph:rnd(0,6), s:rnd(.7,1.2), r:rnd(-.6,.6), a:rnd(.5,.9)}));
  HP=Array.from({length:26}, () => ({x:rnd(0,fw), y:rnd(0,fh), v:rnd(.3,.9), ph:rnd(0,6), s:rnd(3,8), c:["#ff4d7e","#ff8fab","#c77dff","#ffb3c8","#ffd6ec"][Math.floor(rnd(0,5))]}));
  const sc=Math.min(fw*.92,380)/32; CON=[]; for(let i=0;i<=44;i++){ const t=i/44*Math.PI*2; CON.push([cx+hx(t)*sc, cy-26-hy(t)*sc*1.0+ 0]); } }
function burst(){ for(let i=0;i<110;i++) conf.push({x:cx,y:cy,vx:rnd(-7,7),vy:rnd(-10,2),g:.2,r:rnd(0,6),vr:rnd(-.25,.25),s:rnd(5,12),h:Math.random()<.55,c:["#ff4d7e","#ff9ec9","#d9a8ff","#ffe28a","#ffffff"][i%5]}); }
function keyDraw(x,y,s,r,a){ fg.save(); fg.translate(x,y); fg.rotate(r); fg.globalAlpha=a; fg.shadowColor="#ffd27a"; fg.shadowBlur=10; fg.strokeStyle=fg.fillStyle="#ffd27a"; fg.lineWidth=2*s;
  fg.beginPath(); fg.arc(0,-9*s,5*s,0,6.283); fg.stroke(); fg.fillRect(-1*s,-4*s,2*s,18*s); fg.fillRect(0,7*s,5*s,2*s); fg.fillRect(0,11*s,3.5*s,2*s); fg.restore(); }
function loopFx(ms){ const t=ms/1000; fg.clearRect(0,0,fw,fh);
  S.forEach(s => { fg.globalAlpha=.2+.8*Math.abs(Math.sin(t*1.5+s.ph)); fg.fillStyle="#fff"; const z=s.s*(.7+.4*Math.abs(Math.sin(t*2+s.ph))); fg.fillRect(s.x-z/2,s.y-.4,z,.8); fg.fillRect(s.x-.4,s.y-z/2,.8,z); });
  /* constelación en forma de corazón que se va dibujando */
  const pr=Math.min(1,t/6)*CON.length; fg.globalAlpha=.55; fg.strokeStyle="rgba(255,190,225,.7)"; fg.lineWidth=1; fg.beginPath();
  for(let i=0;i<=Math.floor(pr)&&i<CON.length;i++){ if(i) fg.lineTo(CON[i][0],CON[i][1]); else fg.moveTo(CON[0][0],CON[0][1]); } fg.stroke();
  CON.forEach((p,i) => { if(i>pr) return; fg.globalAlpha=.5+.5*Math.sin(t*2.4+i); fg.fillStyle="#fff"; fg.beginPath(); fg.arc(p[0],p[1],1.6+1.2*Math.abs(Math.sin(t*2+i*.7)),0,7); fg.fill(); });
  /* ondas de luz desde el candado */
  for(let k=0;k<3;k++){ const u=((t*.35+k/3)%1); fg.globalAlpha=(1-u)*.5; fg.strokeStyle="#d9a8ff"; fg.lineWidth=2; fg.beginPath(); fg.ellipse(cx,cy,50+u*150,40+u*120,0,0,7); fg.stroke(); }
  /* corazones que orbitan */
  for(let k=0;k<7;k++){ const a=t*.9+k/7*6.283, x=cx+Math.cos(a)*120, y=cy+Math.sin(a)*52, z=.65+.35*Math.sin(a); fg.save(); fg.translate(x,y); fg.globalAlpha=.55+.45*z; fg.shadowColor="#ff4d7e"; fg.shadowBlur=10; fg.fillStyle=k%2?"#ff8fab":"#ff4d7e"; heart(fg,(6+k%3*2)*z); fg.restore(); }
  /* llaves doradas flotando */
  K.forEach(k => { k.y-=k.v; if(k.y<-30){ k.y=fh+30; k.x=rnd(0,fw); } keyDraw(k.x+Math.sin(t+k.ph)*18,k.y,k.s,k.r+Math.sin(t*1.3+k.ph)*.4,k.a); });
  /* corazones que suben */
  HP.forEach(h => { h.y-=h.v; if(h.y<-20){ h.y=fh+20; h.x=rnd(0,fw); } fg.save(); fg.translate(h.x+Math.sin(t*1.5+h.ph)*12,h.y); fg.globalAlpha=.55; fg.fillStyle=h.c; heart(fg,h.s); fg.restore(); });
  /* estrella fugaz */
  if(!shoot&&Math.random()<.004) shoot={x:rnd(fw*.3,fw),y:rnd(0,fh*.3),u:0};
  if(shoot){ shoot.u+=.02; const x=shoot.x-shoot.u*220, y=shoot.y+shoot.u*120; fg.globalAlpha=1-shoot.u; fg.strokeStyle="#fff"; fg.lineWidth=2; fg.beginPath(); fg.moveTo(x,y); fg.lineTo(x+40,y-22); fg.stroke(); if(shoot.u>=1) shoot=null; }
  conf=conf.filter(c => c.y<fh+30); conf.forEach(c => { c.vy+=c.g; c.x+=c.vx; c.y+=c.vy; c.r+=c.vr; fg.save(); fg.translate(c.x,c.y); fg.rotate(c.r); fg.globalAlpha=.95; fg.fillStyle=c.c; if(c.h) heart(fg,c.s*.6); else fg.fillRect(-c.s/2,-c.s/4,c.s,c.s/2); fg.restore(); });
  fg.globalAlpha=1; requestAnimationFrame(loopFx); }
setup(); addEventListener("resize", setup); requestAnimationFrame(loopFx);
