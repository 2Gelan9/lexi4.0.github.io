/* historia.js — historia en pixel art (13 escenas animadas) y, al terminar, el collage de 16 fotos */
const PX = $("px"), pg = PX.getContext("2d"); pg.imageSmoothingEnabled = false;
const CW = 128, CH = 80, GY = 60;
const rc = (x,y,w,h,c) => { pg.fillStyle=c; pg.fillRect(Math.round(x),Math.round(y),w,h); };
const sin = Math.sin, cos = Math.cos, PI = Math.PI, lerp = (a,b,u) => a+(b-a)*u;
function disc(cx,cy,r,c){ for(let dy=-r;dy<=r;dy++) for(let dx=-r;dx<=r;dx++) if(dx*dx+dy*dy<=r*r+r*.6) rc(cx+dx,cy+dy,1,1,c); }

/* ---------- personajes (14 x 26 px) ---------- */
/* ÉL: cabello negro con flequillo hasta los ojos, piel más clara, camisa de rayas con mangas blancas, pantalón negro, Converse Chuck 70 */
const HIM = ["...KKKKKKKK...","..KKKKKKKKKK..",".KKKKKKKKKKKK.",".KKKKKKKKKKKK.",".KKKKKKKKKKKK.","..KSEXSSXESK..","..KSSSSSSSSK..","...SSSMMSSS...","....SSSSSS....",".....SSSS.....",
 "..WWRRRRRRWW..","..WWCCCCCCWW..","..WWRRRRRRWW..","..WWCCCCCCWW..",".SS.RRRRRR.SS.","....JJUUJJ....","....PPPPPP....","...PPPNNPPP...","...PPPNNPPP...","...PPP..PPP...",
 "...PqP..PqP...","...PPP..PPP...","...TLT..TLT...","...TLT..TLT...","..TTTT..TTTT..","..FFFF..FFFF.."];
const PAL_H = {K:"#17171c",S:"#d39a6c",D:"#b97f54",E:"#ffffff",X:"#17171c",M:"#7a3a2a",Q:"#8fc9ff",R:"#c43b3b",C:"#f2e8d5",W:"#ffffff",P:"#23232b",q:"#35353f",N:"#101015",J:"#3c3c48",U:"#e0c060",T:"#1b1b20",L:"#ffffff",F:"#f0e6d0"};
/* ELLA: piel blanca, cabello castaño en media melena, misma cara expresiva que él (ojos marrones, cejas, mejillas y sonrisa), blusa blanca, pantalón atigrado, zapatillas blancas */
const HER = ["...IIIIIIII...","..IHHHHHHHHI..",".IHHHHHHHHHHI.",".IHHHWWWWHHHI.",".IHWbbWWbbWHI.",".IHWEXWWXEWHI.",".IHWCWWWWCWHI.",".IHWWMWWMWWHI.",".IHHWWMMWWHHI.",".IHHWWWWWWHHI.",
 ".IHH.wwww.HHI.",".IHLLLLLLLLHI.",".lLLLLLLLLLLl.",".lLLLLLLLLLLl.",".WL.LLLLLL.LW.","....OZOOZO....","....ZOOZOO....","...OZOOZOOZ...","...ZOOZOOZO...","...OZO..OZO...",
 "...OOZ..ZOO...","...ZOO..OOZ...","...OZO..OZO...","..FFFF..FFFF..","..FFFF..FFFF..","..YYYY..YYYY.."];
const PAL_E = {b:"#9a6a45",I:"#4a2e1a",H:"#7a5232",W:"#fff3ec",w:"#f0d6c8",E:"#ffffff",X:"#4e2a12",C:"#ffcdd0",M:"#c0504d",L:"#ffffff",l:"#dfe3f0",O:"#e8892e",Z:"#3b2312",F:"#ffffff",Y:"#cfd3da",Q:"#8fc9ff"};
const memo = {};
function himRows(m,bl){ const k="h"+m+bl; if(memo[k]) return memo[k]; const r=HIM.slice();
  if(bl) r[5]="..KSDDSSDDSK..";
  if(m==="h"){ r[7]="...SMSSSSMS..."; r[8]="....SMMMMS...."; } else if(m==="s"){ r[6]="..KSQSSSSSSK.."; r[7]="...SSSSSSSS..."; r[8]="....SSMMSS...."; }
  return memo[k]=r; }
function herRows(m,bl){ const k="e"+m+bl; if(memo[k]) return memo[k]; const r=HER.slice();
  if(bl) r[5]=".IHWwwWWwwWHI.";
  if(m==="n"){ r[7]=".IHWWWMMWWWHI."; r[8]=".IHHWWWWWWHHI."; } else if(m==="s"){ r[6]=".IHWQWWWWCWHI."; r[7]=".IHWWWWWWWWHI."; r[8]=".IHHWWMMWWHHI."; }
  return memo[k]=r; }
function spr(rows,pal,x,y,flip,n){ x=Math.round(x); y=Math.round(y); const m=n||rows.length;
  for(let j=0;j<m;j++){ const r=rows[j]; for(let i=0;i<14;i++){ const c=pal[r[flip?13-i:i]]; if(c){ pg.fillStyle=c; pg.fillRect(x+i,y+j,1,1); } } } }
function bobY(t,x,walk){ return walk ? -Math.abs(sin(t*10))*1.6 : sin(t*2+x)*.5; }
function him(x,m,t,o){ o=o||{}; rc(x+1,GY,12,1,"rgba(0,0,0,.28)"); spr(himRows(m,(t%4)<.15),PAL_H,x,GY-26+Math.round(bobY(t,x,o.walk))+(o.dy||0),o.flip); }
function her(x,m,t,o){ o=o||{}; rc(x+1,GY,12,1,"rgba(0,0,0,.28)"); spr(herRows(m,((t+1.7)%4.3)<.15),PAL_E,x,GY-26+Math.round(bobY(t,x+3,o.walk))+(o.dy||0),o.flip); }

/* ---------- fondos y adornos ---------- */
const SK = {g:["#2b2e3b","#3d4152","#555a6e"],p:["#5a6080","#8b88a6","#c3a9b8"],d:["#4aa8f0","#7ec8ff","#c8ecff"],s:["#ff8fbf","#ffb48f","#ffe3a8"],n:["#0b0824","#17113d","#2a1f5e"],a:["#6fa8d8","#b9d4ee","#f4d9b8"]};
const GR = {g:["#34374a","#454a63"],p:["#46564f","#5d7a62"],d:["#3f9a45","#62c85f"],s:["#4c8a45","#7aba5a"],n:["#1b2733","#2d4452"],r:["#555a66","#6b7080"]};
function sky(k){ const c=SK[k]; rc(0,0,CW,20,c[0]); rc(0,20,CW,20,c[1]); rc(0,40,CW,GY-40,c[2]); for(let x=0;x<CW;x+=2){ rc(x,19,1,1,c[1]); rc(x+1,20,1,1,c[0]); rc(x,39,1,1,c[2]); rc(x+1,40,1,1,c[1]); } }
function gnd(k){ const c=GR[k]; rc(0,GY,CW,CH-GY,c[0]); rc(0,GY,CW,2,c[1]); }
function cloud(x,y,c){ rc(x,y+2,16,4,c); rc(x+3,y,9,3,c); rc(x+10,y+1,6,4,c); }
function drift(t,list,c,sp){ list.forEach((p,i) => cloud(((p[0]+t*sp*(1+i*.3))%(CW+36))-22,p[1],c)); }
function dcloud(x,y,c){ rc(x,y+3,28,5,c); rc(x+4,y,20,5,c); rc(x+9,y-2,10,3,c); }
const ST = []; (function(){ let s=7; for(let i=0;i<34;i++){ s=(s*9301+49297)%233280; const x=s/233280*CW; s=(s*9301+49297)%233280; ST.push([Math.round(x),Math.round(s/233280*50)]); } })();
function stars(t){ ST.forEach((p,i) => { const a=sin(t*2+i*1.7); rc(p[0],p[1],1,1,a>.2?"#fff":"#7f7bb0"); if(i%7===0&&a>.6){ rc(p[0]-1,p[1],3,1,"#fff"); rc(p[0],p[1]-1,1,3,"#fff"); } }); }
function rain(t,sp){ for(let i=0;i<46;i++){ const x=(i*47)%CW, y=((t*sp+i*23)%64)-2; rc(x,y,1,3,"#8fb2e8"); if(y>56) rc(x-1,GY,3,1,"#6d8cc4"); } }
function birds(t){ for(let i=0;i<3;i++){ const x=((t*9+i*44)%160)-14, y=10+i*7+sin(t*2+i)*2, f=sin(t*9+i)>0; rc(x,y+(f?0:1),2,1,"#2a2a3a"); rc(x+2,y+(f?1:0),1,1,"#2a2a3a"); rc(x+3,y+(f?0:1),2,1,"#2a2a3a"); } }
function grass(t){ for(let x=2;x<CW;x+=5){ const s=Math.round(sin(t*2+x)); rc(x+s,GY-3,1,3,"#2f8f3f"); rc(x+1+s,GY-2,1,2,"#58c060"); } }
const FLX = [6,17,29,41,52,76,88,100,111,122], FLC = ["#ff5a7a","#ffd24a","#c77dff","#ff9ec9","#ffffff"];
function flowers(t,g){ FLX.forEach((x,i) => { const p=Math.min(1,Math.max(0,g*1.6-i*.08)), h=Math.round((6+i%3*3)*p); if(h<1) return; const s=Math.round(sin(t*2+i)*.6);
  rc(x+s,GY-h,1,h,"#2f8f3f"); if(p>.6){ rc(x-1+s,GY-h-1,3,3,FLC[i%5]); rc(x+s,GY-h,1,1,"#ffe066"); } }); }
function sun(x,y,t){ disc(x,y,4,"#ffe066"); for(let k=0;k<8;k++){ const a=k*PI/4+t*.5; rc(x+cos(a)*8,y+sin(a)*8,1,1,"#ffe066"); rc(x+cos(a)*10.5,y+sin(a)*10.5,1,1,"#fff3a8"); } }
function rainbow(cx,t){ ["#ff5a5a","#ffb04a","#ffe45a","#6fdc6f","#5ab4ff","#9a6fff"].forEach((col,i) => { const R=46-i*2; for(let dx=-R;dx<=R;dx++){ const dy=Math.round(Math.sqrt(R*R-dx*dx)); rc(cx+dx,GY-dy,1,2,col); } }); }
const HR = [".XX.XX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."];
function hrt(x,y,c,s){ pg.fillStyle=c; s=s||1; HR.forEach((r,j) => { for(let i=0;i<7;i++) if(r[i]==="X") pg.fillRect(Math.round(x)+i*s,Math.round(y)+j*s,s,s); }); }
function floatHearts(x,t,n){ for(let k=0;k<n;k++) hrt(x+k*7+sin(t*2+k)*2, 34-((t*9+k*8)%28), k%2?"#ff6fb1":"#ff4d7e",1); }
function tree(x,leaf){ rc(x,38,3,22,"#5a3a22"); if(leaf){ rc(x-7,28,17,8,leaf); rc(x-5,24,13,6,leaf); rc(x-9,34,21,4,leaf); } else { rc(x-4,36,4,1,"#4a3a2a"); rc(x+3,32,5,1,"#4a3a2a"); rc(x-6,30,3,1,"#4a3a2a"); rc(x+6,28,3,1,"#4a3a2a"); } }
function bfly(x,y,t,c){ const w=sin(t*14+x)>0?3:1; rc(x-w,y,w,2,c); rc(x+1,y,w,2,c); rc(x,y,1,3,"#3a1050"); }
function petals(t,n){ for(let k=0;k<n;k++){ const x=((k*37+sin(t+k)*6)%CW+CW)%CW, y=((t*9+k*13)%62); rc(x,y,2,1,k%2?"#ffb3c8":"#ff8fab"); } }
function sparks(t,cx,cy,n,r){ for(let k=0;k<n;k++){ const a=k*2.4+t*.6, rr=r*(.5+.5*sin(t*2+k)), x=cx+cos(a)*rr, y=cy+sin(a)*rr*.8; if(sin(t*5+k*2)>0){ rc(x,y,1,1,"#fff"); rc(x-1,y,3,1,"rgba(255,255,255,.6)"); rc(x,y-1,1,3,"rgba(255,255,255,.6)"); } } }
function plane(x,y,c){ rc(x,y,14,3,c||"#f4f4f8"); rc(x+14,y+1,2,1,c||"#f4f4f8"); rc(x+4,y-3,4,3,"#c8c8d4"); rc(x+4,y+3,4,3,"#c8c8d4"); rc(x,y-3,3,3,"#e04a4a"); for(let i=0;i<4;i++) rc(x+8+i*1.5,y+1,1,1,"#4aa8f0"); }
function envelope(x,y){ rc(x,y,8,6,"#fff"); rc(x,y,8,1,"#cfd0e0"); rc(x+1,y+1,1,1,"#cfd0e0"); rc(x+6,y+1,1,1,"#cfd0e0"); rc(x+2,y+2,1,1,"#cfd0e0"); rc(x+5,y+2,1,1,"#cfd0e0"); rc(x+3,y+3,2,2,"#e5436a"); }
function phone(x,y,on){ rc(x,y,3,5,"#222"); rc(x+1,y+1,1,3,on?"#7fd0ff":"#35566e"); }
function wheel(cx,cy,t){ for(let dy=-5;dy<=5;dy++) for(let dx=-5;dx<=5;dx++){ const d=dx*dx+dy*dy; if(d<=26&&d>=14) rc(cx+dx,cy+dy,1,1,"#16161b"); else if(d<14&&d>=4) rc(cx+dx,cy+dy,1,1,"#8a8a98"); }
  const a=t*12; rc(cx+Math.round(cos(a)*3),cy+Math.round(sin(a)*3),1,1,"#fff"); rc(cx-Math.round(cos(a)*3),cy-Math.round(sin(a)*3),1,1,"#fff"); rc(cx,cy,1,1,"#ddd"); }

/* ---------- las 13 escenas ---------- */
function sc0(t){ sky("g"); drift(t,[[10,8],[70,14]],"#3a3e50",4); gnd("g"); tree(14,null); rain(t,55);
  [[30,65],[92,67]].forEach((p,i) => { rc(p[0],p[1],12,2,"#4a5578"); const r=(t*1.5+i*.5)%1; rc(p[0]+6-Math.round(r*5),p[1],Math.round(r*10)+1,1,"#8fb2e8"); });
  const hx=56; dcloud(hx-8,17,"#262936"); for(let k=0;k<6;k++) rc(hx-3+k*4,26+((t*45+k*9)%14),1,3,"#8fb2e8"); him(hx,"s",t); }
function sc1(t){ sky("g"); gnd("g"); for(let i=0;i<9;i++){ const x=(i*29)%CW, y=((t*18+i*17)%64); rc(x,y,4,5,"#8a8fa6"); rc(x+1,y+1,2,1,"#5a5f78"); }
  if(sin(t*1.3)>.96) rc(0,0,CW,CH,"rgba(255,255,255,.28)"); const hx=38; him(hx,"s",t); phone(hx+12,GY-26+15,sin(t*6)>0);
  if(t>2.5){ rc(64,18,26,11,"#e8e8ff"); rc(62,28,3,3,"#e8e8ff"); rc(60,31,2,2,"#e8e8ff"); for(let k=0;k<3;k++) rc(70+k*6,23+(Math.floor(t*3)%3===k?-1:0),3,3,"#6a6a9a"); }
  if(t>5){ const u=Math.min(1,(t-5)*.8); rc(100,14,12,10,"#fff"); rc(99,24,3,3,"#fff"); rc(104,16,2,5,"#e5436a"); rc(104,22,2,2,"#e5436a"); } }
function sc2(t){ sky("p"); drift(t,[[8,8],[80,14]],"#d9c6d4",5); gnd("p"); const u=(t%4)/4; const ar=u>.8;
  him(20,"n",t); phone(32,GY-26+15,true); her(94,ar?"h":"n",t); phone(91,GY-26+15,true);
  for(let k=3;k>=1;k--){ const u2=u-k*.05; if(u2>0) hrt(lerp(36,90,u2),30-sin(PI*u2)*16+4,"#ff8fab",1); }
  envelope(lerp(36,90,Math.min(1,u*1.05)),30-sin(PI*Math.min(1,u*1.05))*16); if(ar) floatHearts(96,t,2); }
function sc3(t){ sky("d"); drift(t,[[6,6],[60,12],[100,5]],"#ffffff",6); sun(112,12,t); birds(t); gnd("d"); flowers(t,Math.min(1,t/4)); grass(t);
  him(46,"h",t); her(68,"h",t); floatHearts(52,t,3); bfly(20+sin(t)*10,26+cos(t*1.3)*4,t,"#ff9ec9"); bfly(100+cos(t*.8)*8,30+sin(t)*4,t,"#8ecbff"); sparks(t,64,34,6,22); }
function sc4(t){ sky("d"); rainbow(64,t); drift(t,[[4,6],[96,8]],"#ffffff",5); sun(112,12,t); gnd("d"); flowers(t,1); grass(t); birds(t);
  const hx=38; him(hx,"h",t); const bx=hx+13, by=GY-26+12+Math.round(sin(t*3)); rc(bx+1,by+4,1,6,"#2f8f3f"); rc(bx-1,by,3,3,"#ff5a7a"); rc(bx+2,by+1,3,3,"#ffd24a"); rc(bx-3,by+1,3,3,"#c77dff");
  her(74,"h",t); sparks(t,74,36,8,14); floatHearts(60,t,3); }
function sc5(t){ sky("s"); disc(64,58,15,"#ffd27a"); disc(64,58,11,"#fff0b8"); gnd("s"); grass(t); flowers(t,1); birds(t); petals(t,10);
  const s=3+(sin(t*3)>.7?1:0); hrt(64-(7*s)/2,12,"#ff4d7e",s); sparks(t,64,22,8,22);
  him(50,"h",t); her(66,"h",t); floatHearts(40,t,4); }
function sc6(t){ sky("d"); drift(t,[[4,6],[70,10],[110,4]],"#ffffff",8); sun(110,12,t);
  for(let k=0;k<4;k++){ const x=k*56-((t*22)%56)-10, col=["#d2605a","#e0a050","#5aa0d2","#a070c8"][(k+Math.floor(t*22/56))%4]; rc(x,30,34,30,col); rc(x-1,28,36,3,"#3a2a30");
    for(let a=0;a<34;a+=6){ rc(x+a,37,3,4,"#fff"); rc(x+a+3,37,3,4,"#d23a4a"); } rc(x+8,31,18,4,"#ffe066"); rc(x+15,32,4,2,"#fff"); rc(x+13,32,1,2,"#fff"); rc(x+20,32,1,2,"#fff"); rc(x+4,44,8,8,"#ffe9a8"); rc(x+22,44,8,8,"#ffe9a8"); rc(x+14,46,6,14,"#4a2c20"); }
  for(let k=0;k<4;k++){ const x=k*44-((t*40)%44)-6; rc(x+1,44,3,16,"#5a3a22"); rc(x-3,38,11,7,"#2f8f3f"); rc(x-1,34,7,5,"#3fae4f"); }
  rc(0,60,CW,20,"#3b3b47"); rc(0,60,CW,3,"#9a9aa8"); for(let k=0;k<7;k++) rc(k*24-((t*70)%24),73,12,1,"#f2e8b0");
  const by=Math.round(sin(t*14)*.6);
  for(let k=0;k<4;k++){ const a=(t*2+k*.25)%1; rc(44-a*16,69-a*5,3,3,"rgba(225,225,225,"+((1-a)*.6).toFixed(2)+")"); }
  wheel(48,69+by,t); wheel(80,69+by,t);
  spr(herRows("h",0),PAL_E,66,38+by,false,17); spr(himRows("h",0),PAL_H,54,38+by,false,17);
  rc(50,64+by,30,3,"#2e9e4f"); rc(62,57+by,19,8,"#2e9e4f"); rc(60,54+by,22,3,"#1a1a1f"); rc(45,55+by,6,11,"#2e9e4f"); rc(43,52+by,8,2,"#555"); rc(41,56+by,3,3,"#ffe066"); rc(42,62+by,13,2,"#2e9e4f"); rc(74,62+by,13,2,"#2e9e4f"); rc(70,60+by,6,2,"#1f7a3c");
  for(let k=0;k<2;k++) hrt(56+k*8+sin(t*2+k)*3,24-((t*10+k*9)%16),"#ff6fb1",1); }
function heartHalf(x,y,s,c,left,off,dy){ pg.fillStyle=c; HR.forEach((r,j) => { for(let i=0;i<7;i++){ const inL=i<=3, inR=i>=4; if(r[i]==="X"&&(left?inL:inR)) pg.fillRect(Math.round(x+i*s+off),Math.round(y+j*s+dy),s,s); } }); }
function sc7(t){ sky("g"); gnd("g"); drift(t,[[10,8],[80,12]],"#3a3e50",4); if(t>2) rain(t,45);
  const p=Math.min(1,Math.max(0,(t-1)/3)), c=p<.1?"#ff4d7e":"#9a8aa8"; heartHalf(43,14,4,c,true,-p*10,p*8); heartHalf(43,14,4,c,false,p*10,p*8);
  if(p<.1){ for(let k=0;k<6;k++) rc(63+(k%2?1:-1),14+k*4,1,3,"#17171c"); }
  him(30,"s",t); her(84,"s",t,{flip:true}); }
function sc8(t){ pg.save(); pg.beginPath(); pg.rect(0,0,64,CH); pg.clip(); sky("g"); drift(t,[[6,8],[40,14]],"#3a3e50",4); gnd("g"); tree(10,null); rain(t,55); dcloud(14,16,"#262936"); him(26,"s",t); pg.restore();
  pg.save(); pg.beginPath(); pg.rect(64,0,64,CH); pg.clip(); sky("d"); drift(t,[[70,6],[104,12]],"#ffffff",6); sun(114,12,t); gnd("d"); flowers(t,1); grass(t); birds(t);
  her(78+sin(t*.7)*10,"h",t,{walk:true}); bfly(100+sin(t)*8,32,t,"#ff9ec9"); sparks(t,96,36,6,16); pg.restore();
  rc(63,0,2,CH,sin(t*4)>0?"#ffffff":"#c8b6ff"); for(let y=0;y<CH;y+=4) rc(62,y,1,2,"rgba(255,255,255,.4)"); }
function bubble(x,y,t,k){ rc(x,y,18,12,"#e8e8ff"); rc(x+2,y-1,14,1,"#e8e8ff"); rc(x+2,y+12,14,1,"#e8e8ff"); rc(x+6,y+13,3,2,"#e8e8ff"); rc(x+8,y+16,2,2,"#e8e8ff"); hrt(x+5,y+3,"#ff4d7e",(sin(t*4+k)>0)?1:1); if(sin(t*4+k)>.3) rc(x+5,y+3,7,1,"#ff7a9a"); }
function sc9(t){ sky("n"); stars(t); disc(110,12,5,"#fff6d0"); gnd("n"); drift(t,[[10,20]],"rgba(60,50,110,.9)",3);
  him(22,"s",t); her(92,"s",t,{flip:true}); bubble(14,6+Math.round(sin(t*2)),t,0); bubble(96,6+Math.round(sin(t*2+1)),t,1);
  for(let k=0;k<5;k++){ const u=((t*.35+k/5)%1); hrt(lerp(36,60,u),46-sin(u*PI)*8,"#ff8fab",1); hrt(lerp(90,66,u),46-sin(u*PI)*8,"#ff8fab",1); } }
function sc10(t){ sky("s"); const sy=Math.max(26,58-t*5); disc(100,sy,10,"#ffd27a"); disc(100,sy,7,"#fff0b8"); gnd("s"); grass(t); flowers(t,1); birds(t); petals(t,12);
  const r=Math.min(1,t/2.6), e=1-Math.pow(1-r,2);
  if(t<2.6){ him(lerp(8,54,e),"h",t,{walk:true}); her(lerp(106,64,e),"h",t,{walk:true,flip:true}); }
  else{ him(54,"h",t); her(64,"h",t); const q=t-2.6; for(let i=0;i<18;i++){ const a=i/18*PI*2, rr=((q*16+i*3)%38); hrt(60+cos(a)*rr-3,36+sin(a)*rr*.8-3,i%2?"#ff4d7e":"#ff9ec9",1); } sparks(t,60,34,12,28); hrt(57,14+Math.round(sin(t*3)),"#ff4d7e",2); } }
function sc11(t){ sky("a"); drift(t,[[6,10],[70,6],[104,14]],"#ffffff",7); gnd("r"); for(let k=0;k<8;k++) rc(k*20-((t*10)%20),72,10,1,"#f2e8b0");
  const px=((t*16)%180)-30; plane(px,30-px*.12,"#f4f4f8"); rc(px-6,32-px*.12,6,1,"rgba(255,255,255,.6)");
  const hx=36; him(hx,"n",t); rc(hx-5,GY-26+17,7,6,"#8a5a2b"); rc(hx-5,GY-26+19,7,1,"#5a3a1b"); rc(hx-3,GY-26+15,3,1,"#444");
  her(92,"s",t,{flip:true}); const w=Math.floor(t*4)%2; rc(92+(w?-3:-2),GY-26+8,2,2,"#ffe0cc"); rc(92-1,GY-26+10,1,3,"#ffffff");
  rc(66,38,3,22,"#777"); rc(58,32,19,6,"#2e7d5a"); rc(60,34,15,2,"#e8ffe8"); }
function sc12(t){ sky("n"); stars(t); disc(104,14,6,"#fff6d0"); rc(102,12,2,2,"#e8dcb0"); rc(106,16,1,1,"#e8dcb0"); gnd("n"); drift(t,[[20,26],[90,30]],"rgba(60,50,110,.8)",3);
  const sh=(t*.8)%6; if(sh<1){ rc(60-sh*40,6+sh*30,4,1,"#fff"); rc(64-sh*40,5+sh*30,1,1,"#fff"); }
  const px=40+((t*5)%50), py=14; plane(px,py,"#cfd3e6"); rc(px+9,py+1,1,1,"#ffe066");
  for(let k=1;k<=6;k++) hrt(px-k*7,py+1+sin(t*3+k)*1.5,"rgba(255,143,171,"+(1-k/7).toFixed(2)+")",1);
  const u=(t*.45)%1; hrt(lerp(px+4,22,u),lerp(py+4,40,u)-sin(u*PI)*8,"#ff4d7e",1);
  her(8,"s",t); floatHearts(10,t,2); }
const SCENES = [sc0,sc1,sc2,sc3,sc4,sc5,sc6,sc7,sc8,sc9,sc10,sc11,sc12];
function scene(i,t){ pg.clearRect(0,0,CW,CH); SCENES[i](t); }

/* ---------- el cuento ---------- */
const STORY = ["Había una vez un chico que veía el mundo gris y triste…",
  "Todo le iba mal, no sabía cómo vivir… hasta que un día, un mensaje de texto lo cambió todo.",
  "Gracias a una ayuda de él hacia ella —un simple mensaje— se conocieron.",
  "Él la ayudó… y poco a poco, se enamoraron.",
  "Hizo hasta lo imposible por enamorarla, porque en ella descubrió que el mundo era realmente hermoso: ella estaba en él.",
  "Así fue como doña Grullona se enamoró de don Meloso.",
  "Y tuvieron muchas aventuras en su moto, recorriendo muchos lugares y restaurantes…",
  "Hasta que un día se separaron, por temas de sentimientos…",
  "Él volvió a ser triste, y ella empezó a ver otro mundo fuera de él…",
  "Hasta que ambos se dieron cuenta de lo mucho que se querían y se necesitaban.",
  "Y volvieron, para estar definitivamente juntos.",
  "Pero un nuevo reto se avecinaba: la distancia. Él viajaría muy lejos… ✈️",
  "…pero jamás dejaría de amarla, por más lejos que esté. Continuará… 💜"];
const LAST = STORY.length-1;
let lastN = -1, ci = 0, st0 = performance.now(), auto = true, timer = null, revealed = false, collageBuilt = false;
STORY.forEach((s,k) => { const d=document.createElement("i"); d.onclick=() => { auto=false; go(k); }; $("dots").appendChild(d); });
const dur = i => Math.min(13000,Math.max(7500,STORY[i].length*60+3500));
function sched(){ clearTimeout(timer); if(auto&&ci<LAST) timer=setTimeout(() => go(ci+1), dur(ci)); }
function go(k){ lastN=-1; ci=Math.max(0,Math.min(LAST,k)); st0=performance.now(); PX.classList.remove("swap"); void PX.offsetWidth; PX.classList.add("swap");
  [...$("dots").children].forEach((d,j) => d.classList.toggle("on",j===ci)); sched();
  if(ci===LAST&&!revealed) setTimeout(() => { if(ci===LAST) reveal(); }, 5500); }
$("pv").onclick = () => { auto=false; go(ci-1); };
$("nx").onclick = () => { auto=false; if(ci>=LAST){ reveal(); $("colw").scrollIntoView({behavior:"smooth",block:"start"}); } else go(ci+1); };
let sx = null; $("stage").addEventListener("pointerdown", e => { sx=e.clientX; });
addEventListener("pointerup", e => { if(sx!==null&&Math.abs(e.clientX-sx)>40){ auto=false; go(ci+(e.clientX<sx?1:-1)); } sx=null; });

/* ---------- collage de 16 fotos (aparece al terminar la historia) ---------- */
function reveal(){ if(revealed) return; revealed=true; $("colw").classList.add("on"); $("hint").style.display="block"; buildCollage(); }
function buildCollage(){ if(collageBuilt) return; collageBuilt=true;
  COLLAGE.forEach((c,i) => { const d=document.createElement("div"), src=c.i; d.className="pol"; d.style.setProperty("--r",(Math.random()*8-4).toFixed(1)+"deg");
    const dl=(.5+i*.18); d.style.animationDelay=dl+"s,"+(dl+.8)+"s"; d.innerHTML="<img alt=''><div></div>"; d.firstChild.src=src; d.lastChild.textContent=c.c;
    d.onclick=() => { $("mi").style.display=""; $("mi").src=d.firstChild.src; $("mt").textContent=c.t; $("md").textContent=""; $("mp").textContent=c.c; $("modal").classList.add("on"); }; $("cg").appendChild(d); });
  $("fin").textContent=COLLAGE_FIN; $("fin").style.animationDelay=(.5+COLLAGE.length*.18+.8)+"s,"+(.5+COLLAGE.length*.18+1.8)+"s"; }

/* ---------- adornos flotantes y animación ---------- */
(function(){ const E=["💜","✨","🌸","🦋","💗","⭐"]; for(let i=0;i<16;i++){ const s=document.createElement("span"); s.textContent=E[i%E.length]; s.style.left=(Math.random()*96)+"%"; s.style.fontSize=(12+Math.random()*16)+"px";
  s.style.animationDuration=(9+Math.random()*10)+"s"; s.style.animationDelay=(-Math.random()*14)+"s"; $("orn").appendChild(s); } })();

(function frame(){ const t=(performance.now()-st0)/1000; scene(ci,t);
  const s=STORY[ci], n=Math.min(s.length,Math.floor(t*42)); if(n!==lastN||lastN<0){ lastN=n; $("cap").textContent=s.slice(0,n); $("cap").classList.toggle("typing",n<s.length); }
  requestAnimationFrame(frame); })();
if(VIDEO_HISTORIA){ const v=$("vid"); v.src=asset(VIDEO_HISTORIA); v.style.display="block"; }
go(0);
