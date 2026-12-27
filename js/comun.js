/* comun.js — utilidades compartidas por todas las páginas (normalmente no necesitas tocarlo) */
const PAGE = document.body.dataset.page || "log", BASE = document.body.dataset.base || "";
const $ = id => document.getElementById(id), rnd = (a,b) => a + Math.random()*(b-a), clamp = (v,a,b) => Math.min(b,Math.max(a,v));
function ph(i){ const c=[["#ff7ab8","#7a2cff"],["#c77dff","#ff6fb1"],["#ff9ab8","#5a189a"]][i%3];
  return "data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='"+c[0]+"'/><stop offset='1' stop-color='"+c[1]+"'/></linearGradient></defs><rect width='100' height='100' fill='url(#g)'/><text x='50' y='64' font-size='42' text-anchor='middle'>💜</text></svg>"); }

const asset = p => !p ? "" : (/^(data:|https?:)/.test(p) ? p : BASE + encodeURI(p));
MEMS.forEach((m,i) => { m.i = asset(m.i) || ph(i); });
COLLAGE.forEach((c,i) => { c.i = asset(c.i) || ph(i+4); });
document.addEventListener("error", e => { const t=e.target; if(t.tagName==="IMG"&&!t.dataset.fb){ t.dataset.fb=1; t.src=ph(Math.floor(Math.random()*9)); } }, true);
function heart(g,s){ g.beginPath(); g.moveTo(0,s*.35); g.bezierCurveTo(-s,-s*.3,-s*.5,-s,0,-s*.45); g.bezierCurveTo(s*.5,-s,s,-s*.3,0,s*.35); g.fill(); }

/* ---- acceso: si no pasaron por el candado, vuelven al inicio ---- */
(function(){ if(PAGE==="log") return; let ok=false; try{ ok=sessionStorage.getItem("ok")==="1"; }catch(e){} if(!ok&&location.hash!=="#ok") location.replace(BASE+"index.html"); })();

/* ---- ventana de recuerdos ---- */
document.body.insertAdjacentHTML("beforeend", "<div id=\"modal\"><div id=\"mc\"><img id=\"mi\" alt=\"\"><h2 id=\"mt\"></h2><small id=\"md\"></small><p id=\"mp\"></p><button id=\"mcl\" class=\"btn\">Cerrar</button></div></div>");
function openMsg(t,x){ $("mi").style.display="none"; $("mt").textContent=t; $("md").textContent=""; $("mp").textContent=x; $("modal").classList.add("on"); }
function openMem(i){ const m=MEMS[i]; $("mi").style.display=""; $("mi").src=m.i; $("mt").textContent=m.t; $("md").textContent=m.d; $("mp").textContent=m.x; $("modal").classList.add("on"); }
$("mcl").onclick = () => $("modal").classList.remove("on");
$("modal").onclick = e => { if(e.target.id==="modal") $("modal").classList.remove("on"); };

/* ---- menú inferior ---- */
const PAGES = [["gal","🌌","Galaxia","galaxia.html"],["tree","🌹","Árbol","arbol.html"],["lil","💜","Lirios","lirios.html"],["mus","🎧","Playlist","playlist.html"],["let","💌","Carta","carta.html"],["col","🎬","Historia","historia.html"]];
/* ---- icono de la pestaña del navegador: busca recursos/iconos/<nombre>.<ext> (el menú de abajo conserva sus emojis) ---- */
function icono(key,el,emoji,onok){ const base=ICONOS[key]; el.textContent=emoji; if(!base) return; let i=0; const im=new Image(); im.className="ic"; im.alt="";
  im.onload=() => { el.textContent=""; el.appendChild(im); if(onok) onok(im.src); };
  im.onerror=() => { i++; if(i<ICON_EXT.length) im.src=asset(ICON_DIR+base+"."+ICON_EXT[i]); };
  im.src=asset(ICON_DIR+base+"."+ICON_EXT[0]); }
if(document.head){ const fl=document.createElement("link"); fl.rel="icon"; document.head.appendChild(fl); icono(PAGE,document.createElement("span"),"",src => { fl.href=src; }); }
if(PAGE!=="log"){ const n=document.createElement("nav"); n.id="nav";
  PAGES.forEach(p => { const a=document.createElement("a"); a.href=p[3]+"#ok"; if(p[0]===PAGE) a.className="on"; a.innerHTML="<span>"+p[1]+"</span>"+p[2]; n.appendChild(a); });
  document.body.appendChild(n); }

/* ---- lienzos (canvas) ---- */
const SC = {}; let cur = null;
function cvs(id){ const s=$("s-"+id), c=s.querySelector("canvas"); return {s, c, g:c?c.getContext("2d"):null, t0:0, W:0, H:0}; }
function size(o){ if(!o.c) return; const d=Math.min(devicePixelRatio||1,2); o.W=o.s.clientWidth; o.H=o.s.clientHeight; o.c.width=o.W*d; o.c.height=o.H*d; o.g.setTransform(d,0,0,d,0,0); }
function run(o){ cur=o; size(o); o.t0=performance.now(); }
addEventListener("resize", () => { if(cur){ size(cur); if(cur.onresize) cur.onresize(); } });
(function loop(){ if(cur&&cur.t0) cur.draw(performance.now()-cur.t0); requestAnimationFrame(loop); })();

/* ---- música: usa el archivo de recursos/musica/ y, si no existe, una melodía sintetizada ---- */
let ac, master, nextT = 0, step = 0, muted = false, aud = null, started = false;
function note(f,t,d,v,ty){ const o=ac.createOscillator(),g=ac.createGain(); o.type=ty; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.03); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(master); o.start(t); o.stop(t+d+.05); }
const TR = {
 gal:{st:.42,ch:[[261.63,329.63,392,523.25],[220,261.63,329.63,440],[174.61,220,261.63,349.23],[196,246.94,293.66,392]],pat:[0,1,2,3,2,1,3,2],mel:[659.25,587.33,523.25,587.33,523.25,440,523.25,493.88],w:"triangle"},
 tree:{st:.55,ch:[[196,246.94,293.66,392],[164.81,196,246.94,329.63],[261.63,329.63,392,523.25],[146.83,185,220,293.66]],pat:[0,2,1,3,1,2,3,2],mel:[587.33,493.88,392,493.88,440,493.88,392,370],w:"sine"},
 log:{st:.5,ch:[[440,523.25,659.25,880],[349.23,440,523.25,698.46],[261.63,329.63,392,523.25],[392,493.88,587.33,783.99]],pat:[0,1,2,3,2,1,3,2],mel:[1318.51,1174.66,987.77,880,987.77,1174.66,1046.5,880],w:"sine"},
 lil:{st:.32,ch:[[293.66,369.99,440,587.33],[246.94,293.66,369.99,493.88],[392,493.88,587.33,783.99],[329.63,392,493.88,659.25]],pat:[3,1,2,0,3,2,1,2],mel:[880,987.77,880,739.99,659.25,739.99,880,1174.66],w:"sine"},
 mus:{st:.5,ch:[[220,261.63,329.63,440],[174.61,220,261.63,349.23],[261.63,329.63,392,523.25],[196,246.94,293.66,392]],pat:[0,2,1,2,0,2,1,2],mel:[523.25,0,440,0,392,0,440,0],w:"triangle"},
 let:{st:.6,ch:[[174.61,220,261.63,349.23],[196,246.94,293.66,392],[164.81,196,246.94,329.63],[220,261.63,329.63,440]],pat:[0,1,2,1,3,1,2,1],mel:[698.46,659.25,587.33,523.25,587.33,659.25,523.25,440],w:"triangle"},
 col:{st:.36,ch:[[261.63,329.63,392,523.25],[196,246.94,293.66,392],[220,261.63,329.63,440],[174.61,220,261.63,349.23]],pat:[0,1,2,3,1,2,3,2],mel:[784,659.25,784,880,784,659.25,587.33,523.25],w:"triangle"}
};
let trk = TR.gal;
function sched(){ while(nextT < ac.currentTime+.6){ const ch=trk.ch[Math.floor(step/8)%4], i=step%8;
  note(ch[trk.pat[i]],nextT,trk.st*2.6,.15,trk.w); if(i===0) note(ch[0]/2,nextT,trk.st*7.5,.2,"sine");
  if(i%2===0){ const m=trk.mel[Math.floor(step/2)%trk.mel.length]; if(m) note(m,nextT,trk.st*2,.08,"sine"); } nextT+=trk.st; step++; } }
function setTrack(k){ trk=TR[k]||TR.gal; step=0; if(ac) nextT=ac.currentTime+.15; }

function startSynth(){ if(ac) return; try{ ac=new (window.AudioContext||window.webkitAudioContext)(); master=ac.createGain(); master.gain.value=muted?0:.5;
  const dl=ac.createDelay(); dl.delayTime.value=.38; const fb=ac.createGain(); fb.gain.value=.35;
  master.connect(ac.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(ac.destination);
  setTrack(PAGE); setInterval(sched,120); }catch(e){} }
function startMusic(){ if(started) return; started=true; const f=MUSICA[PAGE]; if(!f) return startSynth();
  aud=new Audio(asset(f)); aud.loop=true; aud.volume=.6; aud.muted=muted; aud.addEventListener("error",startSynth);
  aud.play().catch(e => { if(e.name==="NotAllowedError") started=false; else startSynth(); }); }
document.body.insertAdjacentHTML("beforeend","<button id='mx' aria-label='Música' style='display:block'>🔊</button>");
$("mx").onclick = () => { muted=!muted; $("mx").textContent=muted?"🔇":"🔊"; if(master) master.gain.value=muted?0:.5; if(aud) aud.muted=muted; };
["pointerdown","keydown","touchstart"].forEach(ev => addEventListener(ev, () => { startMusic(); if(ac&&ac.state!=="running") ac.resume(); }, {passive:true}));
startMusic();
