/* carta.js — carta, poemario «Naturalexa» con cuenta regresiva, quest para desbloquear el adelanto y PDF */
$("lb").innerHTML = LETTER.map(p => "<p>"+p+"</p>").join(""); $("sg").textContent = FIRMA;

/* ---- cuenta regresiva ---- */
function bk(){ const ms=LIBRO-Date.now(); if(ms<=0){ $("bc").textContent="¡Hoy es el día! Tu poemario te espera 📖💜"; return; }
  const s=Math.floor(ms/1000); $("bc").textContent="Estará en tus manos en "+Math.floor(s/86400)+" d "+Math.floor(s%86400/3600)+" h "+Math.floor(s%3600/60)+" min "+(s%60)+" s"; }
bk(); setInterval(bk,1000);

/* ---- quest: 5 preguntas al azar, 4 alternativas distintas cada vez ---- */
const shuf = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
let rnd5 = [], qi = 0, busy = false;
function ronda(){ rnd5 = shuf(QUIZ).slice(0,QUIZ_N).map(q => ({q:q.q, ok:q.ok, ops:shuf([q.ok].concat(shuf(q.mal).slice(0,3)))})); qi=0; busy=false; $("qm").textContent=""; pregunta(); }
function pregunta(){ const o=rnd5[qi]; $("qpg").textContent="Pregunta "+(qi+1)+" de "+rnd5.length;
  const b=$("qbody"); b.innerHTML=""; const q=document.createElement("div"); q.className="qq"; q.textContent=o.q; b.appendChild(q);
  o.ops.forEach(t => { const bt=document.createElement("button"); bt.className="op"; bt.textContent=t; bt.onclick=() => responder(bt,t===o.ok); b.appendChild(bt); }); }
function responder(bt,bien){ if(busy) return; busy=true; bt.classList.add(bien?"ok":"no");
  if(bien){ setTimeout(() => { qi++; busy=false; if(qi>=rnd5.length) ganar(); else pregunta(); }, 700); }
  else{ $("qm").textContent="Vuelva a intentarlo, bonita… 💜";
    [...$("qbody").querySelectorAll(".op")].forEach(x => { if(x.textContent===rnd5[qi].ok) x.classList.add("ok"); });
    setTimeout(() => { $("qm").textContent="Vuelva a intentarlo, bonita… 💜"; ronda(); $("qm").textContent="Nueva ronda, vuelva a intentarlo, bonita… 💜"; }, 1600); } }
function ganar(){ burst(); setTimeout(burst,500); $("qpg").textContent="¡Felicitaciones! 🎉";
  const b=$("qbody"); b.innerHTML="<div class='qq'>Aquí tienes un adelanto de tu poemario. Toca cada recuadro para verlo:</div><div id='prz'></div>";
  PREMIOS.forEach(p => { const d=document.createElement("div"); d.className="fr"; d.innerHTML="<img alt=''><div></div>"; const src=asset(p.i)||ph(2); d.firstChild.src=src; d.lastChild.textContent=p.c;
    d.onclick=() => { $("mi").style.display=""; $("mi").src=d.firstChild.src; $("mt").textContent=p.c; $("md").textContent="Naturalexa"; $("mp").textContent=""; $("modal").classList.add("on"); }; $("prz").appendChild(d); });
  $("qm").textContent="Pero aún no es hora, mi bellotaaaa… espérese un poquito más. “Te amumuuuu” 💜 Atte. Pato"; }
$("qgo").onclick = ronda;

/* ---- botón PDF ---- */
$("pdf").onclick = () => { const m=$("pdfm");
  if(PDF_LISTO){ const a=document.createElement("a"); a.href=asset(PDF_CARTA); a.download=""; document.body.appendChild(a); a.click(); a.remove(); m.textContent="Descargando… 💜"; }
  else m.textContent="Te amoooo mi amor, pero aún espérate mi bonita… 💜"; };

/* ---- fondo animado: lirios que caen, estrellitas y confeti al ganar ---- */
const FX = $("fx"), fg = FX.getContext("2d"), FS = $("s-let");
const LIL = (() => { const s=document.createElement("canvas"); s.width=s.height=120; const g=s.getContext("2d"); g.translate(60,60); g.shadowColor="#d9a8ff"; g.shadowBlur=12;
  for(let i=0;i<6;i++){ g.save(); g.rotate(i*1.047); const gr=g.createLinearGradient(0,0,0,-46); gr.addColorStop(0,"#5a189a"); gr.addColorStop(1,"#d9a8ff"); g.fillStyle=gr; g.strokeStyle="#f0d4ff"; g.lineWidth=1.2;
    g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(-18,-14,-13,-37,0,-48); g.bezierCurveTo(13,-37,18,-14,0,0); g.fill(); g.stroke(); g.restore(); }
  g.shadowBlur=4; g.fillStyle="#ffe28a"; for(let i=0;i<6;i++){ const a=i*1.047+.5; g.beginPath(); g.arc(Math.cos(a)*15,Math.sin(a)*15,2.4,0,7); g.fill(); } return s; })();
let fw=0, fh=0, lilies=[], stars=[], conf=[];
function fxSize(){ const d=Math.min(devicePixelRatio||1,2); fw=FS.clientWidth; fh=FS.clientHeight; FX.width=fw*d; FX.height=fh*d; fg.setTransform(d,0,0,d,0,0);
  lilies=Array.from({length:Math.max(14,Math.round(fw/22))}, () => ({x:rnd(0,fw), y:rnd(-fh,fh), v:rnd(.5,1.4), s:rnd(16,36), ph:rnd(0,6), r:rnd(0,6.28), vr:rnd(-.02,.02), a:rnd(.45,.85)}));
  stars=Array.from({length:50}, () => ({x:rnd(0,fw), y:rnd(0,fh), ph:rnd(0,6), s:rnd(.8,2.2)})); }
addEventListener("resize", fxSize); fxSize();
function burst(){ for(let i=0;i<90;i++) conf.push({x:fw/2, y:fh*.35, vx:rnd(-6,6), vy:rnd(-9,-1), g:.18, r:rnd(0,6), vr:rnd(-.2,.2), s:rnd(6,14), h:Math.random()<.5, c:["#ff4d7e","#ff9ec9","#d9a8ff","#ffe28a","#fff"][i%5]}); }
(function fxLoop(t){ fg.clearRect(0,0,fw,fh);
  stars.forEach(s => { fg.globalAlpha=.25+.75*Math.abs(Math.sin(t*.002+s.ph)); fg.fillStyle="#fff"; const z=s.s*(.7+.5*Math.abs(Math.sin(t*.003+s.ph)));
    fg.fillRect(s.x-z/2,s.y-.4,z,.8); fg.fillRect(s.x-.4,s.y-z/2,.8,z); });
  lilies.forEach(l => { l.y+=l.v; l.r+=l.vr; if(l.y>fh+40){ l.y=-40; l.x=rnd(0,fw); }
    fg.save(); fg.globalAlpha=l.a; fg.translate(l.x+Math.sin(t*.001+l.ph)*22,l.y); fg.rotate(l.r); fg.drawImage(LIL,-l.s/2,-l.s/2,l.s,l.s); fg.restore(); });
  conf=conf.filter(c => c.y<fh+30); conf.forEach(c => { c.vy+=c.g; c.x+=c.vx; c.y+=c.vy; c.r+=c.vr; fg.save(); fg.translate(c.x,c.y); fg.rotate(c.r); fg.globalAlpha=.95; fg.fillStyle=c.c;
    if(c.h) heart(fg,c.s*.6); else fg.fillRect(-c.s/2,-c.s/4,c.s,c.s/2); fg.restore(); });
  fg.globalAlpha=1; requestAnimationFrame(fxLoop); })(0);
