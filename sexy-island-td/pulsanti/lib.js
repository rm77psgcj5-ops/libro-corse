// eseguito nel browser: definisce window.ICX
(()=>{
const f=n=>+n.toFixed(2);
const rr=(x,y,w,h,r)=>`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w-2*r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h-2*r)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const ci=(cx,cy,r)=>`M${cx-r} ${cy}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`;
const star=(cx,cy,R,r,n=5,a0=-90)=>{let s='';for(let i=0;i<n*2;i++){const a=(a0+i*180/n)*Math.PI/180,q=i%2?r:R;s+=(i?'L':'M')+f(cx+q*Math.cos(a))+' '+f(cy+q*Math.sin(a))}return s+'z'};
const S=(c,d,o)=>Object.assign({c,d},o||{});
const PAL={Y:'#ffd23b',O:'#ff8a3b',R:'#e0245e',M:'#a8123f',P:'#ff7fa3',B:'#4a63d8',D:'#27358f',C:'#5ad1ff',G:'#3fd16b',W:'#ffffff',E:'#f6e6b8',K:'#24093a',S:'#c3cbe0',T:'#6b7391',L:'#a8612f',N:'#3b2a55',V:'#9a5be0',U:'#6a33b0'};
const IC={};
// ---------- POTENZIA: chiave inglese + fulmine + freccia su
IC.potenzia={w:100,h:100,s:[
 S('Y','M60 5L29 52H47L37 95L75 42H56L69 5z'),
 S('S','M44 30h12v50a6 6 0 0 1-12 0z',{t:[-47,50,50]}),
 S('S','M42.5 9.5A15 15 0 1 0 57.5 9.5V21h-15z',{t:[-47,50,50]}),
 S('G',ci(80,79,15.5)),S('W','M80 67L91 80h-6.5v9h-9v-9H69z')]};
// ---------- MAZZO: ventaglio di carte
{const card=(c,a,extra=[])=>[S(c,rr(48,12,34,52,5),{t:[a,65,96]}),S('W',ci(55.5,20,3),{t:[a,65,96]}),...extra.map(e=>Object.assign(e,{t:[a,65,96]}))];
IC.mazzo={w:130,h:96,s:[...card('O',-39),...card('C',-13),...card('G',13),
 ...card('E',39,[S('K',ci(64,44,10)),S('K','M69 35q3-8 9-7',{ln:1,w:2.8,k:1}),S('R',star(79.5,27,6.5,2.6,4,0))])]};}
// ---------- BANDA A: confronto all'americana in controluce
{const body=(x,y)=>S('N',`M${x-13} 90V${y+21}Q${x-13} ${y+11} ${x-5} ${y+10}H${x+5}Q${x+13} ${y+11} ${x+13} ${y+21}V90z`);
 const head=(x,y)=>S('N',ci(x,y,8.5));
IC.bandaA={w:120,h:100,s:[
 S('E',rr(6,8,108,78,5)),S('T','M6 28H114',{ln:1,w:1.6,k:1}),S('T','M6 46H114',{ln:1,w:1.6,k:1}),S('T','M6 64H114',{ln:1,w:1.6,k:1}),
 body(22,42),head(22,42),S('R','M11.5 44A10.5 10.5 0 0 1 32.5 44V47H11.5z'),S('C','M20 39.5h12.5v5H20z'),
 body(48,36),head(48,36),S('N','M36 29h24v4H36z'),S('N','M41 9h14v20H41z'),S('Y','M41 22h14v5H41z'),
 body(73,46),head(73,46),S('P','M68.5 39L66 26L71 33L73 21L75.5 33L80 27L78 39z'),
 body(98,40),head(98,40),S('O','M89 39A9.5 9.5 0 0 1 107 37Q98 35 89 39z'),S('O','M105 34Q119 32 116 52Q111 45 105 44z'),
 S('T',rr(1,86,118,10,3))]};}
// ---------- BANDA B: stemma della banda (scudo, ali, stella, piedi di porco)
{const wing='M31 34Q15 24 3 29Q6 37 13 40Q6 42 5 49Q13 53 20 51Q15 57 18 62Q27 62 32 55z';
 const mir=d=>d.replace(/([MLQ ])(-?[\d.]+) (-?[\d.]+)/g,(m,a,x,y)=>a+f(110-x)+' '+y);
IC.bandaB={w:110,h:100,s:[
 S('S',rr(52,2,6,96,3),{t:[36,55,52]}),S('S',rr(52,2,6,96,3),{t:[-36,55,52]}),
 S('E',wing),S('E','M'+mir(wing.slice(1))),
 S('B','M55 16L81 25V52Q81 76 55 90Q29 76 29 52V25z'),
 S('R','M55 16L81 25V36H29V25z'),
 S('Y',star(55,58,17,7.2))]};}
// ---------- SKIN A: giubbotto di pelle sulla gruccia
IC.skinA={w:100,h:104,s:[
 S('S','M50 24V15Q50 6 57 7.500Q63 9 61 16',{ln:1,w:3.2}),
 S('R','M31 30L12 45L7 86L22 89L29 58z'),S('R','M69 30L88 45L93 86L78 89L71 58z'),
 S('R','M30 29L42 22L50 31L58 22L70 29L75 96H25z'),
 S('M','M42 22L50 46L35 40L33 27.500z'),S('M','M58 22L50 46L65 40L67 27.500z'),
 S('M','M25.5 86H74.500L75 96H25z'),S('Y',rr(44,85,12,11,2)),
 S('Y','M50 46V85',{ln:1,w:2.4}),
 S('K','M32 70l10-3',{ln:1,w:2.2,k:1}),S('K','M68 70l-10-3',{ln:1,w:2.2,k:1}),
 S('Y',ci(9.5,84,0.1),{skip:1})]};
IC.skinA.s.pop();
// ---------- SKIN B: manichino da sarta con giacca
IC.skinB={w:90,h:110,s:[
 S('T','M28 106Q45 92 62 106z'),S('S',rr(42.5,76,5,24,2)),
 S('Y',ci(45,9,4)),S('E','M37 25Q36 14 45 14Q54 14 53 25Q45 30 37 25z'),
 S('V','M26 25Q45 36 64 25L70 41Q60 58 67 82H23Q30 58 20 41z'),
 S('U','M36 29.500L45 56L54 29.500Q45 33 36 29.500z'),
 S('Y',ci(45,62,2.6)),S('Y',ci(45,72,2.6)),
 S('U','M23.5 77H66.500L67 82H23z')]};
// ---------- NEGOZIO A: chiosco con tenda a righe
{const st=[];for(let k=0;k<5;k++){const a=16+15.6*k,b=a+15.6,c=6+19.6*k,d=c+19.6;st.push(S(k%2?'W':'R',`M${f(a)} 18H${f(b)}L${f(d)} 40Q${f((c+d)/2)} 52 ${f(c)} 40z`))}
IC.negozioA={w:110,h:104,s:[
 S('B','M17 40H93V98H17z'),S('N','M26 48H84V72H26z'),
 S('Y','M11 70H99V80H11z'),S('Y',ci(55,89,5.5)),
 ...st,
 S('Y',rr(32,2,46,16,5)),S('W',star(55,10,6.5,2.9))]};}
// ---------- NEGOZIO B: sacchetto con moneta
IC.negozioB={w:90,h:104,s:[
 S('Y','M31 36V24Q31 9 45 9Q59 9 59 24V36',{ln:1,w:3.6}),
 S('R','M15 34H75L81 99H9z'),S('M','M15 34H75L76 45H14z'),
 S('Y',ci(45,70,16)),S('O',ci(45,70,11)),S('W',star(45,70,8.5,3.7))]};
// ---------- COLLEZIONE A: album con figurine che spuntano
IC.collA={w:110,h:100,s:[
 S('C',rr(60,2,30,42,4),{t:[12,72,40]}),S('O',rr(70,8,30,42,4),{t:[30,80,44]}),
 S('V',rr(14,16,66,78,6),{t:[-6,47,55]}),S('U','M14 22a6 6 0 0 1 6-6h8v78h-8a6 6 0 0 1-6-6z',{t:[-6,47,55]}),
 S('Y',star(54,55,19,8),{t:[-6,47,55]})]};
// ---------- COLLEZIONE B: valigetta aperta con le gemme
IC.collB={w:120,h:100,s:[
 S('T','M14 56L23 14H97L106 56z'),S('N','M24 52L31 23H89L96 52z'),
 S('R','M22 52L29 41H41L48 52L35 68z',{gem:1}),S('G','M74 50L80 40H92L98 50L86 66z',{gem:1}),
 S('C','M43 46L51 33H69L77 46L60 68z',{gem:1}),S('W','M51 33L56 46H43z',{gem:1}),
 S('T',rr(8,54,104,40,7)),S('S','M8 66H112',{ln:1,w:1.8,k:1}),
 S('Y',rr(52,60,16,13,3))]};
// ---------- GUIDA A: libretto aperto con mirino e segnalibro
IC.guidaA={w:120,h:96,s:[
 S('R','M7 24H113V88H65Q60 93 55 88H7z'),
 S('E','M60 24Q38 11 13 18V78Q38 72 60 84z'),S('W','M60 24Q82 11 107 18V78Q82 72 60 84z'),
 S('K','M22 33Q36 28 50 34',{ln:1,w:2.4,k:1}),S('K','M22 46Q36 41 50 47',{ln:1,w:2.4,k:1}),S('K','M22 59Q36 54 50 60',{ln:1,w:2.4,k:1}),
 S('R',ci(84,49,13)),S('W',ci(84,49,7.5)),S('R',ci(84,49,2.8)),
 S('Y','M68 8h11v30l-5.5-6l-5.5 6z')]};
// ---------- GUIDA B: scheda con le statistiche (cartellina)
IC.guidaB={w:90,h:108,s:[
 S('L',rr(9,14,72,90,8)),S('W',rr(17,24,56,72,3)),
 S('S','M31 20V12Q31 8 35 8H39Q39 2 45 2Q51 2 51 8H55Q59 8 59 12V20z'),
 S('R',rr(24,42,42,9,2)),S('Y',rr(24,58,27,9,2)),S('G',rr(24,74,35,9,2))]};

// ---------- sagome: contorno esterno dilatato (canvas + tracciamento)
const SC=4,PD=18,silC={};
function mask(ic,r){const W=(ic.w+2*PD)*SC,H=(ic.h+2*PD)*SC,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.lineJoin='round';x.lineCap='round';
 for(const s of ic.s){x.save();x.scale(SC,SC);x.translate(PD,PD);if(s.t){x.translate(s.t[1],s.t[2]);x.rotate(s.t[0]*Math.PI/180);x.translate(-s.t[1],-s.t[2])}const p=new Path2D(s.d);x.lineWidth=(s.ln?(s.w||2.2)+(s.k?0:4):3)+2*r;x.stroke(p);if(!s.ln)x.fill(p);x.restore()}
 const d=x.getImageData(0,0,W,H).data,m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=d[i*4+3]>110?1:0;
 // riempi i buchi: fuori = raggiungibile dal bordo
 const out=new Uint8Array(W*H),st=[0];out[0]=1;while(st.length){const i=st.pop(),px=i%W,py=(i/W)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=px+dx,ny=py+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(!out[j]&&!m[j]){out[j]=1;st.push(j)}}}
 return {W,H,sol:(px,py)=>px>=0&&py>=0&&px<W&&py<H&&!out[py*W+px]}}
function dp(p,e){if(p.length<3)return p;let a=p[0],b=p[p.length-1],mx=0,mi=0;const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);
 for(let i=1;i<p.length-1;i++){const d=L<1e-6?Math.hypot(p[i][0]-a[0],p[i][1]-a[1]):Math.abs(dy*(p[i][0]-a[0])-dx*(p[i][1]-a[1]))/L;if(d>mx){mx=d;mi=i}}
 if(mx<=e)return [a,b];return dp(p.slice(0,mi+1),e).slice(0,-1).concat(dp(p.slice(mi),e))}
function dpClosed(p,e){let mi=0,mx=0;for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[0][0],p[i][1]-p[0][1]);if(d>mx){mx=d;mi=i}}
 const a=dp(p.slice(0,mi+1),e),b=dp(p.slice(mi).concat([p[0]]),e);return a.slice(0,-1).concat(b.slice(0,-1))}
function loops(ic,r){const k=ic.id+'|'+r;if(silC[k])return silC[k];const {W,H,sol}=mask(ic,r),E=new Map();
 const add=(x1,y1,x2,y2)=>{const key=x1+','+y1;(E.get(key)||E.set(key,[]).get(key)).push([x2,y2])};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(sol(x,y)){if(!sol(x,y-1))add(x,y,x+1,y);if(!sol(x+1,y))add(x+1,y,x+1,y+1);if(!sol(x,y+1))add(x+1,y+1,x,y+1);if(!sol(x-1,y))add(x,y+1,x,y)}
 const res=[];for(const [key,arr] of E){while(arr.length){let [sx,sy]=key.split(',').map(Number),cur=arr.pop(),pts=[[sx,sy]];while(!(cur[0]===sx&&cur[1]===sy)){pts.push(cur);const n=E.get(cur[0]+','+cur[1]);if(!n||!n.length)break;cur=n.pop()}
  if(pts.length>30)res.push(pts.map(p=>[p[0]/SC-PD,p[1]/SC-PD]))}}
 return silC[k]=res}
function sil(ic,r,o){o=o||{};const e=o.eps||0.5;return loops(ic,r).map(l=>{const p=dpClosed(l,e),n=p.length;if(o.sharp)return 'M'+p.map(q=>f(q[0])+' '+f(q[1])).join('L')+'z';
 let d='';for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];d+=i?`Q${f(a[0])} ${f(a[1])} ${f(m[0])} ${f(m[1])}`:`M${f(m[0])} ${f(m[1])}`}
 const a=p[0],m=[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2];return d+`Q${f(a[0])} ${f(a[1])} ${f(m[0])} ${f(m[1])}z`}).join('')}
// ---------- poligonizzazione delle forme (stile fumetto a spigoli)
let tmp;function flat(d,eps){if(!tmp){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.style.cssText='position:absolute;width:0;height:0';document.body.appendChild(s);tmp=document.createElementNS('http://www.w3.org/2000/svg','path');s.appendChild(tmp)}
 const out=[];let bb=[1e9,1e9,-1e9,-1e9];for(const sub of d.split(/(?=M)/)){if(!sub.trim())continue;tmp.setAttribute('d',sub);const L=tmp.getTotalLength(),cl=/z\s*$/i.test(sub),p=[];for(let l=0;l<=L;l+=0.35){const q=tmp.getPointAtLength(l);p.push([q.x,q.y])}
  let q=cl?dpClosed(p,eps):dp(p,eps);for(const a of q){bb=[Math.min(bb[0],a[0]),Math.min(bb[1],a[1]),Math.max(bb[2],a[0]),Math.max(bb[3],a[1])]}
  out.push('M'+q.map(a=>f(a[0])+' '+f(a[1])).join('L')+(cl?'z':''))}
 return {d:out.join(''),bb}}
// ---------- colore
const h2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toH=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=h2(a);b=h2(b);return toH(a.map((v,i)=>v+(b[i]-v)*t))};
// ---------- disegno generico
function art(ic,o){let s='',defs='';const P=o.pre;ic.s.forEach((sh,i)=>{const tr=sh.t?` transform="rotate(${sh.t[0]} ${sh.t[1]} ${sh.t[2]})"`:'';let d=sh.d,bb=null;if(o.poly){const q=flat(sh.d,sh.ln?o.poly*.6:o.poly);d=q.d;bb=q.bb}
 const id=P+'_'+i;if(!o.nodefs)defs+=`<path id="${id}" d="${d}"${tr}/>`;const U=a=>`<use href="#${id}" ${a}/>`;
 if(sh.ln){const w=sh.w||2.2;if(o.line){s+=o.line(sh,U,w);return}
  if(sh.k)s+=U(`fill="none" stroke="${o.kline?o.kline(sh.c):o.ink}" stroke-width="${w}"`);
  else s+=U(`fill="none" stroke="${o.ink}" stroke-width="${f(w+o.sw*1.5)}"`)+U(`fill="none" stroke="${o.fill(sh.c,sh)}" stroke-width="${w}"`);return}
 s+=U(`fill="${o.fill(sh.c,sh)}" stroke="${o.stroke?o.stroke(sh.c,sh):o.ink}" stroke-width="${o.sw}"`);if(o.over)s+=o.over(sh,U,i,bb,id)});
 return (defs?`<defs>${defs}</defs>`:'')+`<g stroke-linejoin="${o.join||'round'}" stroke-linecap="${o.cap||'round'}"${o.join==='miter'?' stroke-miterlimit="3"':''}>${s}</g>`}
const silD=(id,d)=>`<defs><path id="${id}" d="${d}"/></defs>`,silU=(id,a)=>`<use href="#${id}" ${a}/>`;
const PADV=13;
const svg=(ic,inner)=>`<svg width="${ic.w+2*PADV}" height="${ic.h+2*PADV}" viewBox="${-PADV} ${-PADV} ${ic.w+2*PADV} ${ic.h+2*PADV}" aria-hidden="true">${inner}</svg>`;
for(const k in IC)IC[k].id=k;

// =================== I 7 STILI ===================
const ST={};
// 1. ADESIVI
ST[1]={nome:'Adesivi del colpo',set:{banda:'bandaA',skin:'skinA',negozio:'negozioA',coll:'collA',guida:'guidaA'},
 draw(ic,pre){const o=pre+'o';return svg(ic,silD(o,sil(ic,6.5))+silU(o,`transform="translate(3 5.5)" fill="#0d0420" opacity=".75"`)+silU(o,`fill="#fff" stroke="#24093a" stroke-width="1.6"`)+art(ic,{pre,fill:c=>PAL[c],ink:'#24093a',sw:3}))},
 css:`.p1 #mCards .ig{transform:rotate(-4deg)}.p1 #mDeck .ig{transform:rotate(3deg)}.p1 #mLook .ig{transform:rotate(-3deg)}.p1 #mSkin .ig{transform:rotate(4deg)}.p1 #mShop .ig{transform:rotate(-2deg)}.p1 #mColl .ig{transform:rotate(3deg)}.p1 #mArmi .ig{transform:rotate(-3deg)}`};
// 2. NEON
{const NE={Y:'#ffe14d',O:'#ffe14d',E:'#ffe14d',W:'#ffffff',L:'#ffe14d',R:'#ff3d9a',P:'#ff3d9a',M:'#ff3d9a',B:'#3fe0ff',C:'#3fe0ff',S:'#3fe0ff',T:'#b38bff',D:'#3fe0ff',V:'#b38bff',U:'#b38bff',G:'#6bff7a',K:'#ff3d9a',N:'#b38bff'},PL='#150a2c';
ST[2]={nome:'Insegne al neon',set:{banda:'bandaB',skin:'skinA',negozio:'negozioA',coll:'collB',guida:'guidaB'},defs:`<filter id="icxGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6"/></filter>`,
 draw(ic,pre){const o=pre+'o',tube=(wd,core,nodefs)=>art(ic,{pre,nodefs,fill:c=>mix(PL,NE[c],.16),ink:'#000',sw:wd,stroke:c=>NE[c],line:(sh,U)=>U(`fill="none" stroke="${NE[sh.c]}" stroke-width="${wd}"`)+(core?U(`fill="none" stroke="#fff" stroke-width=".8" opacity=".8"`):''),over:(sh,U)=>core?U(`fill="none" stroke="#fff" stroke-width=".8" opacity=".8"`):''});
  return svg(ic,silD(o,sil(ic,7))+silU(o,`transform="translate(0 4.5)" fill="#07020f"`)+silU(o,`fill="${PL}" stroke="#5a3f96" stroke-width="1.8"`)+`<g filter="url(#icxGlow)" opacity=".9">${tube(4.4,0)}</g>${tube(2.6,1,1)}`)},
 css:`.p2 .tile.icb b{color:#fff;-webkit-text-stroke:0;text-shadow:0 0 6px #ff3d9a,0 0 14px #ff3d9a,0 2px 0 #24093a}.p2 .tile.icb.xl b{text-shadow:0 0 6px #3fe0ff,0 0 14px #3fe0ff,0 2px 0 #24093a}.p2 .tile.icb small{color:#cfe9ff}`};}
// 3. TOPPE RICAMATE
ST[3]={nome:'Toppe ricamate da giubbotto',set:{banda:'bandaB',skin:'skinB',negozio:'negozioB',coll:'collA',guida:'guidaA'},
 defs:`<pattern id="icxTh" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 .6H2.4" stroke="#fff" stroke-opacity=".3" stroke-width=".7"/><path d="M0 1.8H2.4" stroke="#000" stroke-opacity=".16" stroke-width=".6"/></pattern><pattern id="icxMe" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(-52)"><rect width="2.2" height="2.2" fill="#ffc21f"/><path d="M0 .5H2.2" stroke="#b86a00" stroke-width=".8"/></pattern><pattern id="icxFe" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#1d2b6e"/><circle cx=".8" cy=".8" r=".45" fill="#2f41a0"/><circle cx="2.3" cy="2.3" r=".45" fill="#16205a"/></pattern>`,
 draw(ic,pre){const o=pre+'o';return svg(ic,silD(o,sil(ic,8.5))+silU(o,`transform="translate(0 4)" fill="#0d0420" opacity=".8"`)+silU(o,`fill="url(#icxFe)" stroke="#24093a" stroke-width="7.5" stroke-linejoin="round"`)+silU(o,`fill="none" stroke="url(#icxMe)" stroke-width="4.6" stroke-linejoin="round"`)+`<path d="${sil(ic,4.6)}" fill="none" stroke="#f6e6b8" stroke-width=".9" stroke-dasharray="2.4 1.7" stroke-linecap="round" opacity=".85"/>`+art(ic,{pre,fill:c=>mix(PAL[c],'#6b5a4a',.1),ink:'#24093a',sw:2.3,over:(sh,U)=>U(`fill="url(#icxTh)" stroke="none"`)}))},
 css:`.p3 .tile.icb b{color:#ffd23b;-webkit-text-stroke:0;text-shadow:none;background:#1d2b6e;border:2px dashed #ffc21f;outline:2.5px solid #24093a;border-radius:7px;padding:1px 7px 2px;margin-top:3px;box-shadow:0 3px 0 #24093a}.p3 .tile.icb.xl b{font-size:16px}.p3 .tile.icb small{margin-top:3px}`};
// 4. MALLOPPO D'ORO
{const GO={Y:'a',W:'a',E:'a',O:'b',S:'b',C:'b',G:'b',P:'b',R:'c',B:'c',V:'c',L:'c',T:'c',M:'d',N:'d',D:'d',U:'d',K:'d'},GEM={R:'#ff3b6b',G:'#3fd16b',C:'#7fe3ff',W:'#ffffff'};
ST[4]={nome:'Il malloppo d\'oro',set:{banda:'bandaA',skin:'skinB',negozio:'negozioB',coll:'collB',guida:'guidaB'},
 defs:[['a','#fffbd0','#ffe56a','#ffc21f'],['b','#fff09a','#ffc93b','#f0a018'],['c','#ffd66a','#f0a018','#c9780a'],['d','#d98c1a','#a85e08','#7a3f00']].map(g=>`<linearGradient id="icxG${g[0]}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${g[1]}"/><stop offset=".5" stop-color="${g[2]}"/><stop offset="1" stop-color="${g[3]}"/></linearGradient>`).join('')+`<linearGradient id="icxGs" x1="0" y1="0" x2="1" y2="1"><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
 draw(ic,pre){const o=pre+'o';const sp=(x,y,r)=>`<path d="${star(x,y,r,r*.28,4,0)}" fill="#fff" stroke="#3a1a00" stroke-width="1.3" stroke-linejoin="round"/>`;
  return svg(ic,silD(o,sil(ic,2.2))+silU(o,`transform="translate(0 6)" fill="#1a0828"`)+silU(o,`transform="translate(0 3)" fill="#3a1a00"`)+silU(o,`fill="#3a1a00"`)+art(ic,{pre,fill:(c,sh)=>sh.gem?GEM[c]:`url(#icxG${GO[c]})`,ink:'#3a1a00',sw:2.8,kline:()=> '#7a3f00',over:(sh,U,i)=>i%2||sh.gem?'':U(`fill="url(#icxGs)" stroke="none"`)})+sp(ic.w*.12,ic.h*.16,8)+sp(ic.w*.93,ic.h*.42,5.5))},
 css:`.p4 .tile.icb b{color:#ffd23b}.p4 .tile.icb small{color:#ffe9a8}`};}
// 5. GIOCATTOLO 3D
{const keys=Object.keys(PAL);
ST[5]={nome:'Giocattoli 3D lucidi',set:{banda:'bandaB',skin:'skinA',negozio:'negozioA',coll:'collB',guida:'guidaA'},
 defs:keys.map(k=>`<linearGradient id="icxT${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(PAL[k],'#ffffff',.42)}"/><stop offset=".5" stop-color="${PAL[k]}"/><stop offset="1" stop-color="${mix(PAL[k],'#24093a',.38)}"/></linearGradient>`).join('')+`<linearGradient id="icxGl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".42" stop-color="#fff" stop-opacity=".12"/><stop offset=".43" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="icxSd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a4fd8"/><stop offset=".5" stop-color="#5a2b9c"/><stop offset="1" stop-color="#3a1670"/></linearGradient>`,
 draw(ic,pre){const o=pre+'o';let ex=silU(o,`transform="translate(0 10)" fill="#24093a" stroke="#24093a" stroke-width="3.4" stroke-linejoin="round"`);for(const dy of [10,8,6,4,2])ex+=silU(o,`transform="translate(0 ${dy})" fill="url(#icxSd)"`);
  return svg(ic,`<ellipse cx="${ic.w/2}" cy="${ic.h+11}" rx="${f(ic.w*.5)}" ry="6" fill="#000" opacity=".4"/>`+silD(o,sil(ic,1.5))+ex+art(ic,{pre,fill:c=>`url(#icxT${c})`,ink:'#24093a',sw:3.2,over:(sh,U)=>U(`fill="url(#icxGl)" stroke="none"`)}))},
 css:`.p5 .tile.icb b{margin-top:4px}`};}
// 6. TARGHE DI LATTA
{const TG={K:'#1f2a7a',N:'#1f2a7a',D:'#1f2a7a',T:'#1f2a7a',B:'#1f2a7a',V:'#1f2a7a',U:'#141c5a',L:'#1f2a7a',G:'#1f2a7a',R:'#d81e4f',M:'#a8123f',P:'#d81e4f',O:'#d81e4f',Y:'#f5b92e',E:'#fff8e0',W:'#fffdf2',S:'#a9c4ff',C:'#a9c4ff'};
ST[6]={nome:'Targhe di latta americane',set:{banda:'bandaA',skin:'skinB',negozio:'negozioA',coll:'collA',guida:'guidaB'},
 defs:`<linearGradient id="icxPl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf0"/><stop offset=".55" stop-color="#f3e3b0"/><stop offset="1" stop-color="#d9c081"/></linearGradient>`,
 draw(ic,pre){const o=pre+'o',i2=pre+'i';return svg(ic,silD(o,sil(ic,9))+silD(i2,sil(ic,5.6))+silU(o,`transform="translate(0 4.5)" fill="#12051f"`)+silU(o,`fill="url(#icxPl)" stroke="#24093a" stroke-width="2.6"`)+silU(i2,`transform="translate(.7 .7)" fill="none" stroke="#fff" stroke-width="1.5"`)+silU(i2,`fill="none" stroke="#d81e4f" stroke-width="1.5"`)+art(ic,{pre,fill:c=>TG[c],ink:'#141c5a',sw:2.2,kline:()=>'#1f2a7a'}))},
 css:`.p6 .tile.icb b{color:#1f2a7a;-webkit-text-stroke:0;text-shadow:0 1px 0 #fff;background:linear-gradient(#fffdf0,#e6d199);border:2.5px solid #24093a;border-radius:6px;padding:1px 8px 2px;margin-top:3px;box-shadow:inset 0 0 0 1.5px #d81e4f,0 3px 0 #24093a}.p6 .tile.icb.xl b{font-size:16px}.p6 .tile.icb small{margin-top:4px}`};}
// 7. FUMETTO A SPIGOLI
ST[7]={nome:'Fumetto a spigoli vivi',set:{banda:'bandaA',skin:'skinA',negozio:'negozioB',coll:'collB',guida:'guidaB'},
 draw(ic,pre){let cl='';const a=art(ic,{pre,poly:1.5,fill:c=>PAL[c],ink:'#24093a',sw:3.6,join:'miter',cap:'square',over:(sh,U,i,bb,id)=>{const w=bb[2]-bb[0],cx=(bb[0]+bb[2])/2;if(w<15)return'';cl+=`<clipPath id="${id}c"><use href="#${id}"/></clipPath>`;const r=sh.t?` transform="rotate(${sh.t[0]} ${sh.t[1]} ${sh.t[2]})"`:'';return `<g clip-path="url(#${id}c)"><path${r} d="M${f(cx+w*.2)} ${f(bb[1]-2)}H${f(bb[2]+3)}V${f(bb[3]+2)}H${f(cx-w*.05)}z" fill="#24093a" fill-opacity=".24"/></g>`}});
  return svg(ic,`<path d="${sil(ic,1.6,{eps:1.1,sharp:1})}" transform="translate(5.5 6.5)" fill="#e0245e" stroke="#24093a" stroke-width="2" stroke-linejoin="miter"/>`+a.replace('</defs>',cl+'</defs>'))},
 css:`.p7 .tile.icb b{color:#24093a;-webkit-text-stroke:0;text-shadow:none;background:#ffd23b;border:2.5px solid #24093a;padding:1px 8px 1px;margin-top:4px;transform:skewX(-8deg) rotate(-2deg);box-shadow:3px 3px 0 #e0245e,3px 3px 0 1.5px #24093a;border-radius:0}.p7 .tile.icb.xl b{font-size:16px}.p7 .tile.icb small{margin-top:5px}`};

// ---------- markup comune
const BASE=`.tiles.icx{grid-template-columns:repeat(6,1fr);gap:12px 4px;align-items:end;margin:6px 0 8px}
.tiles.icx .tile.icb{background:none;border:0;box-shadow:none;padding:0 0 2px;grid-column:span 2;display:flex;flex-direction:column;align-items:center;gap:1px;position:relative;min-height:64px;min-width:64px;width:100%;color:#fff;text-align:center;border-radius:0}
.tiles.icx .tile.icb.xl,.tiles.icx .tile.icb.half{grid-column:span 3}
.tiles.icx .tile.icb .ig{width:auto;height:100px;display:block;font-size:0}
.tiles.icx .tile.icb.xl .ig{height:146px}
.tiles.icx .tile.icb .ig>svg{height:100%;width:auto;display:block;overflow:visible;filter:none}
.tiles.icx .tile.icb b{font-size:15px;line-height:1.15;white-space:nowrap;display:block}
.tiles.icx .tile.icb.xl b{font-size:17px}
.tiles.icx .tile.icb small{font-size:13px;white-space:nowrap;display:block}
.tiles.icx .tile.icb em{position:absolute;top:-8px;right:-2px;white-space:nowrap;font:400 14px var(--LF);font-style:normal;background:#24093a;border:2px solid #ffd23b;border-radius:999px;padding:2px 9px;color:#ffd23b;-webkit-text-stroke:0;box-shadow:0 3px 0 #0006;z-index:2}
.tiles.icx .tile.icb em svg{display:inline-block;width:1.15em!important;height:1.15em!important;vertical-align:-.22em;filter:none}
.tiles.icx .tile.icb:active{transform:translateY(3px) scale(.97);box-shadow:none}`;
const BTN=[['mCards','xl','potenzia','Potenzia le armi','<small id="cardsSub">Spendi le monete d\'oro</small>','<em id="coinsM"></em>'],
 ['mDeck','xl','mazzo','Il mazzo','<small id="deckSub">Scegli le 6 armi da portare</small>',''],
 ['mLook','','banda','La banda','<small id="lookSub">Chi mandi in campo</small>',''],
 ['mSkin','','skin','Skin','<small id="skinSub">Cambia stile</small>',''],
 ['mShop','','negozio','Negozio','<small>Compra le carte</small>',''],
 ['mColl','half','coll','Collezione','<small id="collSub">Le tue figurine</small>',''],
 ['mArmi','half','guida','Scheda delle armi','<small>Statistiche e punti forti</small>','']];
function build(n){const st=ST[n];let h='';if(st.defs)h+=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${st.defs}</defs></svg>\n`;
 for(const b of BTN){const ic=IC[st.set[b[2]]||b[2]];h+=`<button class="tile icb ${b[1]}" id="${b[0]}"><span class="ig">${st.draw(ic,'icx'+n+b[2])}</span><b>${b[3]}</b>${b[4]}${b[5]}</button>\n`}
 return {nome:st.nome,css:BASE+'\n'+(st.css||''),html:h,cls:'tiles icx p'+n}}
window.ICX={build,ST,IC};
})();
