'use strict';
const cv=document.getElementById('c'),x=cv.getContext('2d');
const W=1280,H=800,shot=Math.min(3,Math.max(0,+(new URLSearchParams(location.search).get('shot')||0)));
const INK='#173f3a',TEAL='#0e6e63',CORAL='#d64533',MUST='#e9a13b',PINK='#f6c9b8',CREAM='#fff6e3';
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const heroes=[['Mira',7,'Shade Sail',18],['Tobin',6,'Brine Hook',14],['Sela',5,'Salt Fan',12],['Bram',8,'Pan Maul',20],['Noor',4,'Mirage Step',11],['Pia',5,'Cask Toss',13]];
const foes=[['Warden Oss',21,'Crack Pan'],['Crackling',9,'Split'],['Brine Imp',7,'Splash'],['Heat Hound',11,'Chase Shade'],['Salt Wraith',13,'Steal Purse'],['Glare Bat',8,'Blind']];
const S=[{score:3640,secured:98,routed:9,pans:2,purse:84,heat:36,turn:7,clock:'2 TURNS'},
{score:4400,secured:124,routed:11,pans:2,purse:111,heat:48,turn:9,clock:'2 TURNS'},
{score:5480,secured:151,routed:13,pans:3,purse:138,heat:61,turn:12,clock:'1 TURN'},
{score:6260,secured:178,routed:15,pans:3,purse:0,heat:0,turn:14,clock:'HELD'}];
let st={shot,purse:84,secured:84,heat:0,turn:7,sel:0,msg:'Click a harvester, then a white tile to step out (+9 salt, +12% heat). B = bank in shade.',over:false,
 units:heroes.map((h,i)=>({n:h[0],hp:h[3],gx:1+(i%3),gy:2+Math.floor(i/3)*2,side:1})),
 foes:foes.map((f,i)=>({n:f[0],hp:f[1],gx:6+(i%3),gy:1+Math.floor(i/3)*3,side:-1}))};
function F(s,w=700){x.font=`${w} ${s}px Georgia,serif`}function T(t,px,py,s=18,c=INK,w=700,a='left'){F(s,w);x.fillStyle=c;x.textAlign=a;x.fillText(t,px,py)}
function rr(px,py,w,h,r,fill,stroke){x.beginPath();x.roundRect(px,py,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=2;x.stroke()}}
function poly(p,fill,stroke){x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=2;x.stroke()}}
function grain(n,a){seed=99;x.save();x.globalAlpha=a;for(let i=0;i<n;i++){x.fillStyle=i%3?'#8a5a3b':'#ffffff';x.fillRect(rnd()*W,rnd()*H,2.4,2.4)}x.restore()}
function shadow(px,py,w){x.save();x.globalAlpha=.28;x.fillStyle='#7a4a35';x.beginPath();x.ellipse(px+w*.45,py+8,w*.62,13,-.12,0,7);x.fill();x.restore()}
function person(px,py,s,coat,hat,name,hp,flip=1){shadow(px,py,54*s);x.save();x.translate(px,py);x.scale(flip*s,s);
 poly([[-16,0],[-8,-58],[10,-58],[20,0]],coat,INK);x.fillStyle='#f2b98a';x.beginPath();x.arc(1,-72,15,0,7);x.fill();x.strokeStyle=INK;x.stroke();
 poly([[-30,-80],[32,-80],[14,-98],[-14,-98]],hat,INK);x.strokeStyle=INK;x.lineWidth=7;x.lineCap='round';
 x.beginPath();x.moveTo(8,-48);x.lineTo(38,-30);x.stroke();x.beginPath();x.moveTo(-6,-48);x.lineTo(-30,-24);x.stroke();
 x.fillStyle=INK;x.fillRect(-2,-74,4,4);x.fillRect(9,-74,4,4);x.beginPath();x.arc(4,-63,6,.2,2.8);x.stroke();x.restore();
 if(name){rr(px-46,py+8,92,30,7,CREAM,INK);T(name,px,py+29,16,INK,800,'center')}}
function golem(px,py,s){shadow(px,py,150*s);x.save();x.translate(px,py);x.scale(s,s);
 poly([[-70,0],[-58,-150],[-20,-205],[45,-205],[78,-130],[66,0]],'#e8b4a0',INK);
 poly([[-58,-150],[-130,-95],[-105,-55],[-52,-95]],'#f3d9c8',INK);poly([[70,-140],[140,-190],[158,-150],[78,-95]],'#f3d9c8',INK);
 x.fillStyle=CORAL;x.beginPath();x.arc(-18,-168,11,0,7);x.arc(28,-168,11,0,7);x.fill();
 x.strokeStyle=CORAL;x.lineWidth=6;x.beginPath();x.moveTo(-35,-120);x.lineTo(-5,-95);x.lineTo(-28,-62);x.lineTo(12,-30);x.stroke();
 x.strokeStyle='#c98d64';x.lineWidth=3;for(let i=0;i<7;i++){x.beginPath();x.moveTo(-55+i*18,-190);x.lineTo(-40+i*16,-20);x.stroke()}x.restore()}
function world(shotIdx){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#bfe8ef');g.addColorStop(.42,'#fdeeda');g.addColorStop(1,'#f6c9b8');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#fff3b0';x.beginPath();x.arc(112,205,46,0,7);x.fill();x.strokeStyle=MUST;x.lineWidth=5;x.stroke();
 poly([[0,300],[250,238],[520,292],[860,240],[860,720],[0,720]],'#f9e3d2');
 poly([[860,300],[1040,252],[1280,300],[1280,720],[860,720]],'#f3d3bd');
 // salt pan grid, perspective rows; shade sail zone teal at left
 const cols=['#ffffff','#fff1e6','#fde3d3','#fff8ee'];
 for(let r=0;r<5;r++)for(let c=0;c<8;c++){const y0=330+r*76,y1=y0+76,sk=r*10;
  poly([[28+c*102+sk,y0],[130+c*102+sk,y0],[142+c*102+sk+8,y1],[16+c*102+sk+8,y1]],c<2?'#bfe3d8':cols[(r+c)%4],'#d9a37e');
  x.strokeStyle='rgba(160,95,60,.35)';x.lineWidth=1;for(let k=1;k<4;k++){x.beginPath();x.moveTo(40+c*102+sk+k*22,y0+8);x.lineTo(34+c*102+sk+k*22,y1-8);x.stroke()}}
 T('SHADE SAIL — BANK HERE +14',44,322,17,TEAL,800);T('WHITE PAN — +9 SALT / TILE OUT',470,322,17,CORAL,800);
 T('Pan-1 Rosa',70,430,16,'#8a5a3b');T('Pan-2 Alba',300,506,16,'#8a5a3b');T('Pan-3 Cracked',492,452,16,CORAL);T('Brine Gate 7',700,330,16,TEAL);T('Mirage Vault',585,356,16,'#8a5a3b');
 // giant sail + Mira hero moment
 x.strokeStyle='#6b4630';x.lineWidth=10;x.beginPath();x.moveTo(255,660);x.lineTo(330,300);x.stroke();
 poly([[330,300],[585,352],[470,500],[300,455]],TEAL,INK);poly([[330,300],[585,352],[520,405],[360,378]],'#15917f');
 T('MIRA’S SHADE SAIL',352,398,18,CREAM,800);
 for(let i=0;i<6;i++){x.beginPath();x.arc(338+i*30,430,12,0,7);x.fillStyle=i<4?'#ffd166':'rgba(255,246,227,.35)';x.fill();x.strokeStyle=INK;x.stroke();T(i<4?'✓':'·',338+i*30,436,16,INK,800,'center')}
 T('STAMPS 4/6',512,436,16,'#ffd166',800,'center');
 poly([[488,600],[520,565],[552,600],[545,640],[495,640]],MUST,INK);T('84',520,618,22,INK,800,'center');T('PURSE',520,556,16,CORAL,800,'center');
 person(430,655,2.15,CORAL,MUST,'Mira · 18 HP',18);
 golem(762,655,1.18);rr(666,372,192,34,8,'#3b1f1a');T('WARDEN OSS · 21 HP',762,395,17,CREAM,800,'center');
 // small named units on grid
 const pos=[[150,520],[205,600],[120,650],[520,545],[545,650],[300,650]];
 heroes.slice(1).forEach((h,i)=>person(pos[i][0],pos[i][1],.72,['#0e6e63','#315c9e','#7a4a9e','#b7791f','#3f7a3a'][i],CREAM,h[0]+' '+h[3],h[3]));
 foes.slice(1).forEach((f,i)=>{const px=625+(i%3)*95,py=520+Math.floor(i/3)*118;person(px,py,.66,'#4a3430','#241a18',['Crackling 9','Brine Imp 7','Heat 11','Wraith 13','Glare Bat 8'][i],f[1],-1)});
 grain(900,.10)}
function topbar(s){rr(0,0,W,54,0,INK);T('STEP OUT OR BANK · SALT PAN TACTICS',24,36,22,CREAM,800);
 T(`SCORE ${s.score.toLocaleString()}   TURN ${s.turn}/14   ROUTED ${s.routed}/18   PANS ${s.pans}/5   PURSE ${s.purse} SALT   HEAT ${s.heat}%`,1256,36,20,'#ffd166',800,'right')}
function footer(t){rr(0,720,W,80,0,INK);T(t,24,752,19,CREAM,700);T('ONE RULE: out of shade +9 salt & +12% heat per tile · bank in shade +14 secured · collapse loses the whole purse.  Click move/attack · B bank · Space end turn · R restart',24,782,17,'#bfe3d8',600)}
function panel(px,py,w,h,title,lines,accent=CORAL){rr(px,py,w,h,14,'rgba(255,246,227,.96)',INK);rr(px,py,w,42,14,accent);x.fillStyle=accent;x.fillRect(px,py+28,w,14);
 T(title,px+16,py+29,19,CREAM,800);lines.forEach((l,i)=>T(l.replace(/^!/,''),px+16,py+72+i*27,17,l.startsWith('!')?CORAL:INK,l.startsWith('!')?800:650))}
function headline(main,sub){rr(16,62,1248,104,16,'rgba(23,63,58,.94)',MUST);T(main,640,122,56,'#ffd166',800,'center');T(sub,640,154,25,CREAM,800,'center')}
function draw(){seed=7;const s=S[st.shot];world(st.shot);topbar(s);
 if(st.shot===0){headline('STEP OUT 3: +27 SALT — 36% TO LOSE 111','BANK NOW IN SHADE: 84 + 14 = 98 SECURED · purse 84 at risk');
  panel(884,182,372,252,'THE PRICED DECISION — TURN 7',['1  BANK NOW  84 + 14 = 98 secured','2  PUSH 3 TILES  84 + 27 = 111 purse','!    heat 3 × 12% = 36% collapse','3  SHADE DASH  84 + 9 = 93 purse','     heat 12% · Mira keeps the sail','AUDIT 98×20 + 9×120 + 2×300','      = 1,960 + 1,080 + 600 = 3,640 ✓']);
  panel(884,448,372,252,'INTENTS · CLOCK 2 TURNS',['!Warden Oss: crack Pan-3 in 2 turns','  → lose 42 salt unless Mira banks','Heat Hound: chase shade, 11 dmg','Salt Wraith: steal 18 purse (62%)','Glare Bat: blind Sela, range −2','Skills: Shade Sail · Brine Hook','Salt Fan · Pan Maul · Mirage Step · Cask'],TEAL);
  footer('Mira steps out of her own sail — the purse is the price.  Threat clock: Warden Oss cracks Pan-3 in 2 turns.');}
 if(st.shot===1){headline('CHOOSE: BANK 98 · DASH 93 · PUSH 111','every tile out pays +9 salt and +12% heat — no free tiles');
  panel(884,182,372,300,'3 CHOICES, PRICED IN SALT',['1  BANK NOW — 84 + 14 = 98','     safe · purse 0 · heat 0%','2  SHADE DASH — 84 + 9 = 93','     heat 12% · Tobin covers Mira','3  PUSH 3 — 84 + 27 = 111','!    heat 36% · lose all 111 on a 1–36','AUDIT 124×20 + 11×120 + 2×300 = 4,400 ✓'],TEAL);
  panel(884,496,372,204,'MAP · 5 PANS · 15 BRINE GATES',['Pan-1 Rosa ✓  Pan-2 Alba ✓','Pan-3 Cracked — clock 2 turns','Pan-4 Mirror · Pan-5 Vault','Turn order: Mira→Tobin→Sela→Oss','Routed 11/18 · secured 124 salt'],MUST);
  footer('The map is the price list: white tiles pay, shade banks, cracks collect.  Keys 1 / 2 / 3 choose.');}
 if(st.shot===2){x.strokeStyle=CORAL;x.lineWidth=7;x.beginPath();x.moveTo(560,700);x.lineTo(650,610);x.lineTo(620,540);x.lineTo(730,470);x.stroke();
  headline('PAN-3 CRACKS IN 1 TURN — LOSE 42?','Mira pushes anyway: purse 138 · heat 61% · secured 151');
  panel(884,182,372,262,'CLIMAX · CLOCK 1 TURN',['!Warden Oss intent: CRACK PAN-3','  78% · 42 salt · Bram 20 HP in path','Mira: Pan Maul 8 + heat bonus 5 = 13','Oss 21 − 13 = 8 HP left','Purse 111 + 27 = 138 at risk','AUDIT 151×20 + 13×120 + 3×300','      = 3,020 + 1,560 + 900 = 5,480 ✓']);
  panel(884,458,372,242,'WHO IS STILL STANDING',['Mira 18 · Tobin 14 · Sela 12 HP','Bram 20 · Noor 11 · Pia 13 HP','Crackling 9 · Brine Imp 7 HP','Heat Hound 11 · Salt Wraith 13','Glare Bat 8 · Warden Oss 8 HP','Routed 13/18 · pans held 3/5'],TEAL);
  footer('One turn on the clock, 138 salt on the white — this is the whole game in one step.');}
 if(st.shot===3){x.fillStyle='rgba(23,63,58,.45)';x.fillRect(0,54,W,666);
  rr(300,150,680,500,22,CREAM,INK);T('THE PANS HOLD',640,232,62,INK,800,'center');
  T('Mira banked before the crack — nobody melted.',640,272,24,TEAL,700,'center');
  const rows=[['Salt secured','178 × 20','3,560'],['Foes routed','15 × 120','1,800'],['Pans held','3 × 300','900']];
  rows.forEach((r,i)=>{const y=340+i*62;T(r[0],360,y,26,INK,700);T(r[1],640,y,26,'#8a5a3b',700,'center');T(r[2],920,y,30,INK,800,'right')});
  x.strokeStyle=INK;x.lineWidth=3;x.beginPath();x.moveTo(360,520);x.lineTo(920,520);x.stroke();
  T('TOTAL  3,560 + 1,800 + 900 = 6,260',640,575,38,CORAL,800,'center');
  T('Grade A (≥6,000) · 14 turns · purse banked 178 · heat peak 61%',640,618,20,INK,700,'center');
  footer('Trophy ledger: every point traced to salt, routed foes, or a held pan.  R plays again.');}
 if(st.shot!==3&&st.msg&&!location.search.includes('shot')){rr(24,676,820,36,9,'rgba(23,63,58,.92)');T(st.msg,40,700,17,CREAM,650)}}
function beep(f=660){try{const a=beep.a||(beep.a=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.12)}catch(e){}}
function bank(){st.secured=st.purse+14;st.msg=`Banked: ${st.purse} + 14 = ${st.secured} secured. Purse 0, heat 0%.`;st.purse=0;st.heat=0;beep(880);draw()}
function push(n){st.purse+=9*n;st.heat+=12*n;st.msg=`Stepped out ${n}: purse ${st.purse} salt, heat ${st.heat}%. Bank (B) before you melt.`;beep(520);draw()}
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;
 if(mx>884&&st.shot===1){const i=Math.floor((my-240)/62);if(i===0)bank();else if(i===1)push(1);else if(i===2)push(3);return}
 const foe=st.foes.find(f=>Math.abs(mx-(640+f.gx*22))<55&&Math.abs(my-(430+f.gy*55))<70);
 if(foe&&foe.hp>0){foe.hp-=heroes[st.sel][1];st.msg=`${heroes[st.sel][0]} hits ${foe.n} for ${heroes[st.sel][1]} — ${Math.max(0,foe.hp)} HP left.`;beep(300);draw();return}
 if(mx<860&&my>320&&my<720){push(mx<300?0:1);if(mx<300)bank()}});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(k==='b')bank();else if(k==='1')bank();else if(k==='2')push(1);else if(k==='3')push(3);
 else if(k===' '){e.preventDefault();st.turn++;st.msg=`Turn ${st.turn}: Warden Oss cracks Pan-3 in ${Math.max(0,9-st.turn)} turns. Purse ${st.purse} still at risk.`;beep(440);draw()}
 else if(k==='r'){st.purse=84;st.heat=0;st.turn=7;st.msg='New run: purse 84, shade sail up. Step out or bank.';draw()}
 else if(k>='4'&&k<='9'){st.sel=+k-4;st.msg=`Selected ${heroes[st.sel][0]} (${heroes[st.sel][2]}, hit ${heroes[st.sel][1]}).`;draw()}});
draw();
