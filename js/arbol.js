/* arbol.js — presiona la semilla → crece el árbol → las hojas forman un corazón → caen corazones */
SC.tree = cvs("tree"); const T = SC.tree;
const TW = 640, TH = 680, SX = 320;                    // espacio lógico del dibujo
const S = document.createElement("canvas"); S.width = TW*2; S.height = TH*2;
const sg = S.getContext("2d"); sg.scale(2,2);          // lienzo donde se va "pintando" el árbol

/* corazón paramétrico: x = 16 sin³t, y = 13cos t − 5cos 2t − 2cos 3t − cos 4t */
const HPT = []; for(let i=10;i<30;i+=.2){ const t=i/Math.PI; HPT.push([16*Math.pow(Math.sin(t),3), 13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)]); }
function hpoly(g,x,y,sc,ang,col,al){ g.save(); g.translate(x,y); g.rotate(ang||0); g.scale(sc,sc); g.globalAlpha=al==null?1:al; g.fillStyle=col;
  g.beginPath(); HPT.forEach((p,i) => g[i?"lineTo":"moveTo"](p[0],-p[1])); g.closePath(); g.fill(); g.restore(); }

/* ramas: [x1,y1, x2,y2, x3,y3, grosor, pasos, [ramas hijas]] (curvas de Bézier) */
const BR = [[320,680,355,250,285,200,30,100,[
  [325,500,240,417,125,400,13,100,[[235,435,219,430,179,395,2,40]]],
  [335,445,385,356,465,345,12,100,[[363,400,433,409,446,426,3,80]]],
  [324,281,322,248,319,217,3,40],
  [331,397,198,247,113,244,9,80,[[212,286,168,253,156,205,2,40],[283,345,220,315,180,330,4,60]]],
  [331,357,393,252,463,221,6,100,[[375,293,431,277,433,271,2,80]]]]]];
let act = [];
function addBr(list){ list.forEach(b => act.push({p:b, r:b[6], n:b[7], k:0, kids:b[8]||[]})); }
function growStep(){ const nw=[];
  act.forEach(b => { if(b.k<=b.n){ const t=b.k/(b.n-1), u=1-t, p=b.p, x=u*u*p[0]+2*t*u*p[2]+t*t*p[4], y=u*u*p[1]+2*t*u*p[3]+t*t*p[5];
      sg.save(); sg.fillStyle="rgb(150,82,40)"; sg.shadowColor="rgb(60,30,10)"; sg.shadowBlur=2; sg.beginPath(); sg.arc(x,y,b.r,0,6.283); sg.fill(); sg.restore();
      b.k++; b.r*=.97; nw.push(b); }
    else b.kids.forEach(c => nw.push({p:c, r:c[6], n:c[7], k:0, kids:c[8]||[]})); });
  act = nw; }

/* hojas: corazones colocados dentro de la ecuación del corazón */
const ri = (a,b) => Math.floor(rnd(a,b+1));
function inheart(x,y,r){ const a=x/r, b=y/r, q=a*a+b*b-1; return q*q*q-a*a*b*b*b<0; }
function bcol(){ const k=ri(1,3); return k===1?"rgb("+ri(160,200)+",0,"+ri(0,10)+")":k===2?"rgb(255,"+ri(0,50)+","+ri(0,50)+")":"rgb(255,"+ri(100,180)+","+ri(120,180)+")"; }
function mkBloom(w,h,full){ for(;;){ const x=rnd(20,w-20), y=rnd(20,h-20); if(inheart(x-w/2,h-(h-40)/2-y,240)) return {x,y,c:bcol(),a:rnd(.35,1),ang:rnd(0,6.28),sc:full?1:.1}; } }
let pend = Array.from({length:700}, () => mkBloom(640,650)), bl = [], fl = [];
function flowStep(){ pend.splice(0,2).forEach(b => bl.push(b));
  bl = bl.filter(b => { hpoly(sg,b.x,b.y,b.sc,b.ang,b.c,b.a); b.sc+=.1; return b.sc<=1.001; }); }
/* corazones que caen (máximo 15 a la vez, como el otoño del original) */
function fallStep(){
  if(fl.length<15){ const n=ri(1,2); for(let i=0;i<n;i++){ const b=mkBloom(640,650,true); b.a=1; b.pl=[rnd(-100,740),720]; b.sp=rnd(200,300); fl.push(b); } }
  fl = fl.filter(b => { if(b.x<-20||b.y>TH+20||b.sp<3) return false;
    b.x+=(b.pl[0]-b.x)/(b.sp*1.1); b.y+=(b.pl[1]-b.y)/(b.sp*1.1); b.ang+=.05; b.sp-=1; return true; }); }

/* animación por fases: 0 espera · 1 semilla cae · 2 crece · 3 florece · 4 caen corazones */
let fase = 0, hs = 2, sy = 340, ftl = 0, acc = 0, acc2 = 0, last = 0;
function paso(){
  if(fase===1){
    ftl = Math.min(ftl+10, TW+20); sg.save(); sg.strokeStyle="rgb(120,70,50)"; sg.lineWidth=5; sg.lineCap="round"; sg.beginPath(); sg.moveTo(SX-ftl/2,TH-2.5); sg.lineTo(SX+ftl/2,TH-2.5); sg.stroke(); sg.restore();
    if(hs>.2) hs*=.95; else { sy+=2; if(sy>TH+20){ fase=2; addBr(BR); $("root").style.opacity=1; } } }
  else if(fase===2){ growStep(); if(!act.length) fase=3; }
  else if(fase===3){ flowStep(); if(!pend.length&&!bl.length){ fase=4; $("top").style.opacity=0; setTimeout(() => { $("top").textContent=DEDIC; $("top").style.opacity=1; }, 900); } }
}
T.draw = t => { const g=T.g, W=T.W, H=T.H, dt=Math.min(100,t-last); last=t; acc+=dt;
  while(acc>=10){ paso(); acc-=10; }
  if(fase===4){ acc2+=dt; while(acc2>=25){ fallStep(); acc2-=25; } }
  g.clearRect(0,0,W,H);
  const s=Math.max(.3,Math.min(W/TW,(H-150)/TH)), ox=(W-TW*s)/2, oy=H-72-TH*s;
  g.save(); g.translate(ox,oy); g.scale(s,s);
  g.drawImage(S,0,0,TW,TH);
  if(fase<2){
    if(hs>.2){ g.shadowColor="#ff2d55"; g.shadowBlur=18; hpoly(g,SX,sy,hs*(fase===0?1+.06*Math.sin(t*.006):1),0,"rgb(190,26,37)"); g.shadowBlur=0; }
    else { g.fillStyle="rgb(190,26,37)"; g.beginPath(); g.arc(SX,sy,5,0,6.283); g.fill(); } }
  if(fase===4) fl.forEach(b => hpoly(g,b.x,b.y,1,b.ang,b.c,b.a));
  g.restore(); };

$("s-tree").addEventListener("pointerdown", () => { if(fase===0){ fase=1; $("top").style.opacity=0; } });
$("top").textContent = "Toca la semilla 💗"; $("top").style.opacity = 1;
function cuenta(){ let s=Math.max(0,Math.floor((new Date()-START)/1000)); const d=Math.floor(s/86400); s%=86400; const h=Math.floor(s/3600); s%=3600;
  $("cnt").textContent=d+" días, "+h+" h, "+Math.floor(s/60)+" min y "+(s%60)+" s amándote"; }
cuenta(); setInterval(cuenta,1000);
run(T);
