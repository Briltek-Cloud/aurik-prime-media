// Aurik Prime · Leach tank part 5 · Why is this leach tank quietly losing gold? (dissolved oxygen)
// Plant at Aurik Prime Farm: cut-away leach tank (kit leachTank) with its air sparger fed by a blower and air line,
// an OXYGEN meter on a post, a tailings pipe to the tailings pond, the host in full PPE with a dissolved-oxygen probe,
// a lock-out padlock and tag on the air valve; micro world: oxygen + cyanide lift gold; sulphide grains eat the oxygen first.
import * as T from 'three';
import {endCard,titleCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:-160});
sun.position.set(-12,22,16);sun.target.position.set(0,0,-2);
F.reseed(23);const rnd=F.rnd,cl=F.cl,ss=F.ss,mix=F.mix,add=F.add,M=F.M,P=F.P,box=F.box;
const HAZ=0xff6b3d,TEAL=0x19c9b0,GOLD=0xffc22e,OXY=0xdff3ff;
const SKY=S.background,DAY_FOG=S.fog;
// ---------- farm around the plant
F.ground(S,{size:260});
const mt=F.mountains(S,{z:-90,fallX:16});
const pad=new T.Mesh(new T.CircleGeometry(15,48),M(0xb9b4a8));pad.rotation.x=-Math.PI/2;pad.position.set(0,.02,-2);pad.receiveShadow=true;S.add(pad);
const lt=F.leachTank(S,0,0,{r:3,h:5,level:4.3});
for(const[x,z]of[[-8,-9.5],[-1,-11],[6,-9]])F.steelTank(S,x,z,{r:2.4,h:4.6});
F.silo(S,-16,-12,{r:1.5,h:6});F.silo(S,13,-13,{r:1.3,h:5.5});
const cv=F.conveyor(S,-24,0,-6,-12,5,-10);
F.waterTower(S,-22,-18);F.lab(S,24,-12,-.4);
F.lodge(S,-32,-2,.6);F.flowers(S,-29,2,6,2,30);
F.fence(S,26,2,44,2);F.fence(S,26,2,26,-6);
const cows=[[32,-2,0xffffff,.6],[37,-4,0x8a5a3a,-.8],[41,0,0xffffff,2.4]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
for(const[x,z,s]of[[-14,-3,1.2],[-20,-8,1.5],[20,-3,1.3],[46,-8,1.5],[-38,-12,1.6],[9,-21,1.6]])F.tree(S,x,0,z,s,0);
for(let i=0;i<14;i++){const x=-24+rnd()*48,z=5+rnd()*6;if(Math.abs(x)<13)continue;F.bush(S,x,0,z,.4+rnd()*.4)}
add(S,box(9,.12,1.6),M(0x5d6a70),0,.06,3.6);F.rail(S,[[-4.5,4.35],[4.5,4.35]],.12);
// ---------- air blower + air line into the sparger (enters the cut face low on the left)
const blower=new T.Group;S.add(blower);blower.position.set(-7.6,0,1.2);
add(blower,F.rbox(2,1.5,1.4,.15),P(0x2f7fd0,{metalness:.3}),0,.85,0);add(blower,new T.CylinderGeometry(.55,.55,1.5,24),P(0x9aa4ad,{metalness:.6}),1.15,.85,0).rotation.x=Math.PI/2;
add(blower,box(2.2,.12,1.6),M(0x5d6a70),0,.06,0);
const fan=add(blower,box(.9,.08,.08),M(0x1d2226),1.15,.85,.78,false);
const pipeM=P(0x3d6f8e);
const ap1=add(S,new T.CylinderGeometry(.13,.13,4.2,12),pipeM,-4.6,.5,1.2);ap1.rotation.z=Math.PI/2;
const ap2=add(S,new T.CylinderGeometry(.13,.13,1.3,12),pipeM,-2.5,.5,.55);ap2.rotation.x=Math.PI/2;
// valve wheel + lock-out padlock and tag on the air line
const valve=new T.Group;S.add(valve);valve.position.set(-5.2,.5,1.2);
add(valve,new T.CylinderGeometry(.22,.22,.36,14),P(0xc9d1d8,{metalness:.5}),0,0,0);add(valve,new T.CylinderGeometry(.04,.04,.5,8),M(0x5d6a70),0,.35,0);
const wheel=add(valve,new T.TorusGeometry(.3,.05,8,24),M(0xff6b3d),0,.62,0);wheel.rotation.x=Math.PI/2;
const lock=new T.Group;valve.add(lock);lock.position.set(.12,.42,.3);
add(lock,F.rbox(.24,.22,.12,.04),M(0xff6b3d),0,0,0);const shk=add(lock,new T.TorusGeometry(.08,.025,6,16,Math.PI),P(0xc9d1d8,{metalness:.7}),0,.11,0);
const tagC=document.createElement('canvas');tagC.width=128;tagC.height=200;{const x=tagC.getContext('2d');x.fillStyle='#ffc21a';x.fillRect(0,0,128,200);x.fillStyle='#1d2226';x.fillRect(0,0,128,26);x.fillStyle='#FF6B3D';x.beginPath();x.moveTo(64,60);x.lineTo(112,150);x.lineTo(16,150);x.closePath();x.fill();x.fillStyle='#1d2226';x.fillRect(58,88,12,36);x.fillRect(58,132,12,10)}
const tagT=new T.CanvasTexture(tagC);tagT.colorSpace=T.SRGBColorSpace;const tag=add(lock,new T.PlaneGeometry(.26,.4),new T.MeshBasicMaterial({map:tagT,side:T.DoubleSide}),0,-.33,.02,false);
// ---------- tailings pipe (cut-away, see-through) to a tailings pond on the right
const tp=new T.CatmullRomCurve3([new T.Vector3(2.6,.9,.4),new T.Vector3(5,.7,1.4),new T.Vector3(9,.55,2.2),new T.Vector3(13,.4,2.6)]);
add(S,new T.TubeGeometry(tp,60,.3,16,false),new T.MeshStandardMaterial({color:0xa9c6d2,transparent:true,opacity:.28,roughness:.2,depthWrite:false}),0,0,0,false);
add(S,new T.TubeGeometry(tp,60,.2,12,false),new T.MeshLambertMaterial({color:0x6a5a4a,emissive:0x1a1410}),0,0,0,false);
const pond=new T.Mesh(new T.CircleGeometry(3.4,40),M(0x8f8578));pond.rotation.x=-Math.PI/2;pond.position.set(16,.05,3);S.add(pond);
const bank=new T.Mesh(new T.TorusGeometry(3.5,.35,8,40),M(0xa4502e));bank.rotation.x=-Math.PI/2;bank.position.set(16,.1,3);S.add(bank);
// ---------- OXYGEN meter on a post (canvas texture redrawn each frame; no numbers, LOW / OK)
const gc=document.createElement('canvas');gc.width=gc.height=512;const gx=gc.getContext('2d');const gt=new T.CanvasTexture(gc);gt.colorSpace=T.SRGBColorSpace;
const gauge=new T.Group;S.add(gauge);gauge.position.set(4.6,0,2.2);gauge.rotation.y=-.35;
add(gauge,new T.CylinderGeometry(.09,.09,2.2,10),M(0x5d6a70),0,1.1,0);add(gauge,F.rbox(1.9,1.9,.18,.25),M(0x2b3035),0,2.95,0);
add(gauge,new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:gt}),0,2.95,.1,false);
function drawGauge(v){const x=gx;x.fillStyle='#f4f6f7';x.beginPath();x.roundRect(0,0,512,512,60);x.fill();
 x.fillStyle='#1d2226';x.font='50px AB';x.textAlign='center';x.textBaseline='middle';x.fillText('OXYGEN',256,66);
 // bar meter: 10 segments
 for(let i=0;i<10;i++){const on=i<Math.round(v*10),c=i<3?'#FF6B3D':i<5?'#FFC22E':'#3FCF7A';x.fillStyle=on?c:'#d9dee2';x.beginPath();x.roundRect(56+i*41,130+(9-i)*12,32,270-(9-i)*12,8);x.fill()}
 const ok=v>.55;x.fillStyle=ok?'#3FCF7A':'#FF6B3D';x.beginPath();x.roundRect(146,420,220,74,22);x.fill();x.fillStyle='#121211';x.font='52px AB';x.fillText(ok?'OK':'LOW',256,459);gt.needsUpdate=true}
// ---------- host (plant: hard hat + safety glasses) with a handheld oxygen meter and probe
const host=F.person(S,-3.6,2.6,{host:true,hat:'on',glasses:true,r:.4});host.scale.setScalar(1.15);
const meter=add(host,F.rbox(.22,.32,.08,.03),M(0xffc21a),.42,1.05,.35,false);add(meter,new T.PlaneGeometry(.15,.12),new T.MeshBasicMaterial({color:0x3fcf7a}),0,.05,.045,false);
const probe=new T.Group;S.add(probe);add(probe,new T.CylinderGeometry(.06,.06,1.6,10),M(0x2b3035),0,0,0);add(probe,new T.CylinderGeometry(.09,.09,.3,10),M(0xffc21a),0,.95,0);
const cable=add(S,new T.CylinderGeometry(.02,.02,1,6),M(0x1d2226),0,0,0,false);
// ---------- instanced: tailings gold specks, blower air puffs
const I=(geo,mat,n,p=S)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;p.add(m);return m};
const dm=new T.Object3D,put=(m,i,x,y,z,s)=>{dm.position.set(x,y,z);dm.scale.setScalar(Math.max(s,.0001));dm.rotation.set(i,i*2,0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix)};
const tg=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:GOLD,metalness:.8,roughness:.3,emissive:0x6a4a00}),36),TG=Array.from({length:36},()=>[rnd(),rnd(),rnd()]);
const ore2=I(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color:0x7d6a5a,flatShading:true}),50),TO=Array.from({length:50},()=>[rnd(),rnd(),rnd()]);
// ---------- micro world (far away, own background)
const MW=new T.Group;MW.position.set(400,0,0);S.add(MW);
add(MW,new T.PlaneGeometry(60,40),new T.MeshBasicMaterial({color:0x0d5f56}),0,0,-8,false);
const grain=new T.Mesh(new T.IcosahedronGeometry(1.5,1),new T.MeshStandardMaterial({color:0x8c6a50,flatShading:true,roughness:.9}));grain.position.set(0,-1.6,0);MW.add(grain);
const gspots=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:GOLD,metalness:.8,roughness:.3,emissive:0x5a3a00}),26,MW),AD=Array.from({length:26},()=>{const v=new T.Vector3(rnd()-.5,rnd()-.1,rnd()).normalize().multiplyScalar(1.45);return[v,rnd()]});
const sulM=new T.MeshStandardMaterial({color:0x9a8a5e,metalness:.4,roughness:.45,flatShading:true});
const sul=[[-2.1,2.4,-.5,1],[2.0,3.0,-.8,.95],[-2.2,-3.9,-.4,.9],[2.1,-4.1,-.6,.95]].map(([x,y,z,s])=>{const m=new T.Mesh(new T.OctahedronGeometry(1,0),sulM);m.position.set(x,y,z);m.scale.setScalar(s);MW.add(m);return m});
const NO=24,oA=I(new T.SphereGeometry(1,14,10),new T.MeshLambertMaterial({color:OXY,emissive:0x3a5a70}),NO,MW),oB=I(new T.SphereGeometry(1,14,10),new T.MeshLambertMaterial({color:OXY,emissive:0x3a5a70}),NO,MW);
const OD=Array.from({length:NO},(_,i)=>[rnd()*6.283,5+rnd()*3,rnd(),i%4]);
const NC=14,cA=I(new T.SphereGeometry(1,12,10),new T.MeshLambertMaterial({color:0x3ff0d2,emissive:0x0f7c6a}),NC,MW),cB=I(new T.SphereGeometry(1,12,10),new T.MeshLambertMaterial({color:0x9aa8b0,emissive:0x202a30}),NC,MW);
const CA=Array.from({length:NC},(_,i)=>[i/NC*6.283,2.5+rnd()*.5,rnd()]);
// ---------- timing (video time = voice time + 0.1 s)
const ST=[0,3.1,6.6,9.1,12.8,15.0,17.2,22.5,28.2,31.4,35.7],VO=39.1,END=3.1;window.TOTAL=VO+END;window.SHOTS=ST;
const CAP=[[3.04,"It looks *normal.*"],[4.32,"*Cyanide* in,"],[5.36,"*pH* right."],[6.56,"But *gold* can't"],[7.44,"*dissolve without*"],[8.24,"*oxygen.*"],[9.12,"So when the *air*"],[9.76,"*runs low,*"],[10.64,"leaching *slows*"],[11.6,"*right down...*"],[12.72,"and *gold walks out*"],[13.76,"with the *tailings.*"],[14.96,"Here's the part"],[15.6,"most plants *miss:*"],[17.12,"some *minerals*"],[17.76,"in the ore,"],[18.56,"like certain"],[19.04,"*sulphides,*"],[19.96,"*eat the oxygen*"],[20.72,"before the *gold*"],[21.52,"gets *any.*"],[22.48,"The *fix:*"],[23.6,"measure *dissolved*"],[24.32,"*oxygen* in"],[25.04,"*every tank*"],[25.68,"with a *probe,*"],[26.52,"and keep the"],[27.04,"*air flowing.*"],[28.24,"*Blocked* air line?"],[29.28,"*Lock it out*"],[29.96,"before you"],[30.4,"*clear it.*"],[31.32,"*Send this* to"],[31.84,"whoever *runs*"],[32.4,"*your leach.*"],[33.28,"How do you"],[33.76,"*check oxygen*"],[34.4,"in *your tanks?*"],[35.68,"*Tomorrow:*"],[36.44,"how *carbon*"],[37.04,"*catches gold*"],[37.84,"you *can't see.*"]].map(([a,b])=>[a+.1,b]);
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
// oxygen level over the whole video (1 = plenty, 0 = none)
function oxAt(t){if(t<9.6)return .85+.04*Math.sin(t*2);if(t<23.6)return mix(.85,.2,ss(9.6,11.8,t))+.02*Math.sin(t*3);return mix(.2,.9,ss(24.2,27.2,t))+.03*Math.sin(t*2)}
window.frame=async function(t,data=true){
let k=ST.length-1;while(k>0&&t<ST[k])k--;const u=t-ST[k];
const A=(a,b,c=99,e=99.4)=>ss(a,b,u)*(1-ss(c,e,u));
const micro=k==2||k==5||k==6;S.background=micro?new T.Color(0x0b2a2e):SKY;S.fog=micro?null:DAY_FOG;
mt.update&&mt.update(t);cv.update(t);cows.forEach((c,i)=>{if(c.head)c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
const ox=oxAt(t);drawGauge(ox);
const locked=k==8?ss(1.2,1.8,u):0;
const airOn=k==8?1-ss(.2,1,u):cl((ox-.15)/.7);
lt.update(t,{air:airOn,gold:.25+.6*cl((ox-.2)/.6),grain:1,auGrain:.9});
fan.rotation.z=t*(2+14*airOn);
lock.visible=k==8;lock.scale.setScalar(.001+locked);shk.position.y=.11+(1-locked)*.08;tag.rotation.y=Math.sin(t*2)*.2;
// tailings: gold specks riding the pipe (low-oxygen shots) + ore
const spill=(k==3||k==4)?1:0;
TG.forEach(([a,b,c],i)=>{const f=(a+t*.12)%1,p=tp.getPointAt(f);put(tg,i,p.x+(b-.5)*.2,p.y+(c-.5)*.2,p.z+(b-.5)*.15,spill*(k==4?.12:.08)*(f<.97?1:0))});tg.instanceMatrix.needsUpdate=true;
TO.forEach(([a,b,c],i)=>{const f=(a+t*.12)%1,p=tp.getPointAt(f);put(ore2,i,p.x+(c-.5)*.22,p.y+(b-.5)*.2,p.z+(c-.5)*.15,.06)});ore2.instanceMatrix.needsUpdate=true;
// micro world
grain.rotation.y=t*.2;
const oxMicro=k==2?1-ss(1.3,2.1,u):k==5?1:k==6?1:0;
OD.forEach(([a0,r0,c,grp],i)=>{let x,y,z;const a=a0+t*(.3+.2*c);
  if(k==6){// oxygen flies toward the gold grain but sulphides grab it
    const si=grp,s=sul[si].position,f=((u*.32+c)%1);const start=v3(Math.cos(a0)*9,Math.sin(a0)*7,1);const end=v3(s.x,s.y,s.z+.5);const p=start.clone().lerp(end,ss(0,.8,f));x=p.x;y=p.y;z=p.z;
    const sc=.26*(1-ss(.78,.9,f));const q=v3(.2,0,0).applyAxisAngle(v3(0,0,1),a*2);put(oA,i,x-q.x,y-q.y,z,sc);put(oB,i,x+q.x,y+q.y,z,sc);return}
  const rr=k==5?mix(r0,2.2,.6+.4*Math.sin(t+i)):mix(r0,2.3,.7);x=Math.cos(a)*rr*1.2;y=-1.6+Math.sin(a)*rr*.8;z=.6+Math.sin(a*1.3)*.5;
  const q=v3(.2,0,0).applyAxisAngle(v3(0,0,1),a*2);const sc=.26*oxMicro;put(oA,i,x-q.x,y-q.y,z,sc);put(oB,i,x+q.x,y+q.y,z,sc)});
oA.instanceMatrix.needsUpdate=oB.instanceMatrix.needsUpdate=true;
const cyOn=(k==2||k==5||k==6)?1:0;
CA.forEach(([a0,r0,c],i)=>{const a=a0+t*(.4+.2*c);const x=Math.cos(a)*r0*1.2,y=-1.6+Math.sin(a)*r0*.8,z=.9+Math.sin(a*1.7)*.4;const q=v3(.2,0,0).applyAxisAngle(v3(0,0,1),a*2+1);put(cA,i,x-q.x,y-q.y,z,.24*cyOn);put(cB,i,x+q.x,y+q.y,z,.22*cyOn)});
cA.instanceMatrix.needsUpdate=cB.instanceMatrix.needsUpdate=true;
// gold atoms lift off only while oxygen is there
AD.forEach(([vv,r],i)=>{let s=0,f=0;if(k==2){const stop=ss(1.5,2.2,u);f=((Math.min(u,1.9)*.35+r)%1);s=(.1+.04*r)*(f<.9?1:0);if(stop>0&&f>.05)f=f}else if(k==5){f=0;s=.1+.04*r}else if(k==6){f=0;s=.1+.04*r}
  const p=vv.clone().multiplyScalar(1+f*2.2);put(gspots,i,p.x,p.y-1.6+f*.8,p.z,s)});gspots.instanceMatrix.needsUpdate=true;
sul.forEach((m,i)=>{m.visible=k==6;m.rotation.y=t*.4+i;m.rotation.x=t*.25+i;const pulse=k==6?1+.08*Math.max(0,Math.sin((u*.32+i*.25)*6.283*1)):1;m.scale.setScalar([1,.95,.9,.95][i]*pulse)});
// host + probe
const hp=k==7||k==9?[1.9,3.1]:k==8?[-5.9,2.3]:[-3.6,2.6];host.position.set(hp[0],0,hp[1]);host.rotation.y=k==7?-.25:k==8?.6:k==9?.1:.4;
F.animatePerson(host,t,{talk:k==9?1:k==7?.5:0,wave:k==9?ss(.2,.7,u)*(1-ss(2.6,3.1,u)):0});
if(k==7){host.arms[1].rotation.z=1.25;host.arms[1].rotation.x=-.6}else if(k==8){host.arms[1].rotation.z=.9;host.arms[1].rotation.x=-.9}else{host.arms[1].rotation.x=0}
const pIn=k==7?ss(.3,1.4,u):0;probe.visible=k==7;probe.position.set(1.2,mix(6.2,4.6,pIn),.6);
cable.visible=k==7;{const a=v3(1.2,probe.position.y+.9,.6),b=v3(1.9+.45,1.5,3.5);cable.position.copy(a.clone().lerp(b,.5));cable.scale.set(1,a.distanceTo(b),1);cable.lookAt(b);cable.rotateX(Math.PI/2)}
// cameras
[()=>key([[0,[0,21,5.5],[0,1.2,-.4]],[3.1,[.5,19,6.5],[0,1.4,-.2]]],u),// top-down into the tank (cover)
()=>key([[0,[6.5,4.2,15],[.5,3.2,0]],[3.5,[4.8,3.8,13],[.5,3,0]]],u),
()=>key([[0,[400,1,15],[400,-.6,0]],[2.5,[400.6,.6,13],[400,-.9,0]]],u),
()=>key([[0,[-1,3.2,11],[-.6,1.6,0]],[3.7,[-.4,2.6,9.2],[-.4,1.4,0]]],u),
()=>key([[0,[6.5,2.9,8.6],[6.8,-.2,1.6]],[2.2,[10,2.8,9],[10.4,-.3,2.2]]],u),
()=>key([[0,[3,4.2,13],[0,2.6,0]],[2.2,[1.2,3.2,8],[0,2.2,0]]],u),
()=>key([[0,[400,1,15.5],[400,-.5,0]],[5.3,[400.5,.2,13],[400,-.6,0]]],u),
()=>key([[0,[6.5,5,12.5],[1.6,4,1]],[2.5,[5.2,4.6,11],[1.6,3.6,1]],[5.7,[6.8,3.6,11],[3.8,2.8,1.8]]],u),
()=>key([[0,[-2.4,2.6,7.5],[-5.2,.8,1.2]],[3.2,[-3,2.1,6.2],[-5.2,.7,1.2]]],u),
()=>key([[0,[4.6,3.4,10.5],[1.9,2.2,3]],[4.3,[3.4,3.1,9.5],[1.9,2.1,3]]],u),
()=>key([[0,[3.4,3.1,9.5],[1.9,2.1,3]],[3.4,[-4,15,40],[0,2,-10]]],u)][k]();
cam.updateMatrixWorld();if(t<VO+.6){R.render(S,cam);g.drawImage(R.domElement,0,0)}
if(!window.NOCAP){
if(k==1){label('Cyanide in',-.5,4.3,0,320,520,A(1.2,1.5),'#7dffa0',0,'tick');label('pH 10.5',-1.2,3.2,0,340,700,A(2.2,2.5),'#7dffa0',0,'tick');label('Oxygen meter',4.6,3.9,2.2,760,600,A(.3,.6),'#ffffff','looks fine... for now')}
if(k==2){chip('Oxygen + cyanide = gold dissolves',W/2,380,A(.2,.5,1.4,1.7),'#3FCF7A','tick');chip('No oxygen, no dissolving',W/2,380,A(1.7,2),'#FFFFFF','warn');label('Oxygen',400-2.5,1.4,.6,300,620,A(.4,.7,1.3,1.6),'#dff3ff')}
if(k==3){label('Air runs low',-1.6,.5,.2,320,560,A(.8,1.1),'#ff9d6b','fewer bubbles','warn');label('Oxygen LOW',4.6,3.6,2.2,760,760,A(1.8,2.1),'#ff9d6b',0,'warn')}
if(k==4){label('Gold lost to tailings',10,.5,2.4,600,520,A(.3,.6),'#ffd23a','never dissolved','warn')}
if(k==5){chip('The part most plants miss',W/2,380,A(.1,.4),'#E8B23A')}
if(k==6){label('Sulphide minerals',400-2.1,2.4,-.5,320,420,A(.6,.9),'#ff9d6b','eat oxygen first','warn');label('Gold waits',400,-.4,1,760,760,A(2.2,2.5),'#ffd23a','no oxygen left')}
if(k==7){chip('The fix',W/2,380,A(.1,.4,1.2,1.5),'#E8B23A');label('Dissolved oxygen probe',1.2,5.2,.6,560,460,A(1.2,1.5),'#7dffa0','every tank','tick');label('Keep the air flowing',-1.6,.5,.3,330,800,A(4.4,4.7),'#7dffa0',0,'tick')}
if(k==8){label('Lock out first',-5.1,.9,1.5,560,520,A(1.2,1.5),'#ff9d6b','then clear the air line','warn');chip('No lock-out, no hands in',W/2,380,A(2,2.3),'#FFFFFF','warn')}
if(k==9){chip('Send this to whoever runs your leach',W/2,380,A(.1,.4,1.9,2.2),'#E8B23A');chip('How do you check oxygen?',W/2,380,A(2.1,2.4),'#FFFFFF')}
if(k==10)chip('Next: how carbon catches gold',W/2,380,A(.2,.5),'#E8B23A');
if(t>1.6)caption(t>=2.74?t:0);
titleCard(g,W,H,['WHY IS THIS TANK','QUIETLY LOSING','GOLD?'],{style:'badge',scheme:'gold',hl:2,badge:'LEACH TANK',a:1-ss(2.5,2.9,t)})}
if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{top:'LEACH TANK SERIES',line:'No oxygen, no dissolving.'});
return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
