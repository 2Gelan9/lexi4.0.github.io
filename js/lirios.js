/* lirios.js — el nombre brilla en el centro y los lirios forman un corazón a su alrededor,
   unidos por una enredadera que nace de un tallo con raíces */
SC.lil = cvs("lil"); const L = SC.lil;
const LS = (() => { const s=document.createElement("canvas"); s.width=s.height=160; const g=s.getContext("2d"); g.translate(80,80);
  g.shadowColor="#d9a8ff"; g.shadowBlur=16;
  for(let i=0;i<6;i++){ g.save(); g.rotate(i*1.047); const gr=g.createLinearGradient(0,0,0,-62); gr.addColorStop(0,"#5a189a"); gr.addColorStop(1,"#d9a8ff");
    g.fillStyle=gr; g.strokeStyle="#f0d4ff"; g.lineWidth=1.5; g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(-24,-20,-18,-50,0,-64); g.bezierCurveTo(18,-50,24,-20,0,0); g.fill(); g.stroke(); g.restore(); }
  g.shadowBlur=6; g.strokeStyle="#ffe28a"; g.fillStyle="#ffe28a"; g.lineWidth=2;
  for(let i=0;i<6;i++){ const a=i*1.047+.5; g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(a)*20,Math.sin(a)*20); g.stroke(); g.beginPath(); g.arc(Math.cos(a)*22,Math.sin(a)*22,3,0,7); g.fill(); }
  return s; })();
const FNT = '"Great Vibes", cursive';
const eb = x => { x=clamp(x,0,1); return 1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2); };
const qp = (a,b,c,u) => (1-u)*(1-u)*a+2*(1-u)*u*b+u*u*c;
const hx = t => 16*Math.pow(Math.sin(t),3), hy = t => 13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
L.pts = []; L.vines = []; L.roots = []; L.ff = []; L.hb = null; L.gr = []; L.pb = []; L.G = null;

function buildLil(){
  const W=L.W, H=L.H, gy=H-34, topM=86, avail=gy-40-topM;
  const k=Math.min(W*.9/32, avail/29), cx=W/2, cy=topM+(avail-29*k)*.35+12.2*k;
  const P = (t,off) => { const x=hx(t), y=hy(t), dx=48*Math.pow(Math.sin(t),2)*Math.cos(t), dy=-13*Math.sin(t)+10*Math.sin(2*t)+6*Math.sin(3*t)+4*Math.sin(4*t), l=Math.hypot(dx,dy)||1;
    return [cx+x*k+(off||0)*dy/l*k*.0+(off||0)*(-dy/l)*0, cy-y*k]; };
  /* dos enredaderas desde la punta del corazón hasta los lóbulos */
  L.vines = [1,-1].map(side => { const pts=[]; for(let i=0;i<=120;i++){ const u=i/120, t=side>0?Math.PI-Math.PI*u:Math.PI+Math.PI*u, x=hx(t), y=hy(t);
      pts.push([cx+x*k, cy-y*k]); } return pts; });
  const tip = L.vines[0][0];
  /* longitud para repartir los lirios */
  const lenOf = pts => { let s=0; for(let i=1;i<pts.length;i++) s+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); return s; };
  const z = clamp(k*3.1,26,46), n = Math.max(8,Math.round(lenOf(L.vines[0])/(z*.92)));
  L.pts = [];
  L.vines.forEach((v,si) => { for(let j=1;j<=n;j++){ const u=(j-.5)/n, q=v[Math.min(120,Math.round(u*120))];
      L.pts.push({x:q[0]+rnd(-2,2), y:q[1]+rnd(-2,2), z:z*rnd(.92,1.1)*(.8+.35*Math.min(1,u*3)), u, ph:rnd(0,6), rot:rnd(0,6.28), d:1800+u*3400+si*120}); } });
  L.pts.sort((a,b) => a.y-b.y);
  /* tallo central y raíces */
  L.stem = {x:cx, y0:gy, y1:tip[1], sw:rnd(-8,8)};
  L.roots = Array.from({length:7}, (_,i) => { const s=i%2?1:-1, ex=s*rnd(20,90)*(1+i*.08), ey=rnd(14,28)+i*1.5;
    return {ex, ey, b:[0,1,2].map(() => ({u:rnd(.3,.8), dx:rnd(-20,20), dy:rnd(6,14)})), h:Array.from({length:8}, () => ({u:rnd(.2,.95), a:rnd(0,6.28), l:rnd(2,6)}))}; });
  /* lirios plantados a los costados, fuera del corazón: cada uno con su tallo, hojas y raíces */
  const edge = x => { let m=0; L.vines.forEach(v => v.forEach(q => { if(Math.abs(q[0]-x)<7&&q[1]>m) m=q[1]; })); return m; };
  const per=Math.max(5,Math.round(W/62)), zs=clamp(k*2.7,24,42); L.side=[];
  for(let i=0;i<per;i++) [-1,1].forEach(sd => {
    const x = sd<0 ? rnd(12,cx-26)*(.35+.65*(i/per))+ (i? 0:0) : W-rnd(12,cx-26)*(.35+.65*(i/per));
    const e = edge(x), top = Math.min(gy-60, Math.max(e+zs*1.1, topM+20)) + rnd(0,Math.max(0,gy-70-Math.max(e+zs*1.1,topM+20)));
    const st = 2600+L.side.length*260, z = zs*rnd(.85,1.1);
    L.side.push({x, top, sw:rnd(-14,14), st, rt:Array.from({length:3}, () => ({ex:rnd(-34,34), ey:rnd(12,24), b:[{u:rnd(.4,.7), dx:rnd(-12,12), dy:rnd(5,10)}]}))});
    L.pts.push({x:x+L.side[L.side.length-1].sw*.0, y:top, z, u:1, ph:rnd(0,6), rot:rnd(0,6.28), d:st+1500, side:true}); });
  L.G = {cx, cy, k, tip, gy};
  L.gr = Array.from({length:Math.ceil(W/14)}, (_,i) => ({x:i*14+rnd(0,10), h:rnd(7,15), ph:rnd(0,6)}));
  L.pb = Array.from({length:Math.ceil(W/22)}, () => ({x:rnd(0,W), y:gy+rnd(6,26), r:rnd(1.2,3)}));
  L.ff = Array.from({length:40}, () => ({x:rnd(0,W), y:rnd(0,H), v:rnd(.1,.4), ph:rnd(0,6)}));
  if(!L.hb) L.hb = [{x:-40,y:H*.2,tx:0,ty:0,nt:0,face:1,ph:0,c1:"#ff7eb6",c2:"#ffc4de"},{x:W+40,y:H*.55,tx:0,ty:0,nt:0,face:-1,ph:2,c1:"#4aa8ff",c2:"#b4dcff"}];
}

/* hoja larga de lirio con nervadura central y punta caída */
function leaf(g,x,y,ang,len,side,sc){ if(sc<=0) return; const l=len*sc; g.save(); g.translate(x,y); g.scale(side,1); g.rotate(ang);
  const gr=g.createLinearGradient(0,0,l,0); gr.addColorStop(0,"#1c5236"); gr.addColorStop(1,"#62cc90"); g.fillStyle=gr;
  g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(l*.45,-l*.2,l,l*.1); g.quadraticCurveTo(l*.5,l*.12,0,0); g.fill();
  g.strokeStyle="rgba(210,255,225,.55)"; g.lineWidth=.8; g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(l*.5,-l*.03,l*.95,l*.08); g.stroke(); g.restore(); }

/* colibrí dibujado con formas: cuerpo, cabeza, pico largo, cola y alas que aletean */
function hbDraw(g,b,t){
  g.save(); g.translate(b.x,b.y); g.scale(b.face,1); g.shadowColor=b.c1; g.shadowBlur=10;
  g.fillStyle=b.c2; g.beginPath(); g.moveTo(-8,2); g.lineTo(-21,11); g.lineTo(-17,2); g.lineTo(-23,-1); g.closePath(); g.fill();
  const f=Math.sin(t*.06+b.ph);
  g.fillStyle="rgba(255,255,255,.55)";
  [[-.9+f*.9,1],[-.4-f*.8,.8]].forEach(w => { g.save(); g.translate(-2,-3); g.rotate(w[0]); g.beginPath(); g.ellipse(-8,-6,13*w[1],4,-.4,0,7); g.fill(); g.restore(); });
  g.fillStyle=b.c1; g.beginPath(); g.ellipse(0,0,11,6,-.35,0,7); g.fill();
  g.fillStyle=b.c2; g.beginPath(); g.ellipse(1,3,7,3,-.35,0,7); g.fill();
  g.fillStyle=b.c1; g.beginPath(); g.arc(11,-5,5,0,7); g.fill();
  g.shadowBlur=0; g.strokeStyle="#3a1f2e"; g.lineWidth=1.4; g.beginPath(); g.moveTo(15,-5); g.lineTo(27,-3); g.stroke();
  g.fillStyle="#1a0d14"; g.beginPath(); g.arc(12.5,-6,1,0,7); g.fill(); g.restore();
}
function hbMove(b,t){
  if(t>b.nt){ const q=L.pts.length?L.pts[Math.floor(Math.random()*L.pts.length)]:{x:L.W/2,y:L.H/2};
    b.face=q.x>b.x?1:-1; b.tx=q.x-26*b.face; b.ty=q.y+rnd(-3,3); b.nt=t+rnd(1800,3200); }
  b.x+=(b.tx-b.x)*.035; b.y+=(b.ty-b.y)*.035+Math.sin(t*.02+b.ph)*.5;
}

function vineAt(v,u){ const f=clamp(u,0,1)*120, i=Math.min(119,Math.floor(f)), r=f-i; return [v[i][0]+(v[i+1][0]-v[i][0])*r, v[i][1]+(v[i+1][1]-v[i][1])*r]; }

L.draw = t => { const g=L.g, W=L.W, H=L.H, G=L.G; g.clearRect(0,0,W,H); if(!G) return; const gy=G.gy;
  L.ff.forEach(f => { f.ph+=.02; f.y-=f.v; f.x+=Math.sin(f.ph)*.4; if(f.y<0) f.y=H; g.fillStyle="rgba(217,168,255,"+(.4+.4*Math.sin(f.ph*2))+")"; g.beginPath(); g.arc(f.x,f.y,1.8,0,7); g.fill(); });
  /* resplandor del corazón */
  const gp=clamp((t-1500)/3500,0,1), pu=.5+.5*Math.sin(t*.003);
  if(gp>0){ const rg=g.createRadialGradient(G.cx,G.cy,0,G.cx,G.cy,G.k*17); rg.addColorStop(0,"rgba(199,125,255,"+(.28+.12*pu)*gp+")"); rg.addColorStop(1,"rgba(199,125,255,0)"); g.fillStyle=rg; g.fillRect(0,0,W,H); }
  /* tierra, piedritas, pasto */
  const sg=g.createLinearGradient(0,gy,0,H); sg.addColorStop(0,"#3b2417"); sg.addColorStop(1,"#1a0d09"); g.fillStyle=sg; g.fillRect(0,gy,W,H-gy);
  g.fillStyle="#5a3a28"; L.pb.forEach(p => { g.beginPath(); g.ellipse(p.x,p.y,p.r*1.4,p.r,0,0,7); g.fill(); });
  g.lineCap="round"; g.lineWidth=1.6;
  L.gr.forEach(b => { const sw=Math.sin(t*.002+b.ph)*3; g.strokeStyle="#2f7a4f"; [-1,0,1].forEach(q => { g.beginPath(); g.moveTo(b.x+q*2,gy+1); g.quadraticCurveTo(b.x+q*3+sw*.5,gy-b.h*.6,b.x+q*5+sw,gy-b.h+Math.abs(q)*3); g.stroke(); }); });
  /* raíces */
  const rp=clamp(t/1400,0,1); g.strokeStyle="#9a6a46";
  L.roots.forEach(r => { const K=16, kk=Math.ceil(K*rp), x0=G.cx, cxr=x0+r.ex*.3, cyr=gy+r.ey*.9, ptx=u => qp(x0,cxr,x0+r.ex,u), pty=u => qp(gy,cyr,gy+r.ey,u);
    g.lineWidth=2.6; g.beginPath(); g.moveTo(x0,gy); for(let q=1;q<=kk;q++){ const u=Math.min(q/K,rp); g.lineTo(ptx(u),pty(u)); } g.stroke();
    r.b.forEach(b => { if(rp<b.u) return; const q=Math.min(1,(rp-b.u)*3), x1=ptx(b.u), y1=pty(b.u); g.lineWidth=1.3; g.beginPath(); g.moveTo(x1,y1); g.quadraticCurveTo(x1+b.dx*.3*q,y1+b.dy*.9*q,x1+b.dx*q,y1+b.dy*q); g.stroke(); });
    g.lineWidth=.7; r.h.forEach(h => { if(rp<h.u) return; const x1=ptx(h.u), y1=pty(h.u); g.beginPath(); g.moveTo(x1,y1); g.lineTo(x1+Math.cos(h.a)*h.l,y1+Math.sin(h.a)*h.l+2); g.stroke(); }); });
  /* tallo central: de la tierra a la punta del corazón */
  const sp=clamp((t-400)/1400,0,1), S=L.stem, sm=y => S.x+Math.sin(y*.03+t*.0012)*3;
  if(sp>0){ const N=28, K=Math.ceil(N*sp); let a=[sm(S.y0),S.y0];
    for(let q=1;q<=K;q++){ const u=Math.min(q/N,sp), y=S.y0+(S.y1-S.y0)*u, b=[sm(y),y], w=7-3*u;
      g.strokeStyle="rgb("+Math.round(26+u*44)+","+Math.round(92+u*78)+","+Math.round(58+u*34)+")"; g.lineWidth=w; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke();
      g.strokeStyle="rgba(200,255,220,.32)"; g.lineWidth=Math.max(.8,w*.22); g.beginPath(); g.moveTo(a[0]-w*.22,a[1]); g.lineTo(b[0]-w*.22,b[1]); g.stroke(); a=b; }
    [.2,.45,.7].forEach((u,q) => { if(sp<u) return; const y=S.y0+(S.y1-S.y0)*u; leaf(g,sm(y),y,-.6+Math.sin(t*.002+q)*.08,46-u*20,q%2?-1:1,clamp((sp-u)*4,0,1)); }); }
  /* enredaderas que suben por los dos lados del corazón */
  const vp=clamp((t-1700)/3400,0,1);
  if(vp>0) L.vines.forEach((v,si) => { const N=Math.ceil(120*vp); let a=v[0];
    for(let q=1;q<=N;q++){ const b=v[q], u=q/120, w=5-3*u;
      g.strokeStyle="rgb("+Math.round(26+u*44)+","+Math.round(92+u*78)+","+Math.round(58+u*34)+")"; g.lineWidth=w; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke();
      g.strokeStyle="rgba(200,255,220,.28)"; g.lineWidth=Math.max(.7,w*.2); g.beginPath(); g.moveTo(a[0]-1,a[1]); g.lineTo(b[0]-1,b[1]); g.stroke(); a=b; }
    for(let q=6;q<=114;q+=9){ const u=q/120; if(vp<u) continue; const p=v[q], p2=v[q+1], ang=Math.atan2(p2[1]-p[1],p2[0]-p[0]), side=(q/9|0)%2?1:-1;
      leaf(g,p[0],p[1],ang+side*.9+Math.sin(t*.002+q)*.08,26-u*8,1,clamp((vp-u)*5,0,1)); } });
  /* lirios plantados en los costados */
  (L.side||[]).forEach((o,idx) => { const p=clamp((t-o.st)/1600,0,1), rp2=clamp((t-o.st+400)/900,0,1);
    g.strokeStyle="#9a6a46"; g.lineWidth=1.8; o.rt.forEach(r => { if(rp2<=0) return; g.beginPath(); g.moveTo(o.x,gy); g.quadraticCurveTo(o.x+r.ex*.3*rp2,gy+r.ey*.9*rp2,o.x+r.ex*rp2,gy+r.ey*rp2); g.stroke();
      r.b.forEach(b => { if(rp2<b.u) return; const x1=qp(o.x,o.x+r.ex*.3,o.x+r.ex,b.u), y1=qp(gy,gy+r.ey*.9,gy+r.ey,b.u); g.lineWidth=1; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x1+b.dx,y1+b.dy); g.stroke(); g.lineWidth=1.8; }); });
    if(p<=0) return;
    const mx=o.x+o.sw+Math.sin(t*.0015+o.x)*4, my=(gy+o.top)/2, at=u => [qp(o.x,mx,o.x,u), qp(gy,my,o.top,u)], N=22, K=Math.ceil(N*p); let a=at(0);
    for(let q=1;q<=K;q++){ const u=Math.min(q/N,p), b=at(u), w=5-2.6*u;
      g.strokeStyle="rgb("+Math.round(26+u*44)+","+Math.round(92+u*78)+","+Math.round(58+u*34)+")"; g.lineWidth=w; g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.stroke();
      g.strokeStyle="rgba(200,255,220,.3)"; g.lineWidth=Math.max(.7,w*.22); g.beginPath(); g.moveTo(a[0]-w*.22,a[1]); g.lineTo(b[0]-w*.22,b[1]); g.stroke(); a=b; }
    [.15,.3,.45,.6,.75].forEach((u,q) => { const c=at(u); leaf(g,c[0],c[1],-.55+Math.sin(t*.002+q*1.7+o.x)*.1,34-u*18,(q+idx)%2?-1:1,clamp((p-u)*3.5,0,1)); }); });
  /* lirios que rodean el nombre */
  L.pts.forEach(q => { const kk=(t-q.d)/700; if(kk<=0) return; const z=q.z*eb(kk)*(1+.05*Math.sin(t*.003+q.ph));
    g.save(); g.translate(q.x,q.y); g.rotate(q.rot+Math.sin(t*.001+q.ph)*.15); g.drawImage(LS,-z/2,-z/2,z,z); g.restore(); });
  /* nombre en el centro */
  const np=clamp((t-3800)/1600,0,1);
  if(np>0){ let fs=100; g.font=fs+"px "+FNT; fs=Math.min(fs*(G.k*19)/Math.max(1,g.measureText(NOMBRE).width), G.k*8); g.font=fs+"px "+FNT; g.textAlign="center"; g.textBaseline="middle";
    g.globalAlpha=np; g.shadowColor="#e0b3ff"; g.shadowBlur=14+10*pu; g.fillStyle="#fff"; g.fillText(NOMBRE,G.cx,G.cy-G.k*.5);
    g.shadowBlur=0; g.fillStyle="rgba(255,226,240,.9)"; g.fillText(NOMBRE,G.cx,G.cy-G.k*.5); g.globalAlpha=1; g.textAlign="start"; g.textBaseline="alphabetic"; }
  if(t>4500) L.hb.forEach(b => { hbMove(b,t); hbDraw(g,b,t); });
};

$("lt").textContent = "Brillan como tú";
L.onresize = buildLil; run(L); buildLil();
if(document.fonts && document.fonts.load) document.fonts.load('100px "Great Vibes"').then(buildLil);
