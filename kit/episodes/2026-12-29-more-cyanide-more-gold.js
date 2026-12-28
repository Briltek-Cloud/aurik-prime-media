// Aurik Prime · Leach tank part 2 · Does more cyanide mean more gold?
// Set at Aurik Prime Farm: the processing plant (cut-away leach tank, detox tank, walkway), the white lab
// (dose-response board, bottle-roll leach test), the stream and paddocks, and the micro world
// (weak cyanide dissolving gold; copper minerals eating cyanide).
import * as T from 'three';
import {endCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const {add,M,P,B,box,ss,cl,mix,rnd}=F;
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:40});
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-22,right:22,top:20,bottom:-20});sun.position.set(-10,24,18);
F.reseed(47);
const CAP=await (await fetch('cap.json')).json();
// ---------- world
F.ground(S,{size:260});
const mt=F.mountains(S,{z:-80,fallX:10});
add(S,box(34,.12,13),M(0xc9c4b8),4,.06,-1).castShadow=false; // concrete pad
for(const[w,d,x,z]of[[34,.35,4,5.4],[34,.35,4,-7.4],[.35,13,-12.9,-1],[.35,13,20.9,-1]])add(S,F.rbox(w,.6,d,.06),M(0xb9b4a8),x,.3,z);
const tk=F.leachTank(S,0,0,{r:3,h:5,level:4.3});
for(const x of[-7.2,7.2])F.steelTank(S,x,0);
const detox=F.steelTank(S,15.5,0,{r:2.6,h:4.4});
// tailings pipe from the tank row to the detox tank
{const pm=P(0x3d6f8e,{metalness:.4});const p1=add(S,new T.CylinderGeometry(.18,.18,12,12),pm,7.8,1.2,3.4);p1.rotation.z=Math.PI/2;add(S,new T.CylinderGeometry(.18,.18,2.2,12),pm,13.8,1.2,2.3).rotation.x=Math.PI/2}
add(S,box(26,.15,1),M(0x8a949c),3.6,5.3,-3.6);F.rail(S,[[-9.4,-4.1],[16.6,-4.1]],5.38);F.rail(S,[[-9.4,-3.1],[16.6,-3.1]],5.38);
for(const x of[-9,3.6,16.2])add(S,new T.CylinderGeometry(.1,.1,5.3,8),M(0x8a949c),x,2.65,-3.6);
F.silo(S,24,-3);F.silo(S,27.5,-.5,{r:1.4,h:6});
const cv=F.conveyor(S,-24,.4,-9,-12.5,6.2,-3.5);
for(let i=0;i<14;i++)F.boulder(S,-25+rnd()*3,.3,-10+rnd()*3,.5+rnd()*.5,rnd()>.5?0x9a6a4a:0x8a7a6a);
F.hazardBoard(S,-5.3,0,3.6,.2);F.hazardBoard(S,12.3,0,3.4,-.2);
const host=F.person(S,-3.7,4.3,{host:true,hat:'on',glasses:true,r:.45});
const walkers=[F.person(S,36.2,-2.4,{r:2.2,vest:0xff8a1c}),F.person(S,37.2,-1.6,{r:2.6,skin:0x5a3a24})];const crew=[F.person(S,10.6,4.4,{r:-.4,vest:0xff8a1c}),F.person(S,11.6,4.9,{r:-.9,skin:0x8a5a3a})];
// farm around the plant: paddocks, lodge, water tower, stream
F.fence(S,-6,-16,30,-16);F.fence(S,-6,-16,-6,-36);F.fence(S,30,-16,30,-36);
const cows=[[2,-22,0xffffff,.6],[9,-26,0x8a5a3a,-.8],[16,-20,0xffffff,2.4],[22,-30,0x7a4a2a,1.2],[5,-32,0xffffff,-2],[26,-22,0x8a5a3a,.3]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
F.lodge(S,-22,-24,.3);F.waterTower(S,-34,-12);
const st=F.stream(S,[[10,-68],[18,-56],[33,-44],[39,-26],[42,-8],[43,10],[41,30],[44,50]],{w:3.2});
F.lab(S,-24,12.5,0);const bench=F.bench(S,-24,1,16,2.6,1.1);
for(const[x,z,s,k]of[[-16,-12,1.5,0],[-30,-4,1.7,1],[-14,8,1.3,0],[-32,18,1.6,0],[-18,23,1.4,1],[34,-4,1.5,0],[32,8,1.7,0],[-4,-40,1.6,1],[48,-30,1.8,0],[-36,-30,1.7,0],[24,14,1.3,0],[50,6,1.5,1],[36,22,1.4,0]])F.tree(S,x,0,z,s,k);
for(let i=0;i<26;i++){const x=-34+rnd()*70,z=9+rnd()*20;if(Math.abs(x+24)<6&&z<21)continue;F.bush(S,x,0,z,.5+rnd()*.6,rnd()>.5?0x4f9a3a:0x5fae44)}
F.flowers(S,-24,20,5,2,40);F.flowers(S,-6,8,6,3,40);
// dose-response board in front of the lab (canvas texture drawn each frame)
const bc=document.createElement('canvas');bc.width=1024;bc.height=720;const bx=bc.getContext('2d');const btex=new T.CanvasTexture(bc);btex.colorSpace=T.SRGBColorSpace;
const board=new T.Group;add(board,F.rbox(3.6,2.6,.12,.06),M(0x2b3035),0,0,0);add(board,new T.PlaneGeometry(3.4,2.4),new T.MeshBasicMaterial({map:btex}),0,0,.07,false);
for(const s of[-1,1])add(board,new T.CylinderGeometry(.05,.05,2.4,8),M(0x6d7780),s*1.5,-1.9,-.02);board.position.set(-28.4,3.2,16.8);board.rotation.y=.18;S.add(board);
const KNEE=.38,rec=x=>1-Math.exp(-x*6.5);
const bpt=x=>[130+x*800,600-rec(x)*470];
function drawBoard(p){const x=bx;x.fillStyle='#f4f4f0';x.fillRect(0,0,1024,720);x.strokeStyle='#2b3035';x.lineWidth=8;x.lineCap='round';
  x.beginPath();x.moveTo(130,90);x.lineTo(130,600);x.lineTo(960,600);x.stroke();
  x.fillStyle='#2b3035';x.font='700 44px AR';x.textAlign='center';x.fillText('Cyanide added  →',545,675);x.save();x.translate(70,345);x.rotate(-Math.PI/2);x.fillText('Gold recovered  →',0,0);x.restore();
  const e=cl(p);if(e>KNEE){const[a]=bpt(KNEE);x.fillStyle='rgba(255,107,61,.16)';x.fillRect(a,90,930-a,510)}
  x.strokeStyle='#e8a51c';x.lineWidth=14;x.beginPath();for(let i=0;i<=100;i++){const u=e*i/100,[a,b]=bpt(u);i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();
  if(e>KNEE){const[a,b]=bpt(KNEE);x.fillStyle='#3FCF7A';x.beginPath();x.arc(a,b,22,0,7);x.fill();x.setLineDash([14,14]);x.strokeStyle='#3FCF7A';x.lineWidth=5;x.beginPath();x.moveTo(a,b+24);x.lineTo(a,600);x.stroke();x.setLineDash([])}
  if(e>.02){const[a,b]=bpt(e);x.fillStyle='#e8a51c';x.beginPath();x.arc(a,b,14,0,7);x.fill()}btex.needsUpdate=true}
// bottle-roll leach test on the bench: rollers + two bottles
const rig=new T.Group;rig.position.set(-24,1.06,16);S.add(rig);add(rig,F.rbox(2.2,.16,.9,.04),M(0x6d7780),0,.08,0);
const rollers=[];for(const z of[-.25,.25]){const r=add(rig,new T.CylinderGeometry(.06,.06,2,12),P(0x9aa4ad,{metalness:.6}),0,.24,z);r.rotation.z=Math.PI/2;rollers.push(r)}
const bottles=[-.5,.5].map(x0=>{const G=new T.Group;G.position.set(x0,.47,0);rig.add(G);const b=add(G,new T.CylinderGeometry(.22,.22,.7,24),new T.MeshStandardMaterial({color:0xf4f8fa,roughness:.3,transparent:true,opacity:.9}),0,0,0);b.rotation.z=Math.PI/2;
  const l=add(G,new T.CylinderGeometry(.205,.205,.5,24),M(0x19c9b0),0,0,0);l.rotation.z=Math.PI/2;const c=add(G,new T.CylinderGeometry(.11,.11,.14,16),M(0x2f7fd0),.41,0,0);c.rotation.z=Math.PI/2;
  const st=add(G,box(.05,.46,.46),M(0xffc21a),-.1,0,0);return G});
const host2=F.person(S,-25.9,17.6,{host:true,hat:'on',glasses:true,r:.35});
// ---------- micro world (separate scene)
const MS=new T.Scene();{const c=document.createElement('canvas');c.width=8;c.height=512;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,512);q.addColorStop(0,'#0b3d44');q.addColorStop(.6,'#11756d');q.addColorStop(1,'#0b4a46');x.fillStyle=q;x.fillRect(0,0,8,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;MS.background=t}
MS.environment=S.environment;MS.add(new T.HemisphereLight(0xdffaff,0x0b4a46,1.3));{const d=new T.DirectionalLight(0xfff4dc,2.2);d.position.set(-4,10,8);MS.add(d)}
const mcam=new T.PerspectiveCamera(36,W/H,.05,200);mcam.setViewOffset(W,H,0,40,W,H);
const goldA=new T.MeshStandardMaterial({color:0xffc22e,metalness:.7,roughness:.32,emissive:0x4a3000,envMapIntensity:1.4});
const atoms=[];for(let L=0;L<2;L++)for(let j=-5;j<=5;j++)for(let i=-7;i<=7;i++){const x=i*1.0+(j%2?.5:0)+(L?.5:0),z=j*.87+(L?.29:0),y=L?-.82:0;const m=add(MS,new T.SphereGeometry(.5,24,16),goldA,x,y,z,false);m.base=new T.Vector3(x,y,z);m.top=!L;atoms.push(m)}
const cyM=[new T.MeshStandardMaterial({color:0x19c9b0,roughness:.4,emissive:0x07463e}),new T.MeshStandardMaterial({color:0x0e8f7e,roughness:.4,emissive:0x053a33})];
const oxM=new T.MeshStandardMaterial({color:0xeaf8ff,roughness:.3,emissive:0x22404a});
function mol(mats,r=.26,d=.42){const G=new T.Group;add(G,new T.SphereGeometry(r,16,12),mats[0],-d/2,0,0,false);add(G,new T.SphereGeometry(r,16,12),mats[1],d/2,0,0,false);G.visible=false;MS.add(G);return G}
const floaters=Array.from({length:60},()=>{const m=add(MS,new T.SphereGeometry(.05+rnd()*.06,8,6),new T.MeshBasicMaterial({color:0x7fe9d8,transparent:true,opacity:.35}),(rnd()-.5)*22,rnd()*9,(rnd()-.5)*12-2,false);m.d=rnd();return m});
// copper mineral grains (orange-brown with green patches), floating above the gold surface
const cuM=new T.MeshStandardMaterial({color:0xc06a3a,roughness:.5,metalness:.3,flatShading:true});const cuG=new T.MeshStandardMaterial({color:0x3fb08a,roughness:.6,flatShading:true});
const CU=[[-5.2,2.6,1.2,1.05],[-2.4,3.7,-.6,.8],[-6.6,4.3,-1.8,.7]].map(([x,y,z,r])=>{const G=new T.Group;G.position.set(x,y,z);MS.add(G);const gg=new T.IcosahedronGeometry(r,1);const q=gg.attributes.position;for(let i=0;i<q.count;i++){const k=.85+rnd()*.25;q.setXYZ(i,q.getX(i)*k,q.getY(i)*k,q.getZ(i)*k)}gg.computeVertexNormals();add(G,gg,cuM,0,0,0,false);
  for(let i=0;i<5;i++){const d=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();const s=add(G,new T.SphereGeometry(r*.28,8,6),cuG,d.x*r*.85,d.y*r*.85,d.z*r*.85,false);s.scale.set(1,.5,1);s.lookAt(0,0,0)}G.r=r;G.visible=false;return G});
// gold dissolving events (shot 1, weak cyanide is enough) and cyanide lost to copper (shot 3)
const tops=atoms.filter(a=>a.top&&Math.abs(a.base.x)<2.6&&a.base.z>-1.2&&a.base.z<3.2);tops.sort(()=>rnd()-.5);
const EV=[4.3,4.9,5.5,6.1,6.7,7.2].map((t,i)=>({t,a:tops[i]}));
for(const e of EV){e.c1=mol(cyM);e.c2=mol(cyM);e.o=mol([oxM,oxM],.24,.4);e.r=[rnd()-.5,rnd(),rnd()-.5]}
const LOSS=[12.1,12.5,12.9,13.3,13.7,14.1,14.5,14.9,15.3,15.7,16.1,16.5,16.9].map((t,i)=>{const c=CU[i%3],d=new T.Vector3(rnd()-.2,rnd()-.1,rnd()+.3).normalize();return{t,c,d,m:mol(cyM,.24,.4),s:new T.Vector3(4+rnd()*4,7+rnd()*3,3+rnd()*3)}});
// ---------- timing
const SHOT=[0,2.88,7.84,11.6,17.88,22.8,26.88,31.28,33.76];const VO=37.5,END=2.3;window.TOTAL=VO+END;window.SHOTS=SHOT;
// ---------- 2D overlay helpers
const v=(...a)=>new T.Vector3(...a);
let CAM=cam;const pr=(x,y,z,c=CAM)=>{const p=v(x,y,z).project(c);return[(p.x+1)*W/2,(1-p.y)*H/2]};
function icon(kind,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);if(kind=='warn'){g.fillStyle='#FF6B3D';g.beginPath();g.moveTo(0,-22);g.lineTo(24,20);g.lineTo(-24,20);g.closePath();g.fill();g.fillStyle='#1d2226';g.fillRect(-3,-8,6,16);g.fillRect(-3,11,6,5)}
  else if(kind=='tick'){g.fillStyle='#3FCF7A';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-10,1);g.lineTo(-3,9);g.lineTo(11,-8);g.stroke()}
  else if(kind=='cross'){g.fillStyle='#FF6B3D';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-8,-8);g.lineTo(8,8);g.moveTo(8,-8);g.lineTo(-8,8);g.stroke()}g.restore()}
function label(txt,p3,lx,ly,a,{col='#fff',sub,ic,line=true}={}){if(a<=0)return;const[px,py]=pr(...p3);g.save();g.globalAlpha=cl(a);const pop=.85+.15*ss(0,1,a);
  g.font='700 42px AR';let w=g.measureText(txt).width;if(sub){g.font='700 30px AR';w=Math.max(w,g.measureText(sub).width)}w+=52+(ic?56:0);const hh=sub?116:74;
  lx=cl(lx,w/2+SAFE.side,W-w/2-SAFE.side);ly=cl(ly,SAFE.top+hh/2,SAFE.caption-120-hh/2);
  if(line){g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(lx,ly);g.lineTo(px,py);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(px,py,11,0,7);g.fill()}
  g.translate(lx,ly);g.scale(pop,pop);g.fillStyle='rgba(22,27,31,.92)';g.beginPath();g.roundRect(-w/2,-hh/2,w,hh,18);g.fill();
  const tx=ic?28:0;if(ic)icon(ic,-w/2+42,0,1);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font='700 42px AR';g.fillText(txt,tx,sub?-20:2);if(sub){g.fillStyle='#d5dade';g.font='700 30px AR';g.fillText(sub,tx,28)}g.restore()}
function caption(t){let i=-1;for(let k=0;k<CAP.length;k++)if(CAP[k][0]<=t)i=k;if(i<0||t>VO)return;const t0=CAP[i][0],e=t0==0?1:cl((t-t0)/.13),s=.86+.14*(1-Math.pow(1-e,3));
  g.save();g.translate(W/2,SAFE.caption);g.font='94px AB';g.textBaseline='middle';const P2=CAP[i][1].split('*').map((t,j)=>[t,j%2]),w=P2.reduce((a,[t])=>a+g.measureText(t).width,0),f=Math.min(1,840/w)*s;g.scale(f,f);g.globalAlpha=cl(e*2);
  let x=-w/2;g.textAlign='left';g.lineJoin='round';for(const pass of[0,1]){let X=x;for(const[t,hl]of P2){if(!pass){g.strokeStyle='#15191c';g.lineWidth=26;g.strokeText(t,X,0)}else{g.fillStyle=hl?'#ffd23a':'#fff';g.fillText(t,X,0)}X+=g.measureText(t).width}}g.restore()}
function hookTitle(a,t){if(a<=0)return;g.save();g.globalAlpha=a;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  for(const[txt,y,c]of[['MORE CYANIDE =',390,'#fff'],['MORE GOLD?',490,'#ffd23a']]){g.font='84px AB';const f=Math.min(1,880/g.measureText(txt).width);g.save();g.translate(W/2,y);g.scale(f,f);g.strokeStyle='#15191c';g.lineWidth=22;g.strokeText(txt,0,0);g.fillStyle=c;g.fillText(txt,0,0);g.restore()}
  const e=ss(2.05,2.3,t);if(e>0){g.save();g.translate(W/2,610);g.rotate(-.08);g.scale(1.4-.4*e,1.4-.4*e);g.globalAlpha=a*e;g.font='72px AB';const w=g.measureText('MYTH').width+70;g.strokeStyle='#FF6B3D';g.lineWidth=10;g.beginPath();g.roundRect(-w/2,-52,w,104,16);g.stroke();g.fillStyle='#FF6B3D';g.fillText('MYTH',0,4);g.restore()}g.restore()}
function chip(txt,x,y,a,col='#E8B23A'){if(a<=0)return;g.save();g.globalAlpha=cl(a);g.font='700 40px AR';const w=g.measureText(txt).width+60;g.translate(x,y);g.scale(.85+.15*a,.85+.15*a);g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-36,w,72,36);g.fill();g.fillStyle='#1d2226';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,2);g.restore()}
const A=(t,a,b,c=999,e=999.4)=>ss(a,b,t)*(1-ss(c,e,t));
const key=(ks,u,c=cam)=>F.key(c,ks,u);
// ---------- micro world update
function micro(t,k){floaters.forEach(m=>{m.position.y=((m.d*9+t*.3*(.5+m.d))%9)});
  CU.forEach((c,i)=>{c.visible=k==3;c.rotation.y=t*.25+i;c.position.y+=0});
  for(const e of EV){const a=e.a,b=a.base,dt=t-e.t,[rx,ry,rz]=e.r;const show=k==1&&dt>-1.4;e.c1.visible=e.c2.visible=show;e.o.visible=show&&dt<.35;
    if(k!=1){a.position.copy(b).add(t>e.t?v(0,30,0):v(0,0,0));continue}
    if(!show){a.position.copy(b);continue}
    const arr=ss(-1.4,-.15,dt);const s1=v(b.x-3+rx*2,b.y+5+ry*2,b.z+2+rz),s2=v(b.x+3+rx*2,b.y+5+ry,b.z+2-rz);const d1=v(b.x-.72,b.y+.15,b.z),d2=v(b.x+.72,b.y+.15,b.z);
    const lift=Math.max(0,dt)*1.1;const drift=v(rx*1.2*Math.max(0,dt),lift+.25*ss(0,.4,dt),rz*.8*Math.max(0,dt)+.5*Math.max(0,dt));
    a.position.copy(b).add(drift);e.c1.position.copy(s1.clone().lerp(d1,arr)).add(drift);e.c2.position.copy(s2.clone().lerp(d2,arr)).add(drift);
    const so=v(b.x+rx*3,b.y+4.5,b.z+3),dO=v(b.x+.2,b.y+.55,b.z+.55);e.o.position.copy(so.lerp(dO,ss(-1.3,-.3,dt)));e.o.rotation.y=t;e.o.scale.setScalar(Math.max(.001,1-ss(0,.35,dt)))}
  for(const e of LOSS){const dt=t-e.t;e.m.visible=k==3&&dt>-1.2;if(!e.m.visible)continue;e.c.updateMatrixWorld();const dst=e.c.localToWorld(e.d.clone().multiplyScalar(e.c.r*1.05));
    const src=e.c.position.clone().add(e.s);e.m.position.copy(src.lerp(dst,ss(-1.2,0,dt)));e.m.lookAt(e.c.position);e.m.rotateY(Math.PI/2)}}
// ---------- frame
window.frame=async function(t,data=true){
  let k=SHOT.length-1;while(k>0&&t<SHOT[k])k--;const u=t-SHOT[k];
  mt.update(t);cv.update(t);st.update(t);
  cows.forEach((c,i)=>{c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
  tk.update(t,{air:1,gold:k==0?.6:1,grain:1,auGrain:.7});
  rollers.forEach(r=>r.rotation.x=t*6);bottles.forEach(b=>b.rotation.x=-t*2.7);
  F.animatePerson(host,t,{talk:k==7?1:0,wave:k==8?ss(.2,.8,u)*(1-ss(2,2.4,u)):0});
  F.animatePerson(host2,t,{talk:k==2||k==6?1:0});crew.forEach((c,i)=>F.animatePerson(c,t+i*2,{talk:.3}));walkers.forEach((c,i)=>F.animatePerson(c,t+i,{talk:.4}));
  if(k==2)drawBoard(ss(.3,3.2,u));else if(t>SHOT[3])drawBoard(1);
  const micro_=k==1||k==3;CAM=micro_?mcam:cam;
  if(!micro_)[()=>key([[0,[2.4,4.9,12.5],[0,2.6,0]],[2.88,[1.4,4.4,11],[0,2.4,0]]],u),0,
   ()=>key([[0,[-25.9,3.8,34.5],[-27.6,2.6,17]],[3.76,[-26.9,3.7,32.2],[-27.8,2.6,17]]],u),0,
   ()=>key([[0,[4,5.5,15],[10,2.2,1]],[4.9,[11.5,4.6,13.5],[15,2,0]]],u),
   ()=>key([[0,[31,13,24],[36,0,-10]],[4.1,[33,16,28],[38,0,-14]]],u),
   ()=>key([[0,[-20.6,3.9,26.5],[-24.8,1.9,16.6]],[4.4,[-22,3.7,25],[-25,1.9,16.6]]],u),
   ()=>key([[0,[-3.2,2.1,10.8],[-3.6,1.7,4.3]],[2.48,[-3.5,2.1,10.2],[-3.6,1.7,4.3]]],u),
   ()=>key([[0,[-2.5,3.2,12],[-2,2,0]],[1.4,[2,9,26],[6,3,-10]],[3.8,[10,20,46],[22,3,-30]]],u)][k]();
  else{micro(t,k);if(k==1)key([[0,[1.2,7.2,17],[0,0,.6]],[4.96,[.4,5.6,13.6],[0,.4,.8]]],u,mcam);else key([[0,[0,7.5,15.5],[-3,2.3,0]],[6.28,[-2.4,6.6,13],[-4,2.6,-.2]]],u,mcam)}
  if(micro_){mcam.updateMatrixWorld();R.render(MS,mcam)}else{cam.updateMatrixWorld();R.render(S,cam)}
  g.drawImage(R.domElement,0,0);
  if(!window.NOCAP){
  if(k==0)hookTitle(1,t);
  if(k==1){const e=EV[0];label('Very weak cyanide',[e.c1.position.x,e.c1.position.y,e.c1.position.z],330,430,A(t,3.5,3.8),{col:'#5fe6cf',sub:'is enough'});label('Gold dissolves',[EV[1].a.position.x,EV[1].a.position.y,EV[1].a.position.z],760,600,A(t,5.6,5.9),{col:'#ffd23a',ic:'tick'})}
  if(k==2){const[a,b]=bpt(KNEE);const lp=board.localToWorld(v(-1.7+a/1024*3.4,1.2-b/720*2.4,.08));label('Right dose',[lp.x,lp.y,lp.z],330,430,A(u,1.3,1.6),{col:'#7dffa0',ic:'tick'});
    const rp=board.localToWorld(v(1.2,.9,.08));label('More cyanide',[rp.x,rp.y,rp.z],770,560,A(u,2.3,2.6),{col:'#ff9d6b',sub:'barely more gold',ic:'cross'})}
  if(k==3){const c=CU[0].position;label('Copper minerals',[c.x,c.y,c.z],330,430,A(t,12.9,13.2),{col:'#ffb27a',sub:'eat the cyanide'});label('Extra bags = extra cost',[0,0,0],540,600,A(t,15.7,16.0),{ic:'cross',line:false})}
  if(k==4){label('Detox tank',[15.5,3.4,2.4],760,430,A(u,1.9,2.2),{col:'#ffffff',sub:'more cyanide to destroy'});label('Tailings',[9.5,1.2,3.4],330,600,A(u,3.0,3.3),{col:'#ffd23a',sub:'must be safe to leave'})}
  if(k==5){label('Risk to water',[41.3,.1,-14],760,430,A(u,1.6,1.9),{col:'#7fc8ff',ic:'warn'});label('Risk to people',[36.6,2.2,-2],330,600,A(u,.4,.7),{col:'#ff9d6b',ic:'warn'})}
  if(k==6){label('Lab leach test',[-24,1.7,16],330,430,A(u,1.0,1.3),{col:'#5fe6cf',sub:'finds the right dose',ic:'tick'});label('Check every shift',[-25.9,2.6,17.6],760,600,A(u,2.6,2.9),{col:'#7dffa0',ic:'tick'})}
  if(k==7)chip('How do you set your dose?',W/2,420,A(u,.3,.6));
  if(k==8)label('Tomorrow: the leak',[0,5,0],540,430,A(u,.9,1.2),{col:'#ffd23a',ic:'warn'});
  if(t<VO)caption(t);}
  if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{line:'More cyanide is not more gold.'});
  return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
