// Gold 2026 Wrapped: year-in-review story cards (music + sound effects, no voice).
import * as T from 'three';
import {endCard,SAFE,END_SECONDS} from './endcard.js';
const LAND=await (await fetch('node_modules/world-atlas/land-110m.json')).json(),CNT=await (await fetch('node_modules/world-atlas/countries-110m.json')).json();
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const eo=x=>1-Math.pow(1-cl(x),3);
const pop=(a,b,x)=>{const t=cl((x-a)/(b-a));if(t<=0)return 0;if(t>=1)return 1;return 1-Math.cos(t*Math.PI*2.2)*Math.exp(-t*5.5)*(1-t)*1.1-(1-t)*(1-t)*.0};
const spring=(a,x,dur=.55)=>{const t=(x-a)/dur;if(t<=0)return 0;if(t>=1.6)return 1;return 1-Math.exp(-t*6)*Math.cos(t*9)};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const BEAT=.5; // 120 BPM

// ---------------- cards ----------------
const C=[
 {id:'cover',d:2.5,a:'#121211',b:'#2a2214',ink:'#fff',acc:'#E8B23A'},
 {id:'intro',d:3,a:'#063b46',b:'#10b981',ink:'#fff',acc:'#FFD23A'},
 {id:'record',d:3,a:'#ff2e93',b:'#ff8a00',ink:'#fff',acc:'#FFE45C'},
 {id:'fall',d:3,a:'#2f5bff',b:'#8a2be2',ink:'#fff',acc:'#7CF7FF'},
 {id:'year',d:2.5,a:'#ff5e5b',b:'#ffc93c',ink:'#121211',acc:'#fff'},
 {id:'buying',d:3,a:'#b6f23a',b:'#0fb9b1',ink:'#0b2420',acc:'#fff'},
 {id:'banks',d:3,a:'#4a1fff',b:'#ff4fc3',ink:'#fff',acc:'#FFD23A'},
 {id:'podium',d:3,a:'#ff6b1a',b:'#e8173a',ink:'#fff',acc:'#FFE45C'},
 {id:'africa',d:3,a:'#0a4d30',b:'#1f9d55',ink:'#fff',acc:'#FFC22E'},
 {id:'mission',d:3.5,a:'#1296ff',b:'#34e0a1',ink:'#fff',acc:'#FFE45C'},
 {id:'aurikx',d:3.5,a:'#050505',b:'#1a1408',ink:'#fff',acc:'#E8B23A'},
 {id:'cta',d:3,a:'#ffcc33',b:'#ff8f1f',ink:'#121211',acc:'#121211'},
 {id:'end',d:END_SECONDS,a:'#141311',b:'#141311',ink:'#fff',acc:'#E8B23A'},
];
let acc0=0;for(const c of C){c.t0=acc0;acc0+=c.d}
const TOTAL=acc0;window.TOTAL=TOTAL;window.CARDS=C.map(c=>[c.id,c.t0,c.d]);
const TR=.32;

// ---------------- 3D ----------------
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.setClearColor(0x000000,0);
R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
const S=new T.Scene();const cam=new T.PerspectiveCamera(32,W/H,.1,200);cam.position.set(0,0,30);cam.lookAt(0,0,0);
S.add(new T.HemisphereLight(0xffffff,0x553322,1.6));const key=new T.DirectionalLight(0xffffff,2.6);key.position.set(6,10,14);S.add(key);const rim=new T.DirectionalLight(0xffe2a0,1.6);rim.position.set(-10,-4,6);S.add(rim);
// simple environment for metal shine
{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,128);q.addColorStop(0,'#fff8e6');q.addColorStop(.45,'#c99a45');q.addColorStop(.55,'#3a2a14');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,256,128);
 for(let i=0;i<8;i++){x.fillStyle='rgba(255,255,255,.9)';x.fillRect(i*34+6,18,10,30)}const tx=new T.CanvasTexture(c);tx.mapping=T.EquirectangularReflectionMapping;tx.colorSpace=T.SRGBColorSpace;S.environment=tx}
const GOLD=new T.MeshStandardMaterial({color:0xf3c04a,metalness:1,roughness:.22});
const GOLD2=new T.MeshStandardMaterial({color:0xffd56b,metalness:.9,roughness:.3});
// gold bar geometry (trapezoid ingot)
function ingotGeo(){const s=new T.Shape();s.moveTo(-1,-.42);s.lineTo(1,-.42);s.lineTo(.82,.42);s.lineTo(-.82,.42);s.closePath();const geo=new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});geo.translate(0,0,-.45);return geo}
const IG=ingotGeo();
const groups={};const grp=id=>{const gr=new T.Group();gr.visible=false;S.add(gr);groups[id]=gr;return gr};
// cover: fan of bars
{const gr=grp('cover');for(let i=0;i<6;i++){const m=new T.Mesh(IG,GOLD);m.userData.i=i;gr.add(m)}}
// coins
const coinGeo=new T.CylinderGeometry(.9,.9,.16,48);
{const gr=grp('record');for(let i=0;i<9;i++){const m=new T.Mesh(coinGeo,GOLD2);m.userData={x:(rnd()-.5)*12,s:.6+rnd()*.7,d:rnd()*1.2,r:rnd()*6};gr.add(m)}}
// globe
const globe=new T.Group();
{const land=topojson.feature(LAND,LAND.objects.land);const cnt=topojson.feature(CNT,CNT.objects.countries);
 const c=document.createElement('canvas');c.width=1440;c.height=720;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1440,720);
 const draw=(geom,col)=>{x.fillStyle=col;const polys=geom.type==='Polygon'?[geom.coordinates]:geom.coordinates;for(const p of polys){x.beginPath();for(const ring of p){ring.forEach(([lo,la],k)=>{const X=(lo+180)*4,Y=(90-la)*4;k?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath()}x.fill('evenodd')}};
 for(const f of land.features)draw(f.geometry,'#ff0000');
 for(const f of cnt.features){if(!f.geometry)continue;let sx=0,sy=0,n=0;const walk=a=>{if(typeof a[0]==='number'){sx+=a[0];sy+=a[1];n++}else a.forEach(walk)};walk(f.geometry.coordinates);const lo=sx/n,la=sy/n;
   const af=lo>-20&&lo<53&&la>-36&&la<38&&!(lo>33.5&&la>12.5)&&!(lo<-20);if(af)draw(f.geometry,'#00ff00')}
 const d=x.getImageData(0,0,1440,720).data;const N=9000,pos=[],col=[],isAf=[];
 for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963;const X=Math.cos(th)*r,Z=Math.sin(th)*r;const la=Math.asin(y)*180/Math.PI,lo=Math.atan2(X,Z)*180/Math.PI;
   const px=Math.floor((lo+180)*4)%1440,py=Math.min(719,Math.floor((90-la)*4)),o=(py*1440+px)*4;if(d[o]>100||d[o+1]>100){pos.push(X*8,y*8,Z*8);isAf.push(d[o+1]>100?1:0)}}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));const cols=new Float32Array(pos.length);geo.setAttribute('color',new T.BufferAttribute(cols,3));geo.userData.isAf=isAf;
 const sp=document.createElement('canvas');sp.width=sp.height=64;{const q=sp.getContext('2d'),gr=q.createRadialGradient(32,32,0,32,32,30);gr.addColorStop(0,'#fff');gr.addColorStop(.55,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.beginPath();q.arc(32,32,30,0,7);q.fill()}
 const pts=new T.Points(geo,new T.PointsMaterial({size:.2,map:new T.CanvasTexture(sp),vertexColors:true,transparent:true,depthWrite:false,alphaTest:.2}));globe.add(pts);globe.userData.pts=pts;
 const core=new T.Mesh(new T.SphereGeometry(7.9,64,48),new T.MeshStandardMaterial({color:0x0a2530,roughness:.8,metalness:.1,transparent:true,opacity:.92}));globe.add(core);globe.userData.core=core;
 const halo=new T.Mesh(new T.SphereGeometry(8.5,48,32),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.07,side:T.BackSide}));globe.add(halo);}
S.add(globe);globe.visible=false;
const setGlobeColors=(base,af,afOn)=>{const geo=globe.userData.pts.geometry,c=geo.attributes.color,isAf=geo.userData.isAf,A=new T.Color(base),B=new T.Color(af);for(let i=0;i<isAf.length;i++){const k=isAf[i]?afOn:0;c.setXYZ(i,mix(A.r,B.r,k),mix(A.g,B.g,k),mix(A.b,B.b,k))}c.needsUpdate=true};
const ll=(la,lo,r=8)=>{la*=Math.PI/180;lo*=Math.PI/180;return new T.Vector3(Math.sin(lo)*Math.cos(la)*r,Math.sin(la)*r,Math.cos(lo)*Math.cos(la)*r)};
// stacking bars
{const gr=grp('buying');const L=[[ -2.1,0],[0,0],[2.1,0],[-3.15,1],[-1.05,1],[1.05,1],[3.15,1]];const rows=[[-3.15,0],[-1.05,0],[1.05,0],[3.15,0],[-2.1,1],[0,1],[2.1,1],[-1.05,2],[1.05,2],[0,3]];rows.forEach(([x,r],i)=>{const m=new T.Mesh(IG,GOLD);m.userData={x,r,i};gr.add(m)})}
// bank
{const gr=grp('banks');const W2=new T.MeshStandardMaterial({color:0xfff4e0,roughness:.5,metalness:.05});
 const base=new T.Mesh(new T.BoxGeometry(9,.7,3.2),W2);base.position.y=-3.4;gr.add(base);const st=new T.Mesh(new T.BoxGeometry(9.8,.4,3.6),W2);st.position.y=-3.9;gr.add(st);
 for(let i=0;i<5;i++){const c=new T.Mesh(new T.CylinderGeometry(.34,.38,4.6,20),W2);c.position.set(-3.4+i*1.7,-.8,0);gr.add(c)}
 const top=new T.Mesh(new T.BoxGeometry(9.4,.6,3.4),W2);top.position.y=1.75;gr.add(top);
 const tri=new T.Shape();tri.moveTo(-4.9,0);tri.lineTo(4.9,0);tri.lineTo(0,1.7);tri.closePath();const pg=new T.ExtrudeGeometry(tri,{depth:3.2,bevelEnabled:false});pg.translate(0,0,-1.6);const ped=new T.Mesh(pg,GOLD);ped.position.y=2.05;gr.add(ped);
 for(let i=0;i<6;i++){const m=new T.Mesh(IG,GOLD);m.scale.setScalar(.55);m.userData={fly:i};gr.add(m)}}
// podium
{const gr=grp('podium');const P=new T.MeshStandardMaterial({color:0xfff3e6,roughness:.45});const GP=new T.MeshStandardMaterial({color:0xf3c04a,metalness:.85,roughness:.28});
 [[-3.4,3.2,2],[0,4.6,1],[3.4,2.2,3]].forEach(([x,h,r])=>{const m=new T.Mesh(new T.BoxGeometry(3.1,h,2.6),r===1?GP:P);m.userData={x,h,r};gr.add(m)})}
// aurik x bars
{const gr=grp('aurikx');for(let i=0;i<2;i++){const m=new T.Mesh(IG,GOLD);m.scale.set(3.4,1.05,1.05);m.userData.i=i;gr.add(m)}}

function render3D(id,lt,d){for(const k in groups)groups[k].visible=false;globe.visible=false;
 cam.position.set(0,0,30);cam.lookAt(0,0,0);cam.clearViewOffset();
 const gr=groups[id];let any=false;
 if(id==='cover'){gr.visible=any=true;gr.children.forEach((m,i)=>{const a=-.9+i*.36+Math.sin(lt*1.2)*.05;m.position.set(Math.sin(a)*7.2,-5.6+Math.cos(a)*1.2-Math.abs(i-2.5)*.35,-4+i*.1);m.rotation.set(.5,lt*.6+i,a*.6);m.scale.setScalar(1.35)})}
 if(id==='record'){gr.visible=any=true;gr.children.forEach(m=>{const u=m.userData,k=lt-u.d;m.visible=k>0;m.position.set(u.x,-13+k*9.5-k*k*1.4,-4);m.rotation.set(1.2+k*3,k*u.r,0);m.scale.setScalar(u.s)})}
 if(id==='intro'||id==='africa'){globe.visible=any=true;const k=ss(0,.6,lt);
   if(id==='intro'){globe.position.set(0,1.75,0);globe.rotation.set(.35,-1.2+lt*.7,0);setGlobeColors('#d9fff2','#FFD23A',ss(.4,1.2,lt)*.9);globe.userData.core.material.color.set(0x06303a)}
   else{globe.position.set(0,-.2,0);const ry=mix(1.4,-.42,eo(lt/1.4));globe.rotation.set(-.05,ry,0);setGlobeColors('#9fd9b4','#FFC22E',ss(.6,1.3,lt));globe.userData.core.material.color.set(0x07311e)}
   globe.scale.setScalar((id==='intro'?.44:.36)*(.7+.3*spring(0,lt)))}
 if(id==='buying'){gr.visible=any=true;gr.position.set(0,-2.15,0);gr.scale.setScalar(.82);gr.rotation.set(.32,Math.sin(lt*.8)*.25,0);gr.children.forEach(m=>{const u=m.userData,s=.35+u.i*.11,k=lt-s;const y=u.r*.98;m.position.set(u.x,k<0?30:y+Math.max(0,(1-spring(0,k,.5))*9),0);m.visible=k>0;m.rotation.set(0,0,0)})}
 if(id==='banks'){gr.visible=any=true;const e=spring(0,lt,.6);gr.position.set(0,-1.95,0);gr.scale.setScalar(.5*e);gr.rotation.set(.18,-.35+Math.sin(lt*.7)*.15,0);
   gr.children.forEach(m=>{if(m.userData.fly==null)return;const i=m.userData.fly,k=cl((lt-.6-i*.22)/.7);m.visible=k>0&&k<1;const a=i*1.1;m.position.set(Math.cos(a)*9*(1-k),9*(1-k)+.5*k,Math.sin(a)*3*(1-k)+1.8*k);m.rotation.set(k*4,a,k*2)})}
 if(id==='podium'){gr.visible=any=true;gr.position.set(0,-4.7,0);gr.scale.setScalar(.86);gr.rotation.set(.28,Math.sin(lt*.6)*.18,0);gr.children.forEach(m=>{const u=m.userData,k=spring(.15+[0,.5,0,.3][u.r]*.9,lt,.55);const h=u.h*Math.max(.001,k);m.scale.y=Math.max(.001,k);m.position.set(u.x,h/2,0)})}
 if(id==='aurikx'){gr.visible=any=true;gr.position.set(0,.85,0);gr.scale.setScalar(.7);const k=spring(.5,lt,.5);gr.children.forEach((m,i)=>{const s=i?1:-1;const fly=1-cl((lt-.3)/.55);m.position.set(s*14*eo(fly),s*6*eo(fly),0);m.rotation.set(.15+Math.sin(lt)*.06,lt*.25,s*(Math.PI/4)+s*fly*1.2);m.visible=lt>.3})}
 if(!any)return null;R.render(S,cam);return R.domElement}
const proj=(v)=>{const p=v.clone().project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H,p.z]};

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
const logo=new Image();logo.src='logo.png';
const MONTHS=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
function fg(c,lt,t){const id=c.id,ink=c.ink;
 if(id==='cover'){ // brand colours only; fully visible at frame 0
   g.save();for(let i=0;i<5;i++){const y=380+i*300+Math.sin(t*1.5+i)*20;g.globalAlpha=.16;g.fillStyle='#E8B23A';g.beginPath();g.moveTo(-50,y);g.lineTo(W+50,y-220);g.lineTo(W+50,y-160);g.lineTo(-50,y+60);g.fill()}g.restore();
   pill('AURIK PRIME',W/2,360,40,'#E8B23A','#121211',1);
   txt('GOLD',W/2,545,210,'#FFFFFF',{stroke:'#121211',sw:16});
   txt('2026',W/2,770,280,'#E8B23A',{stroke:'#121211',sw:18});
   g.fillStyle='#E8B23A';g.save();g.translate(W/2,975);g.rotate(-.04);g.fillRect(-470,-78,940,156);g.restore();txt('WRAPPED',W/2,975,142,'#121211',{rot:-.04});
   txt('The year in gold',W/2,1125,48,'#FFFFFF',{font:'OF',alpha:.95});
   for(let i=0;i<30;i++){const x=(i*.618%1)*W,y=((i*211+t*120*(1+i%3))%1500)+300;g.globalAlpha=.5*Math.sin(t*3+i)**2;g.fillStyle='#F0C040';g.beginPath();g.arc(x,y,2+i%3,0,7);g.fill()}g.globalAlpha=1;return}
 if(id==='intro'){pill('AURIK PRIME · 2026',W/2,400,40,'#FFD23A','#063b46',spring(.05,lt));
   // pins on gold regions
   const pins=[[35,105],[60,95],[-25,133],[6,-1],[-26,28],[13,-2],[45,-75],[-10,-75],[60,-110],[-6,35]];pins.forEach(([la,lo],i)=>{const v=ll(la,lo,8.05).applyEuler(globe.rotation).multiplyScalar(globe.scale.x).add(globe.position);const [x,y,z]=proj(v);const facing=v.clone().sub(globe.position).z>0;if(!facing)return;const k=pop(.5+i*.12,.9+i*.12,lt);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);const pr=(lt*1.6+i*.3)%1;g.strokeStyle='rgba(255,210,58,'+(1-pr)+')';g.lineWidth=4;g.beginPath();g.arc(0,0,14+pr*36,0,7);g.stroke();g.fillStyle='#FFD23A';g.beginPath();g.arc(0,0,13,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,5,0,7);g.fill();g.restore()});
   const k=ss(.5,.9,lt);para('We followed gold',1120,80,'#fff',900,1.15,k);para('across the world in 2026.',1205,58,'#FFD23A',900,1.15,ss(.7,1.1,lt),'OF');return}
 if(id==='record'){pill('HIGHEST PRICE EVER',W/2,400,42,'#fff','#ff2e93',spring(.05,lt),-.03);
   const r=chart([.05,.12,.1,.22,.2,.35,.42,.38,.55,.7,.66,.86,1],lt,.2,1.2,'#FFE45C','rgba(255,228,92,.9)',110,880,860,300,16);if(r)burst(r.tip[0],r.tip[1],lt,1.4,'#FFE45C',16);
   bigNum('$'+fmt(count(4300,5602,lt,.25,1.15)),620,230,c,lt,.2);txt('per ounce',W/2,770,52,'#fff',{font:'OF',alpha:ss(.5,.8,lt)});
   pill('29 JAN 2026',W/2+250,480,40,'#121211','#FFE45C',pop(1.35,1.75,lt),.08);src('Spot gold, all-time intraday high',c,lt);return}
 if(id==='fall'){pill('BIGGEST FALL',W/2,400,44,'#7CF7FF','#1c1a6b',spring(.05,lt),.03);
   bigNum('–'+Math.round(count(0,35,lt,.3,1.1))+'%',620,300,c,lt,.2);txt('from the January high to the November low',W/2,790,40,'#fff',{font:'OF',alpha:ss(.5,.8,lt),maxW:920});
   const r=chart([1,.92,.95,.7,.75,.6,.66,.5,.42,.3,.12,.2],lt,.35,1.4,'#7CF7FF','rgba(124,247,255,.9)',110,880,860,300,14);
   if(r){txt('JAN',r.P[0][0]+10,r.P[0][1]-44,30,'#fff',{font:'AR',alpha:ss(.4,.6,lt)});if(lt>1.6)txt('NOV',r.P[10][0],r.P[10][1]+48,30,'#fff',{font:'AR',alpha:ss(1.6,1.8,lt)})}
   src('Spot gold, high to low',c,lt);return}
 if(id==='year'){pill('2026 OVERALL',W/2,400,44,'#121211','#ffc93c',spring(.05,lt),-.02);
   // calendar flip
   const m=Math.min(11,Math.floor(eo((lt-.1)/1.2)*12));g.save();g.translate(W/2,660);g.rotate(-.05);g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.roundRect(-150,-150,310,320,34);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-160,-160,320,320,34);g.fill();g.fillStyle='#121211';g.beginPath();g.roundRect(-160,-160,320,96,[34,34,0,0]);g.fill();
   txt(MONTHS[m],0,-112,60,'#ffc93c');txt(m===11?'18':String(1+((m*7)%28)),0,40,150,'#121211');g.restore();
   bigNum('–'+Math.round(count(0,15,lt,.9,.8))+'%',1000,260,c,lt,.85);txt('by 18 December',W/2,1130,46,'#121211',{font:'OF',alpha:ss(1.1,1.4,lt)});src('Spot gold, change in 2026',c,lt);return}
 if(id==='buying'){pill('BUT THE WORLD KEPT BUYING',W/2,400,40,'#0b2420','#b6f23a',spring(.05,lt),.02);
   bigNum(fmt(count(0,3881,lt,.3,1.2))+' t',560,200,c,lt,.2);txt('of gold bought, January to September',W/2,690,42,'#0b2420',{font:'OF',alpha:ss(.5,.8,lt)});
   pill('ALMOST A RECORD',W/2+230,800,40,'#fff','#0b2420',pop(1.6,2,lt),.06);src('Source: World Gold Council',c,lt,745);return}
 if(id==='banks'){pill('CENTRAL BANKS BOUGHT',W/2,400,42,'#FFD23A','#3a13c7',spring(.05,lt),-.03);
   bigNum(fmt(count(0,675,lt,.3,1.1))+' t',580,240,c,lt,.2);txt('January to September · 6% more than 2025',W/2,715,40,'#fff',{font:'OF',alpha:ss(.5,.8,lt),maxW:900});src('Source: World Gold Council',c,lt,775);return}
 if(id==='podium'){pill('TOP GOLD MINERS',W/2,400,44,'#121211','#FFE45C',spring(.05,lt),.03);
   const gr=groups.podium;gr.updateMatrixWorld(true);gr.children.forEach(m=>{const u=m.userData;const top=new T.Vector3(0,u.h*m.scale.y/2,0).applyMatrix4(m.matrixWorld);const mid=new T.Vector3(0,0,1.31).applyMatrix4(m.matrixWorld);const [x,y]=proj(top),[mx,my]=proj(mid);const k=pop(.55+[0,.5,0,.3][u.r]*.9,.95+[0,.5,0,.3][u.r]*.9,lt);
     txt(['','CHINA','RUSSIA','AUSTRALIA'][u.r],x,y-52,52,'#fff',{scale:k,stroke:'rgba(0,0,0,.25)',sw:10,maxW:300});txt(String(u.r),mx,my,120,u.r===1?'#121211':'#e8173a',{scale:k})});
   txt('Biggest gold-mining countries',W/2,520,44,'#fff',{font:'OF',alpha:ss(.3,.6,lt)});src('Latest full-year data (2025) · Source: USGS',c,lt,580);return}
 if(id==='africa'){pill('AFRICA MINES',W/2,400,44,'#FFC22E','#0a4d30',spring(.05,lt),-.03);
   bigNum('1 in 4',545,200,c,lt,.6);txt('ounces of the world’s mined gold',W/2,665,46,'#fff',{font:'OF',alpha:ss(.8,1.1,lt),maxW:920});src('Nearly a quarter of world mine production',c,lt,725);return}
 if(id==='mission'){pill('OUR 2027 MISSION',W/2,400,44,'#fff','#1296ff',spring(.05,lt),.03);
   const n=para('Researching how to mine gold',520,56,'#fff',960,1.15,ss(.2,.5,lt));para('smarter, safer and cleaner.',520+n*66,60,'#FFE45C',920,1.15,ss(.35,.65,lt));
   [['flask','Research'],['hat','Safety'],['leaf','Cleaner'],['up','More gold']].forEach(([ic,l],i)=>{const x=W/2+(i%2?1:-1)*215,y=820+Math.floor(i/2)*230,k=spring(.7+i*.2,lt,.5);if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.rotate((i%2?1:-1)*.03);g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.roundRect(-186,-96,380,200,40);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-190,-100,380,200,40);g.fill();icon(ic,-100,0,110,'#1296ff');txt(l,55,0,44,'#0b2b4a',{maxW:230});g.restore()});
   return}
 if(id==='aurikx'){const a=ss(.05,.4,lt);txt('SOMETHING BIG',W/2,410,80,'#fff',{alpha:a,ls:4});txt('IS COMING IN 2027',W/2,500,56,'#E8B23A',{alpha:ss(.2,.55,lt),ls:3});
   // flash when the bars cross
   const f=Math.exp(-Math.max(0,lt-.85)*5)*(lt>.85?1:0);if(f>.01){const rg=g.createRadialGradient(W/2,865,0,W/2,865,700);rg.addColorStop(0,`rgba(255,230,160,${.9*f})`);rg.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=rg;g.fillRect(0,0,W,H)}
   burst(W/2,865,lt,.85,'#E8B23A',20,60,420);
   const L='AURIK X';for(let i=0;i<L.length;i++){}
   txt('AURIK X',W/2,1150,150,'#E8B23A',{scale:.7+.3*spring(1.3,lt,.5),alpha:ss(1.3,1.5,lt),stroke:'#000',sw:10,ls:10});
   txt('The gold simulator · coming 2027',W/2,1232,40,'#fff',{font:'OF',alpha:ss(1.8,2.1,lt)});return}
 if(id==='cta'){txt('FOLLOW AURIK PRIME',W/2,410,72,'#121211',{scale:spring(.05,lt,.5)});txt('We have big plans for 2027',W/2,500,48,'#121211',{font:'OF',alpha:ss(.3,.6,lt)});
   const fp=spring(.5,lt,.5),done=lt>1.35;if(fp>0){g.save();g.translate(W/2,700);const press=1-.08*Math.exp(-Math.pow((lt-1.3)*12,2));g.scale(fp*press,fp*press);const w=done?480:380;g.fillStyle=done?'#121211':'#fff';g.beginPath();g.roundRect(-w/2,-66,w,132,66);g.fill();g.fillStyle=done?'#FFD23A':'#121211';g.font='60px AB';g.textAlign='center';g.textBaseline='middle';g.fillText(done?'✓ Following':'+ Follow',0,4);g.restore()}
   if(lt>1.15&&lt<1.8){const k=(lt-1.15)/.65;g.globalAlpha=cl(1-k);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(W/2+60,720,20+k*110,0,7);g.stroke();g.globalAlpha=1}
   const bk=spring(1.5,lt,.5);if(bk>0){g.save();g.translate(W/2,910);g.scale(bk,bk);g.rotate(Math.sin(lt*16)*.25*Math.exp(-Math.max(0,lt-1.6)*2.5));icon('bell',0,0,150,'#121211');g.restore()}
   txt('Sign up for updates',W/2,1050,66,'#121211',{alpha:ss(1.7,2,lt)});pill('link in bio',W/2,1150,40,'#121211','#FFD23A',pop(1.95,2.3,lt),-.03);return}
}

// ---------------- frame ----------------
function drawCard(i,lt,t){const c=C[i];
 if(c.id==='end'){g.fillStyle='#141311';g.fillRect(0,0,W,H);endCard(g,W,H,logo,lt,{top:'HAPPY 2027',line:'Here’s to a golden 2027'});return}
 bg(c,lt,t);if(c.id!=='cover'&&c.id!=='aurikx')confetti(c,lt,14,i+3);
 if(c.id==='aurikx'){for(let k=0;k<40;k++){const x=(k*.618%1)*W,y=((k*173+t*90*(1+k%3))%1600)+300;g.globalAlpha=.6*Math.sin(t*2+k)**2;g.fillStyle='#E8B23A';g.beginPath();g.arc(x,y,2+k%3,0,7);g.fill()}g.globalAlpha=1}
 const im=render3D(c.id,lt,c.d);if(im)g.drawImage(im,0,0);
 fg(c,lt,t);bars(i,lt,c)}
function cardAt(t){let i=C.length-1;for(let k=0;k<C.length;k++){if(t<C[k].t0+C[k].d){i=k;break}}return i}
window.frame=t=>{t=Math.min(t,TOTAL-1e-3);const i=cardAt(t),lt=t-C[i].t0;
 if(i>0&&lt<TR){ // previous card underneath, new card revealed with an expanding circle (story-style pop)
   drawCard(i-1,C[i-1].d+lt,t);const k=eo(lt/TR);g.save();g.beginPath();g.arc(W/2,H*.52,k*1250+1,0,7);g.clip();drawCard(i,lt,t);g.restore()}
 else drawCard(i,lt,t);
 if(window.GUIDES){g.strokeStyle='red';g.lineWidth=2;for(const y of[270,1248]){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}for(const x of[65,1015]){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}}
 return out.toDataURL('image/jpeg',.92)};
Promise.all([document.fonts.load('40px AB'),document.fonts.load('600 40px OF'),document.fonts.load('700 40px AR'),new Promise(r=>logo.complete?r():logo.onload=r)]).then(()=>{window.READY=1});
