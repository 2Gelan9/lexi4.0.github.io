/* playlist.js — QR dentro de un corazón que late + lluvia de corazones y letras A */
/* ---- lluvia de corazones en Playlist ---- */
const HP = HEART_PNG ? Object.assign(new Image(),{src:asset(HEART_PNG)}) : null;
const M = SC.mus = cvs("mus"); M.hs = [];
for(let i=0;i<75;i++) M.hs.push({a:i%3===0,x:Math.random(),y:null,v:rnd(.7,1.8),s:i%3===0?rnd(14,26):rnd(6,15),ph:rnd(0,6),c:["#ff4d7e","#ff8fab","#e91e63","#ffb3c8","#c77dff"][i%5]});
M.draw = t => { const g=M.g; g.clearRect(0,0,M.W,M.H);
  M.hs.forEach(h => { if(h.y===null) h.y=Math.random()*M.H; h.y+=h.v; h.ph+=.02; if(h.y>M.H+20){ h.y=-20; h.x=Math.random(); }
    g.save(); g.translate(h.x*M.W+Math.sin(h.ph)*14,h.y); g.rotate(Math.sin(h.ph)*.4); g.globalAlpha=.85; g.fillStyle=h.c;
    if(h.a){ g.font=h.s*1.6+"px 'Great Vibes', cursive"; g.textAlign="center"; g.textBaseline="middle"; g.shadowColor=h.c; g.shadowBlur=8; g.fillText("A",0,0); }
    else if(HP&&HP.complete&&HP.naturalWidth) g.drawImage(HP,-h.s,-h.s,h.s*2,h.s*2); else heart(g,h.s); g.restore(); }); };

$("pl").href = PLAYLIST_URL;
if(typeof QRCode !== "undefined") new QRCode($("qr"), {text:PLAYLIST_URL, width:256, height:256, colorDark:"#3b0a45", colorLight:"#ffffff"});
run(M);
