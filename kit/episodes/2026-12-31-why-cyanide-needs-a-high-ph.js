// Aurik Prime · Leach tank part 4 · Why does cyanide need a high pH?
// Plant at Aurik Prime Farm: cut-away leach tank (kit leachTank), lime silo with a feed chute, cyanide dosing tank, a big pH gauge,
// the host in full PPE with a gas monitor; micro world of cyanide staying dissolved (high pH) vs turning into gas (low pH).
import * as T from 'three';
import {endCard,titleCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:-160});
sun.position.set(-12,22,16);sun.target.position.set(0,0,-2);
F.reseed(11);const rnd=F.rnd,cl=F.cl,ss=F.ss,mix=F.mix,add=F.add,M=F.M,P=F.P,box=F.box;
const HAZ=0xff6b3d,TEAL=0x19c9b0,GOLD=0xffc22e;
const SKY=S.background,DAY_FOG=S.fog;
// ---------- farm around the plant
F.ground(S,{size:260});
const mt=F.mountains(S,{z:-90,fallX:-18});
const pad=new T.Mesh(new T.CircleGeometry(15,48),M(0xb9b4a8));pad.rotation.x=-Math.PI/2;pad.position.set(0,.02,-2);pad.receiveShadow=true;S.add(pad);
const lt=F.leachTank(S,0,0,{r:3,h:5,level:4.3});
for(const[x,z]of[[-8.5,-9],[-1.5,-11],[5.5,-9.5]])F.steelTank(S,x,z,{r:2.4,h:4.6});
F.silo(S,-17,-12,{r:1.5,h:6});F.silo(S,14,-12,{r:1.3,h:5.5});
const cv=F.conveyor(S,-24,0,-6,-12,5,-10);
F.waterTower(S,22,-16);
F.lodge(S,-30,-4,.6);F.flowers(S,-27,0,6,2,30);
F.fence(S,24,-2,42,-2);F.fence(S,24,-2,24,-14);
const cows=[[30,-6,0xffffff,.6],[35,-9,0x8a5a3a,-.8],[39,-5,0xffffff,2.4]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
for(const[x,z,s]of[[-14,-3,1.2],[-20,-8,1.5],[19,-4,1.3],[44,-10,1.5],[-36,-12,1.6],[10,-20,1.6]])F.tree(S,x,0,z,s,0);
for(let i=0;i<14;i++){const x=-24+rnd()*48,z=4+rnd()*6;if(Math.abs(x)<13)continue;F.bush(S,x,0,z,.4+rnd()*.4)}
// walkway + yellow rail in front of the tank
add(S,box(9,.12,1.6),M(0x5d6a70),0,.06,3.6);F.rail(S,[[-4.5,4.35],[4.5,4.35]],.12);
// ---------- lime silo + inclined feed chute to the tank top
const lsilo=F.silo(S,-7.2,-2.6,{r:1.3,h:5.2});
const chA=new T.Vector3(-6.2,6.4,-2.2),chB=new T.Vector3(-1.4,5.9,-1.2);
{const c=new T.Group;c.position.copy(chA.clone().lerp(chB,.5));c.lookAt(chB);S.add(c);add(c,box(.55,.4,chA.distanceTo(chB)),M(0xffc21a),0,0,0);
 for(const q of[.2,.8]){const p=chA.clone().lerp(chB,q);add(S,new T.CylinderGeometry(.07,.07,p.y,6),M(0x8a949c),p.x,p.y/2,p.z)}}
// cyanide dosing tank (small, blue-grey) with a pipe to the tank top
const ctank=new T.Group;S.add(ctank);ctank.position.set(6.8,0,-2.4);add(ctank,new T.CylinderGeometry(1,1,2.4,28),P(0x6f8fa6,{metalness:.3}),0,1.4,0);add(ctank,new T.CylinderGeometry(1.05,1.05,.12,28),P(0x55707f),0,2.65,0);
for(const[a,b]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])add(ctank,box(.1,.3,.1),M(0x5d6a70),a,.15,b);
{const pm=P(0x3d6f8e);const up=add(S,new T.CylinderGeometry(.09,.09,3.4,10),pm,6.2,4.1,-2.4);const ac=add(S,new T.CylinderGeometry(.09,.09,4.6,10),pm,3.9,5.8,-2);ac.rotation.z=Math.PI/2;ac.rotation.y=.17;
 // hazard symbol plate (symbol only)
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.fillStyle='#FF6B3D';x.beginPath();x.moveTo(128,30);x.lineTo(232,214);x.lineTo(24,214);x.closePath();x.fill();x.fillStyle='#1d2226';x.fillRect(118,90,20,72);x.fillRect(118,176,20,20);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;add(ctank,new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:t}),0,1.5,1.01,false)}
// ---------- pH gauge on a post (canvas texture redrawn each frame)
const gc=document.createElement('canvas');gc.width=gc.height=512;const gx=gc.getContext('2d');const gt=new T.CanvasTexture(gc);gt.colorSpace=T.SRGBColorSpace;
const gauge=new T.Group;S.add(gauge);gauge.position.set(4.6,0,2.2);gauge.rotation.y=-.35;
add(gauge,new T.CylinderGeometry(.09,.09,2.2,10),M(0x5d6a70),0,1.1,0);add(gauge,F.rbox(1.9,1.9,.18,.25),M(0x2b3035),0,2.95,0);
add(gauge,new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:gt}),0,2.95,.1,false);
const phCol=v=>v>=9.95?'#3FCF7A':v<9.5?'#FF6B3D':'#FFC22E';
function drawGauge(v){const x=gx;x.fillStyle='#f4f6f7';x.beginPath();x.roundRect(0,0,512,512,60);x.fill();
 const a0=Math.PI*.8,a1=Math.PI*2.2,A=p=>a0+(a1-a0)*cl((p-7)/6);
 x.lineWidth=46;x.lineCap='butt';for(const[p0,p1,c]of[[7,9.5,'#FF6B3D'],[9.5,10,'#FFC22E'],[10,13,'#3FCF7A']]){x.strokeStyle=c;x.beginPath();x.arc(256,286,170,A(p0),A(p1));x.stroke()}
 x.fillStyle='#1d2226';x.font='700 34px AR';x.textAlign='center';x.textBaseline='middle';for(const p of[7,9,11,13]){const a=A(p);x.fillText(p,256+Math.cos(a)*118,286+Math.sin(a)*118)}
 const a=A(v);x.strokeStyle='#1d2226';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(256,286);x.lineTo(256+Math.cos(a)*150,286+Math.sin(a)*150);x.stroke();x.beginPath();x.arc(256,286,22,0,7);x.fill();
 x.fillStyle=phCol(v);x.beginPath();x.roundRect(146,382,220,96,24);x.fill();x.fillStyle='#121211';x.font='64px AB';x.fillText(v.toFixed(1),256,432);
 x.fillStyle='#1d2226';x.font='54px AB';x.fillText('pH',256,70);gt.needsUpdate=true}
// ---------- host (plant: hard hat + safety glasses) with a gas monitor clipped to the vest
const host=F.person(S,-4.3,2.4,{host:true,hat:'on',glasses:true,r:.45});host.scale.setScalar(1.15);
add(host,F.rbox(.16,.2,.08,.03),M(0xffc21a),.2,1.5,.3,false);const mon=add(host,new T.SphereGeometry(.045,10,8),new T.MeshBasicMaterial({color:0x3fcf7a}),.2,1.57,.35,false);
// ---------- instanced particles in the plant: lime powder, cyanide drops, gas plume
const I=(geo,mat,n,p=S)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;p.add(m);return m};
const dm=new T.Object3D,put=(m,i,x,y,z,s)=>{dm.position.set(x,y,z);dm.scale.setScalar(Math.max(s,.0001));dm.rotation.set(i,i*2,0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix)};
const lime=I(new T.IcosahedronGeometry(1,0),M(0xf4f4ee),120),LD=Array.from({length:120},()=>[rnd(),rnd(),rnd()]);
const cyd=I(new T.SphereGeometry(1,8,6),new T.MeshLambertMaterial({color:0x3ff0d2,emissive:0x0f9c86}),40),CD=Array.from({length:40},()=>[rnd(),rnd()]);
const gasM=new T.MeshLambertMaterial({color:HAZ,emissive:0x8a2a10,transparent:true,opacity:.34,depthWrite:false});
const gas=I(new T.SphereGeometry(1,12,10),gasM,90),GD=Array.from({length:90},()=>[rnd(),rnd(),rnd()]);
// ---------- micro world (far away, own background)
const MW=new T.Group;MW.position.set(400,0,0);S.add(MW);
const water=add(MW,new T.PlaneGeometry(40,9),new T.MeshBasicMaterial({color:0x0d5f56}),0,-1.5,-6,false);
const air=add(MW,new T.PlaneGeometry(40,14),new T.MeshBasicMaterial({color:0x13303a}),0,9.9,-6,false);
const surf=add(MW,new T.PlaneGeometry(40,.12),new T.MeshBasicMaterial({color:0x7fffe8}),0,3,-5.9,false);
const grain=new T.Mesh(new T.IcosahedronGeometry(1.5,1),new T.MeshStandardMaterial({color:0x8c6a50,flatShading:true,roughness:.9}));grain.position.set(0,-2.2,0);MW.add(grain);
const ag=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:GOLD,metalness:.8,roughness:.3,emissive:0x5a3a00}),26,MW),AD=Array.from({length:26},()=>{const v=new T.Vector3(rnd()-.5,rnd()-.2,rnd()-.2).normalize().multiplyScalar(1.45);return[v,rnd()]});
const NC=22,cA=I(new T.SphereGeometry(1,14,10),new T.MeshLambertMaterial({color:0xffffff,emissive:0x101010}),NC,MW),cB=I(new T.SphereGeometry(1,14,10),new T.MeshLambertMaterial({color:0xffffff,emissive:0x101010}),NC,MW);
const hz=I(new T.SphereGeometry(1,12,8),new T.MeshLambertMaterial({color:0xffffff,emissive:0x777777}),NC,MW);
const CA=Array.from({length:NC},(_,i)=>[(i%11)/11*6.283+rnd()*.3,i<11?2.6:3.6,rnd(),rnd()]);
const hzA=new T.Color(TEAL),hzB=new T.Color(HAZ),cAm=cA.material,cBm=cB.material;
// ---------- timing (video time = voice time + 0.1 s)
const ST=[0,5.9,11.4,16.45,18.95,21.95,28.4,32.85,37.45],VO=42.6,END=3.1;window.TOTAL=VO+END;window.SHOTS=ST;
const CAP=[[2.64,"Because *one number*"],[3.6,"decides if this"],[4.56,"tank is *safe.*"],[5.92,"Keep the *pH*"],[6.64,"around *10 to 11,*"],[8.04,"and the *cyanide*"],[8.88,"*stays in the water,*"],[9.96,"*dissolving gold.*"],[11.44,"Let it drop"],[12.0,"toward *9...*"],[13.28,"and *more and more*"],[14.24,"turns into"],[14.88,"*hydrogen cyanide:*"],[16.36,"a *deadly gas*"],[17.28,"that *escapes*"],[17.92,"from the tank."],[18.96,"You *lose cyanide,*"],[20.12,"and you put"],[20.56,"*people at risk.*"],[22.0,"Here's the *rule*"],[22.8,"every shift"],[23.44,"must *know:*"],[24.48,"*Lime* goes in"],[25.2,"*first,*"],[25.92,"*cyanide second.*"],[27.36,"*Always.*"],[28.4,"Then *check the pH*"],[29.6,"*every shift,*"],[30.48,"and wear your"],[30.96,"*gas monitor*"],[31.6,"near the tanks."],[32.88,"*Send this* to the"],[33.44,"person who"],[34.0,"*doses your tanks.*"],[35.36,"Who checks the *pH*"],[36.28,"on *your shift?*"],[37.48,"*Follow* for the"],[37.92,"next one:"],[38.92,"why a leach tank"],[39.92,"*quietly loses gold*"],[41.28,"without *oxygen.*"]].map(([a,b])=>[a+.1,b]);
const v3=(...a)=>new T.Vector3(...a),pr=(x,y,z=0)=>{const p=v3(x,y,z).project(cam);return[(p.x+1)*W/2,(1-p.y)*H/2]};
const key=(ks,u)=>F.key(cam,ks,u);
function icon(kind,x,y){g.save();g.translate(x,y);if(kind=='warn'){g.fillStyle='#FF6B3D';g.beginPath();g.moveTo(0,-22);g.lineTo(24,20);g.lineTo(-24,20);g.closePath();g.fill();g.fillStyle='#1d2226';g.fillRect(-3,-8,6,16);g.fillRect(-3,11,6,5)}
  else{g.fillStyle='#3FCF7A';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-10,1);g.lineTo(-3,9);g.lineTo(11,-8);g.stroke()}g.restore()}
function label(txt,x,y,z,lx,ly,a,col='#fff',sub,ic){if(a<=0)return;const[px,py]=pr(x,y,z);g.save();g.globalAlpha=cl(a);const pp=.85+.15*ss(0,1,a);g.font='700 42px AR';let w=g.measureText(txt).width;if(sub){g.font='700 30px AR';w=Math.max(w,g.measureText(sub).width)}w+=52+(ic?56:0);const hh=sub?116:74;
  lx=cl(lx,w/2+SAFE.side,W-w/2-SAFE.side);ly=cl(ly,SAFE.top+hh/2,SAFE.caption-120-hh/2);
  g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(lx,ly);g.lineTo(px,py);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(px,py,11,0,7);g.fill();
  g.translate(lx,ly);g.scale(pp,pp);g.fillStyle='rgba(22,27,31,.92)';g.beginPath();g.roundRect(-w/2,-hh/2,w,hh,18);g.fill();const tx=ic?28:0;if(ic)icon(ic,-w/2+42,0);
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font='700 42px AR';g.fillText(txt,tx,sub?-20:2);if(sub){g.fillStyle='#d5dade';g.font='700 30px AR';g.fillText(sub,tx,28)}g.restore()}
function chip(txt,x,y,a,col='#E8B23A',ic){if(a<=0)return;g.save();g.globalAlpha=cl(a);g.font='700 44px AR';const w=Math.min(g.measureText(txt).width+64+(ic?56:0),W-2*SAFE.side);g.translate(x,y);g.scale(.85+.15*cl(a),.85+.15*cl(a));g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-40,w,80,40);g.fill();
  if(ic)icon(ic,-w/2+46,0);g.fillStyle='#141311';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,ic?28:0,2);g.restore()}
function caption(t){let i=-1;for(let k=0;k<CAP.length;k++)if(CAP[k][0]<=t)i=k;if(i<0||t>VO)return;const t0=CAP[i][0],e=cl((t-t0)/.13),s=.86+.14*(1-Math.pow(1-e,3));
  g.save();g.translate(W/2,SAFE.caption);g.font='94px AB';g.textBaseline='middle';const P2=CAP[i][1].split('*').map((t,j)=>[t,j%2]),w=P2.reduce((a,[t])=>a+g.measureText(t).width,0),f=Math.min(1,840/w)*s;g.scale(f,f);g.globalAlpha=cl(e*2);
  let x=-w/2;g.textAlign='left';g.lineJoin='round';for(const pass of[0,1]){let X=x;for(const[t,hl]of P2){if(!pass){g.strokeStyle='#15191c';g.lineWidth=26;g.strokeText(t,X,0)}else{g.fillStyle=hl?'#ffd23a':'#fff';g.fillText(t,X,0)}X+=g.measureText(t).width}}g.restore()}
// pH over the whole video
function phAt(t){if(t<11.4)return 10.5+.05*Math.sin(t*2);if(t<16.4)return mix(10.5,9.0,ss(12.2,15.2,t));if(t<24.6)return 9.0+.05*Math.sin(t*3);return mix(9.0,10.6,ss(24.8,27.6,t))+.04*Math.sin(t*2)}
window.frame=async function(t,data=true){
let k=ST.length-1;while(k>0&&t<ST[k])k--;const u=t-ST[k];
const A=(a,b,c=99,e=99.4)=>ss(a,b,u)*(1-ss(c,e,u));
const micro=k==1||k==2;S.background=micro?new T.Color(0x0b2a2e):SKY;S.fog=micro?null:DAY_FOG;
mt.update&&mt.update(t);cv.update(t);cows.forEach((c,i)=>{if(c.head)c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
const ph=phAt(t);drawGauge(ph);
const lowGas=cl((9.9-ph)/.9);// 0 at high pH, 1 at pH 9
lt.update(t,{air:1,gold:.8,grain:1,auGrain:.6});
// gas plume above the tank (only in plant shots, after the drop)
GD.forEach(([a,b,c],i)=>{const f=(c+t*.16*(.6+.5*b))%1,th=Math.PI*(.1+.8*a),rad=2.2*b*(1-f*.3);put(gas,i,Math.cos(th)*rad+Math.sin(t*.7+i)*.4*f,4.4+f*5.5,-Math.sin(th)*rad*.9+.3*f,(t>11.4?lowGas:0)*(.14+.36*f)*(f<.92?1:1-(f-.92)/.08))});gas.instanceMatrix.needsUpdate=true;
// lime powder falling down the chute end into the tank (lime-first scene)
const limeOn=k==5?ss(2.3,2.8,u)*(1-ss(5.6,6.2,u)):0;
LD.forEach(([a,b,c],i)=>{const f=(a+t*.9)%1;let p;if(f<.6){p=chA.clone().lerp(chB,f/.6);p.y+=.25}else{p=chB.clone();p.y-=(f-.6)/.4*1.7;p.x+=(b-.5)*.4}put(lime,i,p.x+(c-.5)*.2,p.y,p.z+(b-.5)*.2,limeOn*(.05+.05*c))});lime.instanceMatrix.needsUpdate=true;
const cyOn=k==5?ss(3.9,4.3,u)*(1-ss(6,6.4,u)):0;
CD.forEach(([a,b],i)=>{const f=(a+t*1.2)%1;put(cyd,i,1.6+(b-.5)*.15,5.75-f*1.5,-2+(b-.5)*.15,cyOn*.07)});cyd.instanceMatrix.needsUpdate=true;
// micro world: cyanide pairs around the grain; at low pH they pick up hydrogen (white), turn red-orange and rise as gas
const conv=k==2?ss(2.6,4.6,u):0;
CA.forEach(([a0,r0,c,d],i)=>{const a=a0+t*(.35+.2*c),rise=k==2?cl((conv*1.4-d*.5))*((u*.55+d)%1)*0:0;let x=Math.cos(a)*r0*1.25,y=-2.2+Math.sin(a)*r0*.75,z=.4+Math.sin(a*1.3)*.6;
  const turned=k==2&&d<.75?cl(conv*1.6-d):0;if(turned>0){const f=((u-3)*.22+d)%1;const up=cl(turned)*Math.max(0,(u-3.2)*.9+d*2);y=mix(y,Math.min(-2.2+up*1.6+Math.sin(t+i)*.2,8),cl(turned));}
  const q=v3(.22,0,0).applyAxisAngle(v3(0,0,1),a*2);put(cA,i,x-q.x,y-q.y,z,.32);put(cB,i,x+q.x,y+q.y,z,.3);put(hz,i,x-q.x*2.1,y-q.y*2.1+.05,z,turned>.05?.2:0)});
cA.instanceMatrix.needsUpdate=cB.instanceMatrix.needsUpdate=hz.instanceMatrix.needsUpdate=true;
// gold atoms lifting off the grain (high pH only)
AD.forEach(([vv,r],i)=>{const f=k==1?((u*.18+r)%1):k==2?cl(.4+r*.3)*0:0;const p=vv.clone().multiplyScalar(1+f*1.9);put(ag,i,p.x,p.y-2.2+f*.8,p.z,k==1?(.16+.06*r)*(f<.9?1:0):(k==2?(.16)*(1-conv)*0:0))});ag.instanceMatrix.needsUpdate=true;
grain.rotation.y=t*.2;
// colour the gas-turned pairs: separate material per state is not possible on one InstancedMesh, so use instance colours
for(let i=0;i<NC;i++){const d=CA[i][3],tr=k==2&&d<.75?cl(conv*1.6-d):0;const c=hzA.clone().lerp(hzB,tr);cA.setColorAt(i,c);cB.setColorAt(i,c.clone().lerp(new T.Color(0xffffff),.35))}cA.instanceColor.needsUpdate=cB.instanceColor.needsUpdate=true;
// host + monitor light
const alarm=(k==3||k==4)?1:0;mon.material.color.set(alarm&&Math.sin(t*14)>0?0xff6b3d:0x3fcf7a);mon.scale.setScalar(1+alarm*.5*Math.max(0,Math.sin(t*14)));
const hp=k>=6?[2.6,2.9]:k==4?[-1.8,3.3]:[-4.3,2.4];host.position.set(hp[0],0,hp[1]);host.rotation.y=k>=6?.2:k==4?.15:.45;
F.animatePerson(host,t,{talk:k>=6&&k<8?1:k==4?.4:0,wave:k==8?ss(.2,.7,u)*(1-ss(2.6,3.1,u)):0});
if(k>=6&&k<8){host.arms[1].rotation.z=1.2;host.arms[1].rotation.x=-.5}else host.arms[1].rotation.x=0;
// cameras
[()=>key([[0,[7.6,3.3,9.6],[2.8,4.2,0.6]],[2.4,[7.3,3.3,9.9],[2.7,4.2,0.6]],[5.9,[3,4.6,16],[.6,2.8,0]]],u),
()=>key([[0,[400,1,14],[400,-1,0]],[5.5,[401.5,-.4,9.5],[400,-1.8,0]]],u),
()=>key([[0,[401,-.4,10],[400,-1.4,0]],[2.8,[400,1,12.5],[400,1,0]],[5,[400,3.2,13.5],[400,3.4,0]]],u),
()=>key([[0,[3,6.6,16],[0,6,-1]],[2.5,[-1.5,8,18],[0,7.4,-1]]],u),
()=>key([[0,[2,4.6,16],[-.6,4.4,1]],[3,[1.2,4.2,14.5],[-.8,4.2,1.2]]],u),
()=>key([[0,[2,5,16],[-1.5,4.6,-1]],[2.3,[-2.5,6.8,9.5],[-3.2,5.4,-1.6]],[3.9,[1.5,7.2,10],[2.5,5.4,-1.6]],[5.4,[3,5.2,13.5],[1,3.8,0]],[6.45,[4,4.2,13],[2,3,0]]],u),
()=>key([[0,[7.5,3.8,14.5],[3.4,2.6,1.6]],[4.45,[6.2,3.4,13],[3.4,2.5,1.8]]],u),
()=>key([[0,[5,3.6,14],[3.4,2.4,1.6]],[4.6,[3.2,3.3,12],[3.2,2.3,2]]],u),
()=>key([[0,[3.2,3.3,12],[3.2,2.3,2]],[5.3,[-6,15,42],[0,2,-12]]],u)][k]();
cam.updateMatrixWorld();if(t<VO+.6){R.render(S,cam);g.drawImage(R.domElement,0,0)}
if(!window.NOCAP){
if(k==0){label('Leach tank',-.5,4.3,0,300,560,A(3.0,3.3),'#5fe6cf','cyanide + gold in solution')}
if(k==1){chip('pH 10-11: cyanide stays dissolved',W/2,380,A(.6,.9),'#3FCF7A','tick');label('Gold dissolving',400,-.6,0,780,620,A(2.6,2.9),'#ffd23a','cyanide at work')}
if(k==2){chip('pH falls toward 9',W/2,380,A(.3,.6,2.6,2.9),'#FFFFFF','warn');label('Toxic gas',400,4.2,0,760,560,A(3.6,3.9),'#ff9d6b','hydrogen cyanide','warn')}
if(k==3){label('Deadly gas escapes',0,7.5,-1,700,520,A(.3,.6),'#ff9d6b',0,'warn')}
if(k==4){label('Gas monitor alarm',-1.6,1.75,3.6,720,560,A(.3,.6),'#ff9d6b','step back, raise the alarm','warn');chip('Lost cyanide + people at risk',W/2,380,A(1.4,1.7),'#FFFFFF','warn')}
if(k==5){chip('The rule every shift must know',W/2,380,A(.1,.4,2.2,2.5),'#E8B23A');label('1. Lime first',-3.6,6.6,-1.7,330,560,A(2.4,2.7),'#ffffff','raises the pH','tick');label('2. Cyanide second',3.2,6.2,-2,760,760,A(3.9,4.2),'#5fe6cf',0,'tick');chip('Lime first. Cyanide second.',W/2,380,A(5.4,5.7),'#3FCF7A','tick')}
if(k==6){label('Check pH every shift',4.6,3.6,2.2,560,460,A(.3,.6),'#7dffa0',0,'tick');label('Gas monitor on',2.8,1.75,3.2,330,760,A(2.4,2.7),'#7dffa0',0,'tick')}
if(k==7){chip('Send this to whoever doses your tanks',W/2,380,A(.1,.4,2.3,2.6),'#E8B23A');chip('Who checks the pH on your shift?',W/2,380,A(2.5,2.8),'#FFFFFF')}
if(k==8)chip('Next: a leach tank short of oxygen',W/2,380,A(.2,.5),'#E8B23A');
if(t>1.6)caption(t>=2.74?t:0);
titleCard(g,W,H,['WHY CYANIDE','NEEDS A','HIGH pH'],{style:'box',scheme:'inverse',hl:2,a:1-ss(2.3,2.65,t)})}
if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{top:'LEACH TANK SERIES',line:'Lime first. Cyanide second.'});
return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
