// Gold 2026 Wrapped v2: awards-style year recap with country cards. Music + SFX only.
import * as T from 'three';
import {endCard,END_SECONDS} from './endcard.js';
const LAND=await (await fetch('node_modules/world-atlas/land-110m.json')).json(),CNT=await (await fetch('node_modules/world-atlas/countries-110m.json')).json();
const CJ=await (await fetch('cards.json')).json();
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const eo=x=>1-Math.pow(1-cl(x),3);
const pop=(a,b,x)=>{const t=cl((x-a)/(b-a));if(t<=0)return 0;if(t>=1)return 1;return 1-Math.cos(t*Math.PI*2.2)*Math.exp(-t*5.5)*(1-t)*1.1};
const spring=(a,x,dur=.55)=>{const t=(x-a)/dur;if(t<=0)return 0;if(t>=1.6)return 1;return 1-Math.exp(-t*6)*Math.cos(t*9)};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const BEAT=.5;
const PAL={
 cover:['#121211','#2a2214','#fff','#E8B23A'],month:['#ff2e93','#ff8a00','#fff','#FFE45C'],moment:['#2f5bff','#8a2be2','#fff','#7CF7FF'],
 twist:['#ff5e5b','#ffc93c','#121211','#fff'],title:['#4a1fff','#ff4fc3','#fff','#FFD23A'],quiz:['#121a3a','#3b1c7a','#fff','#FFD23A'],
 cube:['#0e7c86','#3fd1c2','#fff','#FFE45C'],ai:['#b6f23a','#0fb9b1','#0b2420','#fff'],jewel:['#ff6b1a','#e8173a','#fff','#FFE45C'],
 tour:['#063b46','#10b981','#fff','#FFD23A'],ghana:['#006B3F','#CE1126','#fff','#FCD116'],china:['#DE2910','#7d0a00','#fff','#FFDE00'],
 poland:['#ffffff','#DC143C','#fff','#DC143C'],usa:['#0A3161','#B31942','#fff','#fff'],peru:['#D91023','#6e0010','#fff','#fff'],
 australia:['#00247D','#000f3d','#fff','#fff'],rare:['#0b1d3a','#1d4e89','#fff','#7CF7FF'],mission:['#1296ff','#34e0a1','#fff','#FFE45C'],
 aurikx:['#050505','#1a1408','#fff','#E8B23A'],share:['#ffcc33','#ff7a1f','#121211','#121211'],cta:['#121211','#2a2214','#fff','#E8B23A'],end:['#141311','#141311','#fff','#E8B23A']};
const C=CJ.map(c=>({...c,a:PAL[c.id][0],b:PAL[c.id][1],ink:PAL[c.id][2],acc:PAL[c.id][3]}));
let acc0=0;for(const c of C){c.t0=acc0;acc0+=c.d}
const TOTAL=acc0;window.TOTAL=TOTAL;
const TR=.32;

// ---------------- 3D ----------------
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.setClearColor(0x000000,0);
R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
const S=new T.Scene();const cam=new T.PerspectiveCamera(32,W/H,.1,300);cam.position.set(0,0,30);cam.lookAt(0,0,0);
S.add(new T.HemisphereLight(0xffffff,0x553322,1.6));const key=new T.DirectionalLight(0xffffff,2.6);key.position.set(6,10,14);S.add(key);const rim=new T.DirectionalLight(0xffe2a0,1.6);rim.position.set(-10,-4,6);S.add(rim);
{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,128);q.addColorStop(0,'#fff8e6');q.addColorStop(.45,'#c99a45');q.addColorStop(.55,'#3a2a14');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,256,128);
 for(let i=0;i<8;i++){x.fillStyle='rgba(255,255,255,.9)';x.fillRect(i*34+6,18,10,30)}const tx=new T.CanvasTexture(c);tx.mapping=T.EquirectangularReflectionMapping;tx.colorSpace=T.SRGBColorSpace;S.environment=tx}
const GOLD=new T.MeshStandardMaterial({color:0xf3c04a,metalness:1,roughness:.22});
const GOLD2=new T.MeshStandardMaterial({color:0xffd56b,metalness:.9,roughness:.3});
function ingotGeo(){const s=new T.Shape();s.moveTo(-1,-.42);s.lineTo(1,-.42);s.lineTo(.82,.42);s.lineTo(-.82,.42);s.closePath();const geo=new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});geo.translate(0,0,-.45);return geo}
const IG=ingotGeo();
const groups={};const grp=id=>{const gr=new T.Group();gr.visible=false;S.add(gr);groups[id]=gr;return gr};
{const gr=grp('cover');for(let i=0;i<6;i++){const m=new T.Mesh(IG,GOLD);gr.add(m)}}
const coinGeo=new T.CylinderGeometry(.9,.9,.16,48);
{const gr=grp('month');for(let i=0;i<9;i++){const m=new T.Mesh(coinGeo,GOLD2);m.userData={x:(rnd()-.5)*12,s:.6+rnd()*.7,d:rnd()*1.4,r:rnd()*6};gr.add(m)}}
// globe
const globe=new T.Group();
{const land=topojson.feature(LAND,LAND.objects.land);
 const c=document.createElement('canvas');c.width=1440;c.height=720;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1440,720);
 const draw=(geom,col)=>{x.fillStyle=col;const polys=geom.type==='Polygon'?[geom.coordinates]:geom.coordinates;for(const p of polys){x.beginPath();for(const ring of p){ring.forEach(([lo,la],k)=>{const X=(lo+180)*4,Y=(90-la)*4;k?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath()}x.fill('evenodd')}};
 for(const f of land.features)draw(f.geometry,'#ff0000');
 const d=x.getImageData(0,0,1440,720).data;const N=9000,pos=[];
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963;const X=Math.cos(th)*r,Z=Math.sin(th)*r;const la=Math.asin(y)*180/Math.PI,lo=Math.atan2(X,Z)*180/Math.PI;
   const px=Math.floor((lo+180)*4)%1440,py=Math.min(719,Math.floor((90-la)*4)),o=(py*1440+px)*4;if(d[o]>100)pos.push(X*8,y*8,Z*8)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 const sp=document.createElement('canvas');sp.width=sp.height=64;{const q=sp.getContext('2d'),gr=q.createRadialGradient(32,32,0,32,32,30);gr.addColorStop(0,'#fff');gr.addColorStop(.55,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.beginPath();q.arc(32,32,30,0,7);q.fill()}
 const pts=new T.Points(geo,new T.PointsMaterial({size:.2,map:new T.CanvasTexture(sp),color:0xFFE9A8,transparent:true,depthWrite:false,alphaTest:.2}));globe.add(pts);
 const core=new T.Mesh(new T.SphereGeometry(7.9,64,48),new T.MeshStandardMaterial({color:0x06303a,roughness:.8,metalness:.1,transparent:true,opacity:.92}));globe.add(core);
 const halo=new T.Mesh(new T.SphereGeometry(8.5,48,32),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.07,side:T.BackSide}));globe.add(halo);}
S.add(globe);globe.visible=false;
const ll=(la,lo,r=8)=>{la*=Math.PI/180;lo*=Math.PI/180;return new T.Vector3(Math.sin(lo)*Math.cos(la)*r,Math.sin(la)*r,Math.cos(lo)*Math.cos(la)*r)};
// cube vs building
{const gr=grp('cube');const cube=new T.Mesh(new T.BoxGeometry(12,12,12),GOLD);cube.userData.k='cube';gr.add(cube);
 const wc=document.createElement('canvas');wc.width=256;wc.height=256;const x=wc.getContext('2d');x.fillStyle='#e9eef2';x.fillRect(0,0,256,256);x.fillStyle='#5b7a99';for(let r=0;r<4;r++)for(let k=0;k<4;k++)x.fillRect(18+k*60,14+r*62,36,40);
 const tx=new T.CanvasTexture(wc);tx.colorSpace=T.SRGBColorSpace;const bm=new T.MeshStandardMaterial({map:tx,roughness:.7});const top=new T.MeshStandardMaterial({color:0xcfd8df});
 const b=new T.Mesh(new T.BoxGeometry(10,13,10),[bm,bm,top,top,bm,bm]);b.userData.k='bld';gr.add(b)}
{const gr=grp('aurikx');for(let i=0;i<2;i++){const m=new T.Mesh(IG,GOLD);m.scale.set(3.4,1.05,1.05);gr.add(m)}}

function render3D(id,lt){for(const k in groups)groups[k].visible=false;globe.visible=false;
 cam.position.set(0,0,30);cam.lookAt(0,0,0);
 const gr=groups[id];let any=false;
 if(id==='cover'){gr.visible=any=true;gr.children.forEach((m,i)=>{const a=-.9+i*.36+Math.sin(lt*1.2)*.05;m.position.set(Math.sin(a)*7.2,-5.6+Math.cos(a)*1.2-Math.abs(i-2.5)*.35,-4+i*.1);m.rotation.set(.5,lt*.6+i,a*.6);m.scale.setScalar(1.35)})}
 if(id==='month'){gr.visible=any=true;gr.children.forEach(m=>{const u=m.userData,k=lt-u.d;m.visible=k>0;m.position.set(u.x,-13+k*9.5-k*k*1.4,-4);m.rotation.set(1.2+k*3,k*u.r,0);m.scale.setScalar(u.s)})}
 if(id==='tour'){globe.visible=any=true;globe.position.set(0,-.6,0);globe.rotation.set(.35,-2+lt*1.6,0);globe.scale.setScalar(.5*(.7+.3*spring(0,lt)))}
 if(id==='cube'){gr.visible=any=true;cam.position.set(0,8,130);cam.lookAt(0,-.4,0);gr.rotation.y=-.35+Math.sin(lt*.6)*.08;gr.position.set(0,-3.6,0);gr.scale.setScalar(.9);
   gr.children.forEach(m=>{if(m.userData.k==='cube'){const k=spring(.4,lt,.7);m.scale.setScalar(Math.max(.001,k));m.position.set(-7.5,6*k,0)}else{const k=spring(.1,lt,.5);m.scale.set(1,Math.max(.001,k),1);m.position.set(7.5,6.5*k,0)}})}
 if(id==='aurikx'){gr.visible=any=true;gr.position.set(0,.85,0);gr.scale.setScalar(.7);gr.children.forEach((m,i)=>{const s=i?1:-1;const fly=1-cl((lt-.3)/.55);m.position.set(s*14*eo(fly),s*6*eo(fly),0);m.rotation.set(.15+Math.sin(lt)*.06,lt*.25,s*(Math.PI/4)+s*fly*1.2);m.visible=lt>.3})}
 if(!any)return null;R.render(S,cam);return R.domElement}
const proj=(v)=>{const p=v.clone().project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H,p.z]};

// ---------------- country outlines ----------------
const CF=topojson.feature(CNT,CNT.objects.countries).features;
function outline(id,filter){const f=CF.find(f=>String(+f.id)===String(+id));const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
 let P=polys.filter(p=>!filter||filter(p[0]));let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9,lat0=0,n=0;P.forEach(p=>p[0].forEach(([lo,la])=>{lat0+=la;n++}));lat0/=n;const k=Math.cos(lat0*Math.PI/180);
 const Q=P.map(p=>p.map(r=>r.map(([lo,la])=>{const x=lo*k,y=-la;mnx=Math.min(mnx,x);mxx=Math.max(mxx,x);mny=Math.min(mny,y);mxy=Math.max(mxy,y);return[x,y]})));
 return{Q,box:[mnx,mny,mxx,mxy],k,lat0}}
const OUT={ghana:outline(288),china:outline(156),poland:outline(616),usa:outline(840,r=>r[0][0]>-130&&r[0][1]<50&&r[0][1]>24),peru:outline(604),australia:outline(36,r=>Math.abs(r[0][1])<45&&r[0][0]>110)};
function drawOutline(name,cx,cy,maxW,maxH,lt,fill,stroke,s0=.15){const o=OUT[name],[a,b,c,d]=o.box,sc=Math.min(maxW/(c-a),maxH/(d-b));const k=eo((lt-s0)/.9);if(k<=0)return null;
 const map=([x,y])=>[cx+(x-(a+c)/2)*sc,cy+(y-(b+d)/2)*sc];
 g.save();g.globalAlpha=k;g.translate(cx,cy);g.scale(.85+.15*k,.85+.15*k);g.translate(-cx,-cy);
 g.beginPath();for(const p of o.Q)for(const r of p){r.forEach((pt,i)=>{const[X,Y]=map(pt);i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath()}
 g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=40;g.shadowOffsetY=16;g.fillStyle=fill;g.fill('evenodd');g.shadowBlur=0;g.shadowOffsetY=0;g.lineWidth=6;g.strokeStyle=stroke;g.lineJoin='round';g.stroke();g.restore();
 return(lo,la)=>map([lo*o.k,-la])}

// ---------------- flags ----------------
function starPath(x,cx,cy,R1,R2,rot=0){x.beginPath();for(let i=0;i<10;i++){const r=i%2?R2:R1,a=i/10*Math.PI*2-Math.PI/2+rot;x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.closePath()}
function flag(code){const c=document.createElement('canvas');c.width=300;c.height=200;const x=c.getContext('2d');
 if(code==='ghana'){['#CE1126','#FCD116','#006B3F'].forEach((k,i)=>{x.fillStyle=k;x.fillRect(0,i*66.7,300,67)});x.fillStyle='#000';starPath(x,150,100,30,12);x.fill()}
 if(code==='china'){x.fillStyle='#DE2910';x.fillRect(0,0,300,200);x.fillStyle='#FFDE00';starPath(x,50,50,30,11.5);x.fill();[[100,20],[120,40],[120,70],[100,90]].forEach(([a,b],i)=>{starPath(x,a,b,10,3.8,i*.4);x.fill()})}
 if(code==='poland'){x.fillStyle='#fff';x.fillRect(0,0,300,100);x.fillStyle='#DC143C';x.fillRect(0,100,300,100)}
 if(code==='peru'){x.fillStyle='#D91023';x.fillRect(0,0,300,200);x.fillStyle='#fff';x.fillRect(100,0,100,200)}
 if(code==='usa'){for(let i=0;i<13;i++){x.fillStyle=i%2?'#fff':'#B31942';x.fillRect(0,i*200/13,300,200/13+1)}x.fillStyle='#0A3161';x.fillRect(0,0,120,107.7);x.fillStyle='#fff';for(let r=0;r<9;r++){const n=r%2?5:6;for(let k=0;k<n;k++){x.beginPath();x.arc(10+(r%2?10:0)+k*20,7+r*11.5,2.6,0,7);x.fill()}}}
 if(code==='australia'){x.fillStyle='#00247D';x.fillRect(0,0,300,200);x.save();x.beginPath();x.rect(0,0,150,100);x.clip();x.strokeStyle='#fff';x.lineWidth=20;x.beginPath();x.moveTo(0,0);x.lineTo(150,100);x.moveTo(150,0);x.lineTo(0,100);x.stroke();x.strokeStyle='#C8102E';x.lineWidth=7;x.stroke();x.fillStyle='#fff';x.fillRect(60,0,30,100);x.fillRect(0,35,150,30);x.fillStyle='#C8102E';x.fillRect(67,0,16,100);x.fillRect(0,42,150,16);x.restore();
   x.fillStyle='#fff';starPath(x,75,150,26,11);x.fill();[[225,40,12],[190,95,12],[262,82,12],[225,165,13],[240,118,6]].forEach(([a,b,r])=>{starPath(x,a,b,r,r*.42);x.fill()})}
 return c}
const FLAGS={};for(const k of['ghana','china','poland','peru','usa','australia'])FLAGS[k]=flag(k);
function wavingFlag(code,cx,cy,w,t,k=1,rot=-.06){if(k<=0)return;const f=FLAGS[code],h=w*2/3,strips=40;g.save();g.translate(cx,cy);g.rotate(rot);g.scale(k,k);
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-w/2+10,-h/2+14,w,h);
 for(let i=0;i<strips;i++){const sx=i/strips*300,sw=300/strips+1,dx=-w/2+i/strips*w,off=Math.sin(i/strips*Math.PI*2-t*6)*h*.05*(i/strips),shade=1+.12*Math.cos(i/strips*Math.PI*2-t*6);
   g.drawImage(f,sx,0,sw,200,dx,-h/2+off,w/strips+1,h);g.fillStyle=shade>1?`rgba(255,255,255,${(shade-1)*.9})`:`rgba(0,0,0,${(1-shade)*.9})`;g.fillRect(dx,-h/2+off,w/strips+1,h)}
 g.fillStyle='#ddd';g.fillRect(-w/2-10,-h/2-6,8,h+60);g.restore()}

// ---------------- 2D helpers ----------------
function bg(c,lt,t){const q=g.createLinearGradient(0,0,W*.6,H);q.addColorStop(0,c.a);q.addColorStop(1,c.b);g.fillStyle=q;g.fillRect(0,0,W,H);
 // soft blobs
 for(let i=0;i<3;i++){const x=W*(.2+.6*((i*.37+Math.sin(t*.3+i)*.08)%1)),y=H*(.2+.3*i)+Math.sin(t*.5+i*2)*60,r=420+i*80;const rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,i%2?'rgba(255,255,255,.16)':'rgba(0,0,0,.12)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(0,0,W,H)}
 // topographic contour lines (pulse on the beat)
 const bp=Math.exp(-((t%BEAT)/BEAT)*5);g.save();g.lineWidth=2.2;const dark=c.ink!=='#fff';
 for(const [cx,cy,n,ph] of [[W*.82,H*.2,11,0],[W*.12,H*.78,12,2]]){for(let k=1;k<=n;k++){const r0=k*52+bp*6*(k%3==0);g.strokeStyle=dark?`rgba(0,0,0,${.07+.05*(k%3==0)})`:`rgba(255,255,255,${.08+.07*(k%3==0)+bp*.05})`;g.beginPath();
   for(let a=0;a<=64;a++){const an=a/64*Math.PI*2,w=1+.16*Math.sin(an*3+ph+t*.6+k*.3)+.08*Math.sin(an*5-ph-t*.4+k*.2);const x=cx+Math.cos(an)*r0*w,y=cy+Math.sin(an)*r0*w*1.1;a?g.lineTo(x,y):g.moveTo(x,y)}g.closePath();g.stroke()}}
 g.restore()}
function confetti(c,lt,n=16,sd=1){let s=sd*977;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<n;i++){const x=70+r()*940,y=320+r()*1250,k=pop(.05+r()*.4,.5+r()*.4,lt),sz=(10+r()*22)*k,rot=r()*6+lt*(r()-.5)*2,kind=i%4;if(k<=0)continue;
  g.save();g.translate(x+Math.sin(lt*1.3+i)*8,y+Math.cos(lt+i)*8);g.rotate(rot);g.fillStyle=i%3==0?c.acc:i%3==1?'rgba(255,255,255,.85)':'rgba(0,0,0,.35)';g.strokeStyle=g.fillStyle;g.lineWidth=7;g.lineCap='round';
  if(kind==0){g.beginPath();g.arc(0,0,sz*.5,0,7);g.fill()}else if(kind==1){g.beginPath();g.moveTo(-sz,0);g.bezierCurveTo(-sz*.5,-sz*.8,sz*.5,sz*.8,sz,0);g.stroke()}else if(kind==2){star(sz*.7,sz*.3,5);g.fill()}else{g.fillRect(-sz*.5,-sz*.5,sz,sz)}g.restore()}}
function star(R1,R2,n){g.beginPath();for(let i=0;i<n*2;i++){const r=i%2?R2:R1,a=i/(n*2)*Math.PI*2-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()}
function txt(s,x,y,size,col,{font='AB',align='center',stroke=null,sw=0,maxW=920,alpha=1,ls=0,scale=1,rot=0}={}){if(alpha<=0||scale<=0)return;g.save();g.globalAlpha*=alpha;g.font=(font==='OF'?'600 ':font==='AR'?'700 ':'')+size+'px '+font;g.letterSpacing=ls+'px';const w=g.measureText(s).width,f=Math.min(1,maxW/w);g.translate(x,y);g.rotate(rot);g.scale(f*scale,f*scale);g.textAlign=align;g.textBaseline='middle';if(stroke){g.lineJoin='round';g.lineWidth=sw;g.strokeStyle=stroke;g.strokeText(s,0,0)}g.fillStyle=col;g.fillText(s,0,0);g.restore()}
function pill(s,x,y,size,bgc,fg,k=1,rot=0){if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.font=size+'px AB';const w=g.measureText(s).width+size*1.2,h=size*1.75;g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.roundRect(-w/2+6,-h/2+8,w,h,h/2);g.fill();g.fillStyle=bgc;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h/2);g.fill();g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,2);g.restore()}
function para(s,y,size,col,maxW=900,lh=1.18,alpha=1,font='AB'){g.save();g.globalAlpha*=alpha;g.font=(font==='OF'?'600 ':'')+size+'px '+font;const w=s.split(' '),L=[];let c='';for(const x of w){const n=c?c+' '+x:x;if(g.measureText(n).width>maxW&&c){L.push(c);c=x}else c=n}L.push(c);g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;L.forEach((l,i)=>g.fillText(l,W/2,y+i*size*lh));g.restore();return L.length}
const src=(s,c,lt,y=1205)=>txt(s,W/2,y,26,c.ink==='#fff'?'rgba(255,255,255,.78)':'rgba(0,0,0,.6)',{font:'AR',alpha:ss(.6,1,lt)});
const count=(a,b,lt,s0=.15,dur=1.1)=>mix(a,b,eo((lt-s0)/dur));
const fmt=n=>Math.round(n).toLocaleString('en-US');
function bigNum(s,y,size,c,lt,s0=.15){const k=spring(s0,lt,.5);txt(s,W/2,y,size,c.ink,{scale:.6+.4*k,alpha:ss(s0,s0+.15,lt),stroke:c.ink==='#fff'?'rgba(0,0,0,.18)':null,sw:18})}

// icons
function icon(kind,x,y,s,col){g.save();g.translate(x,y);g.scale(s/100,s/100);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=9;g.lineCap='round';g.lineJoin='round';
 if(kind==='flask'){g.beginPath();g.moveTo(-14,-42);g.lineTo(-14,-10);g.lineTo(-38,34);g.quadraticCurveTo(-42,44,-30,44);g.lineTo(30,44);g.quadraticCurveTo(42,44,38,34);g.lineTo(14,-10);g.lineTo(14,-42);g.stroke();g.beginPath();g.moveTo(-22,-42);g.lineTo(22,-42);g.stroke();g.beginPath();g.moveTo(-27,22);g.lineTo(27,22);g.lineTo(34,38);g.lineTo(-34,38);g.closePath();g.fill()}
 if(kind==='hat'){g.beginPath();g.moveTo(-44,20);g.lineTo(44,20);g.stroke();g.beginPath();g.moveTo(-34,18);g.bezierCurveTo(-34,-34,34,-34,34,18);g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-5,-24,10,40)}
 if(kind==='leaf'){g.beginPath();g.moveTo(-34,38);g.bezierCurveTo(-40,-20,10,-40,40,-40);g.bezierCurveTo(40,-6,20,40,-34,38);g.closePath();g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(-30,34);g.lineTo(26,-26);g.stroke()}
 if(kind==='up'){g.beginPath();g.moveTo(-40,36);g.lineTo(-12,4);g.lineTo(8,20);g.lineTo(40,-18);g.stroke();g.beginPath();g.moveTo(18,-20);g.lineTo(42,-20);g.lineTo(42,4);g.stroke()}
 if(kind==='bell'){g.beginPath();g.moveTo(-34,24);g.bezierCurveTo(-26,14,-28,-6,-26,-14);g.bezierCurveTo(-22,-38,22,-38,26,-14);g.bezierCurveTo(28,-6,26,14,34,24);g.closePath();g.fill();g.beginPath();g.arc(0,34,9,0,7);g.fill();g.beginPath();g.arc(0,-38,6,0,7);g.fill()}
 g.restore()}

// progress bars like a story
function bars(i,lt,c){if(C[i].id==='cover'||C[i].id==='end')return;const n=C.length-2,w=(940-(n-1)*8)/n;for(let k=0;k<n;k++){const x=70+k*(w+8),f=k<i-1?1:k===i-1?cl(lt/C[i].d):0;g.fillStyle=c.ink==='#fff'?'rgba(255,255,255,.3)':'rgba(0,0,0,.2)';g.beginPath();g.roundRect(x,300,w,7,4);g.fill();if(f>0){g.fillStyle=c.ink==='#fff'?'#fff':'#121211';g.beginPath();g.roundRect(x,300,w*f,7,4);g.fill()}}}

// chart line
function chart(pts,lt,s0,dur,col,glow,x0,y0,w,h,lw=14){const k=eo((lt-s0)/dur);if(k<=0)return null;const n=pts.length-1,P=pts.map((v,i)=>[x0+i/n*w,y0+h-(v*h)]);g.save();g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.strokeStyle=col;g.shadowColor=glow;g.shadowBlur=30;g.beginPath();let tip=P[0];const upto=k*n;for(let i=0;i<=n;i++){if(i<=upto){g.lineTo(P[i][0],P[i][1]);tip=P[i]}else{const f=upto-Math.floor(upto),a=P[Math.floor(upto)],b=P[Math.ceil(upto)];tip=[mix(a[0],b[0],f),mix(a[1],b[1],f)];g.lineTo(tip[0],tip[1]);break}}g.stroke();g.shadowBlur=0;g.fillStyle='#fff';g.beginPath();g.arc(tip[0],tip[1],lw*1.1,0,7);g.fill();g.restore();return{tip,P}}
function burst(x,y,lt,s0,col,n=14,r0=30,r1=190){const k=(lt-s0)/.7;if(k<0||k>1)return;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=mix(r0,r1,eo(k));g.globalAlpha=1-k;g.fillStyle=i%2?col:'#fff';g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,10*(1-k)+3,0,7);g.fill()}g.globalAlpha=1}

// ---------------- card foregrounds ----------------
PAL.share=['#ff2e93','#7a2bff','#fff','#FFE45C'];PAL.cta=['#ffcc33','#ff8f1f','#121211','#121211'];
for(const c of C){c.a=PAL[c.id][0];c.b=PAL[c.id][1];c.ink=PAL[c.id][2];c.acc=PAL[c.id][3]}
const logo=new Image();logo.src='logo.png';
function icon2(kind,x,y,s,col,t=0){g.save();g.translate(x,y);g.scale(s/100,s/100);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=9;g.lineCap='round';g.lineJoin='round';
 if(kind==='crown'){g.beginPath();g.moveTo(-46,30);g.lineTo(-50,-26);g.lineTo(-22,2);g.lineTo(0,-38);g.lineTo(22,2);g.lineTo(50,-26);g.lineTo(46,30);g.closePath();g.fill();g.fillRect(-46,36,92,12)}
 if(kind==='chip'){g.lineWidth=7;g.strokeRect(-34,-34,68,68);for(let i=-2;i<=2;i++){const o=i*13;[[o,-34,o,-50],[o,34,o,50],[-34,o,-50,o],[34,o,50,o]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()})}}
 if(kind==='ring'){g.lineWidth=10;g.beginPath();g.arc(0,14,34,0,7);g.stroke();g.beginPath();g.moveTo(-16,-24);g.lineTo(16,-24);g.lineTo(24,-36);g.lineTo(0,-54);g.lineTo(-24,-36);g.closePath();g.fill()}
 if(kind==='skip'){g.beginPath();g.moveTo(-34,-30);g.lineTo(6,0);g.lineTo(-34,30);g.closePath();g.fill();g.beginPath();g.moveTo(0,-30);g.lineTo(34,0);g.lineTo(0,30);g.closePath();g.fill();g.fillRect(36,-30,10,60)}
 if(kind==='glass'){g.lineWidth=11;g.beginPath();g.arc(-8,-8,30,0,7);g.stroke();g.beginPath();g.moveTo(14,14);g.lineTo(44,44);g.stroke()}
 if(kind==='watch'){g.lineWidth=8;g.beginPath();g.arc(0,6,40,0,7);g.stroke();g.fillRect(-10,-46,20,10);const a=t*Math.PI*2-Math.PI/2;g.beginPath();g.moveTo(0,6);g.lineTo(Math.cos(a)*30,6+Math.sin(a)*30);g.stroke()}
 if(kind==='flask'){g.beginPath();g.moveTo(-14,-42);g.lineTo(-14,-10);g.lineTo(-38,34);g.quadraticCurveTo(-42,44,-30,44);g.lineTo(30,44);g.quadraticCurveTo(42,44,38,34);g.lineTo(14,-10);g.lineTo(14,-42);g.stroke();g.beginPath();g.moveTo(-22,-42);g.lineTo(22,-42);g.stroke();g.beginPath();g.moveTo(-27,22);g.lineTo(27,22);g.lineTo(34,38);g.lineTo(-34,38);g.closePath();g.fill()}
 if(kind==='hat'){g.beginPath();g.moveTo(-44,20);g.lineTo(44,20);g.stroke();g.beginPath();g.moveTo(-34,18);g.bezierCurveTo(-34,-34,34,-34,34,18);g.closePath();g.fill()}
 if(kind==='leaf'){g.beginPath();g.moveTo(-34,38);g.bezierCurveTo(-40,-20,10,-40,40,-40);g.bezierCurveTo(40,-6,20,40,-34,38);g.closePath();g.fill()}
 if(kind==='up'){g.beginPath();g.moveTo(-40,36);g.lineTo(-12,4);g.lineTo(8,20);g.lineTo(40,-18);g.stroke();g.beginPath();g.moveTo(18,-20);g.lineTo(42,-20);g.lineTo(42,4);g.stroke()}
 if(kind==='bell'){g.beginPath();g.moveTo(-34,24);g.bezierCurveTo(-26,14,-28,-6,-26,-14);g.bezierCurveTo(-22,-38,22,-38,26,-14);g.bezierCurveTo(28,-6,26,14,34,24);g.closePath();g.fill();g.beginPath();g.arc(0,34,9,0,7);g.fill()}
 g.restore()}
const G=v=>'$'+v;
const CTRY={
 ghana:{cont:'AFRICA',name:'GHANA',award:'BREAKOUT ARTISTS',num:[0,104,' t'],sub:'by small-scale miners: more than the big mines, a first',src:'Ghana Gold Board · 2025',nameCol:'#FCD116',fill:'rgba(252,209,22,.9)',stroke:'#fff'},
 china:{cont:'ASIA',name:'CHINA',award:'BIGGEST FANS',num:[0,393,' t'],sub:'of gold bars & coins bought, Jan–Sep · all-time record',src:'Source: World Gold Council',nameCol:'#FFDE00',fill:'rgba(255,222,0,.92)',stroke:'#fff'},
 poland:{cont:'EUROPE',name:'POLAND',award:'TOP COLLECTOR',big:'700 t',sub:'gold goal reached · still buying',src:'Source: National Bank of Poland, World Gold Council',nameCol:'#DC143C',fill:'rgba(232,178,58,.95)',stroke:'#fff'},
 usa:{cont:'NORTH AMERICA',name:'USA',award:'FIND OF THE CENTURY?',big:'12–16 g',sub:'of gold per tonne of rock at a new Nevada find',src:'Company studies, 2025–26',nameCol:'#fff',fill:'rgba(255,255,255,.92)',stroke:'#E8B23A',pin:[39.6,-116.6]},
 peru:{cont:'SOUTH AMERICA',name:'PERU',award:'THE MONEY MAKER',num:[0,24.2,'',1],pre:'$',post:' billion',sub:'from gold exports, Jan–Sep · up 51%',src:'Source: SNMPE',nameCol:'#fff',fill:'rgba(255,255,255,.92)',stroke:'#E8B23A'},
 australia:{cont:'OCEANIA',name:'AUSTRALIA',award:'THE SILVER MEDAL',big:'#2',sub:'Gold is now its No. 2 resource export, ahead of coal & gas',src:'Australian Government forecasts',nameCol:'#fff',fill:'rgba(255,196,46,.95)',stroke:'#fff'},
};
function countryCard(c,lt,t){const d=CTRY[c.id];
 const dark=c.id==='poland';
 pill('WORLD TOUR · '+d.cont,W/2,380,36,dark?'#121211':'#fff',dark?'#fff':c.a,spring(.05,lt));
 wavingFlag(c.id,W/2,520,190,t,spring(.25,lt,.5));
 txt(d.name,W/2,690,d.name.length>7?130:160,d.nameCol,{scale:.6+.4*spring(.35,lt,.5),alpha:ss(.35,.5,lt),stroke:dark?null:'rgba(0,0,0,.25)',sw:14});
 txt(d.award,W/2,790,46,dark?'#121211':'#fff',{font:'AB',alpha:ss(.5,.7,lt),ls:2});
 const mp=drawOutline(c.id,W/2-40,955,760,270,lt,d.fill,d.stroke,.55);
 if(mp&&d.pin){const[x,y]=mp(d.pin[1],d.pin[0]);const k=pop(1.3,1.7,lt);if(k>0){const pr=(lt*1.6)%1;g.strokeStyle=`rgba(232,178,58,${1-pr})`;g.lineWidth=5;g.beginPath();g.arc(x,y,16+pr*40,0,7);g.stroke();g.fillStyle='#E8B23A';g.beginPath();g.arc(x,y,16*k,0,7);g.fill();txt('NEVADA',x,y-40,30,'#fff',{alpha:k})}}
 const v=d.num?d.num[3]?count(d.num[0],d.num[1],lt,.9,1).toFixed(1):fmt(count(d.num[0],d.num[1],lt,.9,1))+d.num[2]:d.big;
 const s=(d.pre||'')+v+(d.post||'');const k=spring(.9,lt,.5);
 txt(s,W/2,1110,d.post?96:120,'#fff',{scale:.6+.4*k,alpha:ss(.9,1.05,lt),stroke:'rgba(0,0,0,.2)',sw:14,maxW:920});
 txt(d.sub,W/2,1180,32,'#fff',{font:'OF',alpha:ss(1.2,1.5,lt),maxW:930});
 txt(d.src,W/2,1228,22,'rgba(255,255,255,.8)',{font:'AR',alpha:ss(1.4,1.7,lt)});
 const sk=pop(2.3,2.7,lt);if(sk>0){g.save();g.translate(W/2+270,1010);g.rotate(.08);g.scale(sk,sk);g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.roundRect(-168,-44,344,96,22);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-172,-50,344,96,22);g.fill();
   txt('SHOUT-OUT, '+d.name+'!',0,-16,30,'#121211',{maxW:310});txt('Drop your flag below',0,20,24,'#444',{font:'OF',maxW:310});g.restore()}}

function fg(c,lt,t){const id=c.id,ink=c.ink;
 if(CTRY[id])return countryCard(c,lt,t);
 if(id==='cover'){g.save();for(let i=0;i<5;i++){const y=380+i*300+Math.sin(t*1.5+i)*20;g.globalAlpha=.16;g.fillStyle='#E8B23A';g.beginPath();g.moveTo(-50,y);g.lineTo(W+50,y-220);g.lineTo(W+50,y-160);g.lineTo(-50,y+60);g.fill()}g.restore();
   pill('AURIK PRIME',W/2,360,40,'#E8B23A','#121211',1);txt('GOLD',W/2,545,210,'#FFFFFF',{stroke:'#121211',sw:16});txt('2026',W/2,770,280,'#E8B23A',{stroke:'#121211',sw:18});
   g.fillStyle='#E8B23A';g.save();g.translate(W/2,975);g.rotate(-.04);g.fillRect(-470,-78,940,156);g.restore();txt('WRAPPED',W/2,975,142,'#121211',{rot:-.04});
   txt('Your year in gold is here',W/2,1125,48,'#FFFFFF',{font:'OF'});return}
 if(id==='month'){pill('GOLD’S TOP MONTH',W/2,400,42,'#fff','#ff2e93',spring(.05,lt),-.03);
   txt('JANUARY',W/2,560,190,'#fff',{scale:.6+.4*spring(.15,lt),stroke:'rgba(0,0,0,.15)',sw:16});
   bigNum('+'+count(0,29.5,lt,.3,1.2).toFixed(1)+'%',760,200,c,lt,.3);txt('in a single month',W/2,880,48,'#fff',{font:'OF',alpha:ss(.9,1.2,lt)});
   pill('FIRST TIME OVER $160 A GRAM',W/2,1010,40,'#121211','#FFE45C',pop(1.7,2.1,lt),.05);
   txt('= $5,000 an ounce',W/2,1085,34,'#fff',{font:'OF',alpha:ss(2.2,2.5,lt)});src('Spot gold, January 2026',c,lt);return}
 if(id==='moment'){pill('MOST REPLAYED MOMENT',W/2,400,42,'#7CF7FF','#1c1a6b',spring(.05,lt),.03);
   txt('29 JAN',W/2,540,190,'#fff',{scale:.6+.4*spring(.15,lt)});
   const r=chart([.1,.2,.18,.35,.5,.62,.8,1,.55,.5,.52],lt,.2,1.1,'#7CF7FF','rgba(124,247,255,.9)',130,690,820,260,14);
   if(r&&lt>.9){const P=r.P[7];burst(P[0],P[1],lt,.9,'#FFE45C');pill('RECORD ≈ $180 A GRAM',P[0]+20,P[1]+80,34,'#FFE45C','#121211',pop(.9,1.3,lt),-.05)}
   const k=ss(1.5,1.7,lt);if(k>0){g.globalAlpha=k;icon2('watch',W/2-380,1060,100,'#fff',count(0,28,lt,1.5,1.4)/60);g.globalAlpha=1}
   txt('–$12 a gram in '+Math.round(count(0,28,lt,1.5,1.4))+' min',W/2+60,1060,64,'#fff',{alpha:k,maxW:720});
   txt('Blink and you missed it',W/2,1160,44,'#7CF7FF',{font:'OF',alpha:ss(2.6,2.9,lt)});src('Spot gold, 29 January 2026',c,lt);return}
 if(id==='twist'){pill('PLOT TWIST',W/2,400,46,'#121211','#ffc93c',spring(.05,lt),-.02);
   // rollercoaster track
   const k=eo((lt-.1)/1.6);g.save();g.lineWidth=12;g.strokeStyle='#121211';g.lineCap='round';g.beginPath();for(let i=0;i<=100*k;i++){const x=80+i*9.2,y=930-Math.sin(i/100*Math.PI*1.4+.2)*180*(1-i/160)-i*.9;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();
   const n=para('WORST YEAR SINCE 2013',540,110,'#121211',900,1.05,ss(.5,.8,lt));
   txt('Gold ended 2026 down about 16%',W/2,1060,46,'#121211',{font:'OF',alpha:ss(1.2,1.5,lt)});
   txt('from ≈ $180 to ≈ $117 a gram',W/2,1130,46,'#fff',{alpha:ss(1.5,1.8,lt),stroke:'rgba(0,0,0,.25)',sw:8});src('Spot gold, 2026',c,lt);return}
 if(id==='title'){pill('GOLD’S NEW TITLE',W/2,400,42,'#FFD23A','#3a13c7',spring(.05,lt),-.03);
   const ck=spring(.2,lt,.5);if(ck>0){g.save();g.translate(W/2,520);g.scale(ck,ck);g.rotate(Math.sin(lt*3)*.05);icon2('crown',0,0,140,'#FFD23A');g.restore()}
   para('#1 RESERVE ASSET ON EARTH',660,76,'#fff',880,1.1,ss(.3,.6,lt));
   [['GOLD',27,'#FFD23A'],['US GOVERNMENT BONDS',22,'rgba(255,255,255,.85)'],['EURO',15,'rgba(255,255,255,.6)']].forEach(([l,v,col],i)=>{const y=880+i*110,k=eo((lt-.7-i*.15)/.9),w=v/27*760*k;
     txt(l,110,y-34,30,'#fff',{align:'left',font:'AR',alpha:k});g.fillStyle=col;g.beginPath();g.roundRect(110,y-12,Math.max(1,w),48,24);g.fill();txt(Math.round(v*k)+'%',110+w+20,y+12,40,'#fff',{align:'left',alpha:k})});
   src('Share of world official reserves, end-2025 · ECB',c,lt);return}
 if(id==='quiz'){const rev=lt>=2.0,wipe=eo((lt-2.35)/.45);
   pill('GUESS THE TOP FAN',W/2,400,42,'#FFD23A','#121a3a',spring(.05,lt),.02);
   para('Which country’s central bank bought the most gold in 2026?',520,62,'#fff',900,1.15,ss(.1,.3,lt));
   const tk=cl(1-(lt-.4)/1.5);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(140,690,800,14);g.fillStyle='#FFD23A';g.fillRect(140,690,800*tk,14);
   [['CHINA',0],['POLAND',1],['INDIA',2]].forEach(([l,i])=>{const y=800+i*140,k=spring(.2+i*.1,lt,.5);const right=i===1;const col=rev?(right?'#3FCF7A':'rgba(255,255,255,.15)'):'#fff';
     g.save();g.translate(W/2,y);g.scale(k*(rev&&right?1+.06*Math.exp(-(lt-2)*5):1),k);g.fillStyle=col;g.beginPath();g.roundRect(-360,-52,720,104,52);g.fill();txt((rev&&right?'✓ ':'')+l,0,2,48,rev&&!right?'rgba(255,255,255,.5)':'#121211');g.restore()});
   if(wipe>0){g.save();g.beginPath();g.arc(W/2,940,wipe*1500+1,0,7);g.clip();g.fillStyle='#fff';g.fillRect(0,0,W,800);g.fillStyle='#DC143C';g.fillRect(0,800,W,H-800);
     confetti({acc:'#E8B23A'},lt-2.3,18,9);
     txt('POLAND',W/2,520,170,'#DC143C',{scale:.7+.3*spring(2.45,lt)});wavingFlag('poland',W/2,660,160,t,spring(2.5,lt,.5));
     txt('+'+Math.round(count(0,123,lt,2.6,.9))+' t',W/2,930,210,'#fff',{stroke:'rgba(0,0,0,.15)',sw:14});
     txt('of gold added in 2026',W/2,1060,48,'#fff',{font:'OF'});txt('Top buyer 3 years running',W/2,1130,44,'#FFE45C',{alpha:ss(3.2,3.5,lt)});
     txt('Source: World Gold Council, National Bank of Poland',W/2,1210,24,'rgba(255,255,255,.85)',{font:'AR'});g.restore()}
   return}
 if(id==='cube'){pill('FUN FACT',W/2,400,46,'#FFE45C','#0e7c86',spring(.05,lt),-.03);
   txt('All the gold held by central banks',W/2,490,46,'#fff',{font:'OF',alpha:ss(.1,.4,lt),maxW:920});
   bigNum(fmt(count(0,36000,lt,.2,1))+' t',600,150,c,lt,.15);
   const gr=groups.cube;gr.updateMatrixWorld(true);const cube=gr.children[0],bld=gr.children[1];
   const top=new T.Vector3(0,6.8,0).applyMatrix4(cube.matrixWorld);const[x,y]=proj(top);const kk=pop(1.5,1.9,lt);
   if(kk>0){pill('≈ 12 m',x,y-40,44,'#121211','#FFE45C',kk,-.04)}
   const bt=new T.Vector3(0,7,0).applyMatrix4(bld.matrixWorld);const[bx,by]=proj(bt);txt('4-storey building',bx,by-34,30,'#fff',{alpha:ss(.5,.8,lt)});
   para('…would fit in ONE cube as tall as a 4-storey building',1130,44,'#fff',880,1.15,ss(2.2,2.5,lt));
   txt('Source: ECB (36,000 t); cube size from gold’s density',W/2,1228,22,'rgba(255,255,255,.8)',{font:'AR',alpha:ss(2.4,2.7,lt)});return}
 if(id==='ai'){pill('BREAKOUT GENRE',W/2,400,44,'#0b2420','#b6f23a',spring(.05,lt),.02);
   const k=spring(.15,lt,.5);g.save();g.translate(W/2,620);g.scale(k,k);icon2('chip',0,0,300,'#0b2420');txt('AI',0,6,120,'#0b2420');g.restore();
   for(let i=0;i<6;i++){const a=i/6*Math.PI*2+lt,r=230+((lt*200+i*60)%120);g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(W/2+Math.cos(a)*r,620+Math.sin(a)*r,7,0,7);g.fill()}
   bigNum(Math.round(count(0,85,lt,.35,1))+' t',900,170,c,lt,.3);txt('of gold used in tech in one quarter',W/2,1010,42,'#0b2420',{font:'OF',alpha:ss(.8,1.1,lt)});
   pill('HIGHEST SINCE 2021',W/2,1110,40,'#0b2420','#b6f23a',pop(1.6,2,lt),-.04);src('Q3 2026 · Source: World Gold Council',c,lt);return}
 if(id==='jewel'){pill('SKIPPED THE MOST',W/2,400,44,'#fff','#e8173a',spring(.05,lt),-.03);
   const k=spring(.15,lt,.5);g.save();g.translate(W/2-90,580);g.scale(k,k);icon2('ring',0,0,170,'#FFE45C');g.restore();
   const sk=spring(.5,lt,.4);g.save();g.translate(W/2+110,580);g.scale(sk*(1-.1*Math.exp(-Math.pow((lt-1.2)*10,2))),sk);g.fillStyle='#fff';g.beginPath();g.arc(0,0,80,0,7);g.fill();icon2('skip',-4,0,70,'#e8173a');g.restore();
   txt('JEWELLERY',W/2,780,150,'#fff',{alpha:ss(.3,.5,lt),stroke:'rgba(0,0,0,.18)',sw:14});
   bigNum(Math.round(count(0,313,lt,.35,1))+' t',930,140,c,lt,.35);txt('bought in July–September',W/2,1030,42,'#fff',{font:'OF',alpha:ss(.9,1.2,lt)});
   pill('WEAKEST Q3 ON RECORD',W/2,1120,40,'#121211','#FFE45C',pop(1.4,1.8,lt),.04);src('Source: World Gold Council',c,lt);return}
 if(id==='tour'){txt('GOLD’S',W/2,400,70,'#FFD23A',{alpha:ss(0,.2,lt),ls:6});txt('WORLD TOUR',W/2,500,130,'#fff',{scale:.7+.3*spring(.05,lt)});
   txt('6 continents · 6 countries',W/2,1120,48,'#fff',{font:'OF',alpha:ss(.5,.8,lt)});txt('Is your country on the list?',W/2,1190,40,'#FFD23A',{alpha:ss(1.1,1.4,lt)});
   [[7.9,-1],[35,105],[52,19],[39.5,-116],[-9,-75],[-25,134]].forEach(([la,lo],i)=>{const v=ll(la,lo,8.05).applyEuler(globe.rotation).multiplyScalar(globe.scale.x).add(globe.position);if(v.clone().sub(globe.position).z<0)return;const[x,y]=proj(v);const k=pop(.3+i*.15,.7+i*.15,lt);if(k<=0)return;g.fillStyle='#FFD23A';g.beginPath();g.arc(x,y,14*k,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke()});return}
 if(id==='rare'){pill('THE RAREST THING IN 2026',W/2,400,40,'#7CF7FF','#0b1d3a',spring(.05,lt),.02);
   const gx=W/2+Math.sin(lt*2.2)*140,gy=570+Math.cos(lt*1.7)*30;icon2('glass',gx,gy,170,'#fff');
   txt(String(Math.round(count(30,0,lt,.4,.8))),W/2,800,300,'#FFD23A',{stroke:'rgba(0,0,0,.25)',sw:14});
   txt('of the 30 biggest gold finds ever',W/2,970,46,'#fff',{font:'OF',alpha:ss(.9,1.2,lt)});txt('were made in the last 10 years',W/2,1030,46,'#fff',{font:'OF',alpha:ss(1.1,1.4,lt)});
   pill('NEW GOLD IS GETTING HARDER TO FIND',W/2,1130,34,'#7CF7FF','#0b1d3a',pop(1.3,1.7,lt),-.03);src('Source: S&P Global Market Intelligence',c,lt);return}
 if(id==='mission'){pill('SO IN 2027, WE’RE RESEARCHING',W/2,400,38,'#fff','#1296ff',spring(.05,lt),.02);
   const n=para('How to mine gold',520,64,'#fff',960,1.15,ss(.2,.5,lt));para('smarter, safer & cleaner.',520+n*74,64,'#FFE45C',960,1.15,ss(.35,.65,lt));
   [['flask','Research'],['hat','Safety'],['leaf','Cleaner'],['up','More gold']].forEach(([ic,l],i)=>{const x=W/2+(i%2?1:-1)*215,y=860+Math.floor(i/2)*230,k=spring(.7+i*.2,lt,.5);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.roundRect(-186,-96,380,200,40);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-190,-100,380,200,40);g.fill();icon2(ic,-100,0,110,'#1296ff');txt(l,55,0,44,'#0b2b4a',{maxW:230});g.restore()});return}
 if(id==='aurikx'){const a=ss(.05,.4,lt);txt('SOMETHING BIG',W/2,410,80,'#fff',{alpha:a,ls:4});txt('IS COMING IN 2027',W/2,500,56,'#E8B23A',{alpha:ss(.2,.55,lt),ls:3});
   const f=lt>.85?Math.exp(-(lt-.85)*5):0;if(f>.01){const rg=g.createRadialGradient(W/2,865,0,W/2,865,700);rg.addColorStop(0,`rgba(255,230,160,${.9*f})`);rg.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=rg;g.fillRect(0,0,W,H)}
   burst(W/2,865,lt,.85,'#E8B23A',20,60,420);
   txt('AURIK X',W/2,1150,150,'#E8B23A',{scale:.7+.3*spring(1.3,lt,.5),alpha:ss(1.3,1.5,lt),stroke:'#000',sw:10,ls:10});
   txt('The gold simulator · coming 2027',W/2,1232,40,'#fff',{font:'OF',alpha:ss(1.8,2.1,lt)});return}
 if(id==='share'){const k=spring(.05,lt,.6);g.save();g.translate(W/2,730);g.scale(k*.93,k*.93);g.rotate(-.02);
   g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.roundRect(-424,-406,860,840,46);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-430,-414,860,840,46);g.fill();
   txt('GOLD’S 2026 PERSONALITY',0,-350,34,'#7a2bff',{ls:2});g.fillStyle='#FFD23A';g.fillRect(-430,-300,860,130);txt('THE ROLLERCOASTER',0,-234,76,'#121211',{maxW:800});
   g.lineWidth=10;g.strokeStyle='#ff2e93';g.lineCap='round';g.beginPath();const kk=eo((lt-.3)/1.2);for(let i=0;i<=80*kk;i++){const x=-380+i*9.5,y=-60-Math.sin(i/80*Math.PI*1.3+.3)*70+i*.9;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
   [['TOP MONTH','January'],['TOP FAN','Poland'],['RECORD','≈ $180/g'],['BREAKOUT','AI']].forEach(([a,b],i)=>{const x=(i%2?1:-1)*210,y=120+Math.floor(i/2)*170,p=pop(.5+i*.2,.9+i*.2,lt);if(p<=0)return;g.save();g.translate(x,y);g.scale(p,p);
     g.fillStyle='#f4efff';g.beginPath();g.roundRect(-190,-68,380,136,26);g.fill();txt(a,0,-28,26,'#7a2bff',{font:'AR'});txt(b,0,18,52,'#121211',{maxW:340});g.restore()});
   txt('AURIK PRIME · GOLD 2026 WRAPPED',0,380,24,'#999',{font:'AR'});g.restore();
   txt('Send this to a miner',W/2,1215,50,'#fff',{alpha:ss(1.6,1.9,lt)});return}
 if(id==='cta'){txt('FOLLOW AURIK PRIME',W/2,410,72,'#121211',{scale:spring(.05,lt,.5)});txt('We have big plans for 2027',W/2,500,48,'#121211',{font:'OF',alpha:ss(.3,.6,lt)});
   const fp=spring(.5,lt,.5),done=lt>1.35;if(fp>0){g.save();g.translate(W/2,700);const press=1-.08*Math.exp(-Math.pow((lt-1.3)*12,2));g.scale(fp*press,fp*press);const w=done?480:380;g.fillStyle=done?'#121211':'#fff';g.beginPath();g.roundRect(-w/2,-66,w,132,66);g.fill();g.fillStyle=done?'#FFD23A':'#121211';g.font='60px AB';g.textAlign='center';g.textBaseline='middle';g.fillText(done?'✓ Following':'+ Follow',0,4);g.restore()}
   if(lt>1.15&&lt<1.8){const k=(lt-1.15)/.65;g.globalAlpha=cl(1-k);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(W/2+60,720,20+k*110,0,7);g.stroke();g.globalAlpha=1}
   const bk=spring(1.5,lt,.5);if(bk>0){g.save();g.translate(W/2,910);g.scale(bk,bk);g.rotate(Math.sin(lt*16)*.25*Math.exp(-Math.max(0,lt-1.6)*2.5));icon2('bell',0,0,150,'#121211');g.restore()}
   txt('Sign up for updates',W/2,1050,66,'#121211',{alpha:ss(1.7,2,lt)});pill('link in bio',W/2,1150,40,'#121211','#FFD23A',pop(1.95,2.3,lt),-.03);return}
}

// ---------------- frame ----------------
function bgCard(c,lt,t){if(c.id==='poland'){g.fillStyle='#fff';g.fillRect(0,0,W,H*.5);g.fillStyle='#DC143C';g.fillRect(0,H*.5,W,H*.5);
   const bp=Math.exp(-((t%BEAT)/BEAT)*5);g.strokeStyle=`rgba(0,0,0,${.05+bp*.03})`;g.lineWidth=2;for(let k=1;k<12;k++){g.beginPath();g.arc(W*.85,H*.2,k*50,0,7);g.stroke()}return}
 bg(c,lt,t);
 if(c.id==='ghana'){g.save();g.globalAlpha=.22;g.fillStyle='#FCD116';g.save();g.translate(W/2,H*.5);g.rotate(-.35);g.fillRect(-W,-110,W*2,220);g.restore();g.restore()}
 if(c.id==='peru'){g.save();g.globalAlpha=.12;g.fillStyle='#fff';g.fillRect(W/3,0,W/3,H);g.restore()}
 if(c.id==='usa'){g.save();g.globalAlpha=.08;g.fillStyle='#fff';for(let i=0;i<13;i+=2)g.fillRect(0,i*H/13,W,H/26);g.restore()}
 if(c.id==='china'||c.id==='australia'){g.save();g.fillStyle=c.id==='china'?'rgba(255,222,0,.18)':'rgba(255,255,255,.18)';for(let i=0;i<14;i++){let s=i*977;const x=(i*.618%1)*W,y=320+((i*.382)%1)*1300;g.save();g.translate(x,y);g.rotate(t*.3+i);starPath(g,0,0,26+i%3*10,11+i%3*4);g.fill();g.restore()}g.restore()}}
function drawCard(i,lt,t){const c=C[i];
 if(c.id==='end'){g.fillStyle='#141311';g.fillRect(0,0,W,H);endCard(g,W,H,logo,lt,{top:'HAPPY 2027',line:'Here’s to a golden 2027'});return}
 bgCard(c,lt,t);if(!['cover','aurikx','quiz','poland','share'].includes(c.id)&&!CTRY[c.id])confetti(c,lt,14,i+3);if(c.id==='share')confetti(c,lt,20,i+3);
 if(c.id==='aurikx'){for(let k=0;k<40;k++){const x=(k*.618%1)*W,y=((k*173+t*90*(1+k%3))%1600)+300;g.globalAlpha=.6*Math.sin(t*2+k)**2;g.fillStyle='#E8B23A';g.beginPath();g.arc(x,y,2+k%3,0,7);g.fill()}g.globalAlpha=1}
 const im=render3D(c.id,lt);if(im)g.drawImage(im,0,0);
 fg(c,lt,t);bars(i,lt,c)}
function cardAt(t){for(let k=0;k<C.length;k++){if(t<C[k].t0+C[k].d)return k}return C.length-1}
window.frame=t=>{t=Math.min(t,TOTAL-1e-3);const i=cardAt(t),lt=t-C[i].t0;
 if(i>0&&lt<TR){drawCard(i-1,C[i-1].d+lt,t);const k=eo(lt/TR);g.save();g.beginPath();g.arc(W/2,H*.52,k*1250+1,0,7);g.clip();drawCard(i,lt,t);g.restore()}
 else drawCard(i,lt,t);
 if(window.GUIDES){g.strokeStyle='red';g.lineWidth=2;for(const y of[270,1248]){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}for(const x of[65,1015]){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}}
 return out.toDataURL('image/jpeg',.92)};
Promise.all([document.fonts.load('40px AB'),document.fonts.load('600 40px OF'),document.fonts.load('700 40px AR'),new Promise(r=>logo.complete?r():logo.onload=r)]).then(()=>{window.READY=1});
