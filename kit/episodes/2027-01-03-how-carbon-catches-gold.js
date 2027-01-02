// Aurik Prime · Leach tank part 6 · How do you catch gold you can't see? (activated carbon in CIL)
// Plant at Aurik Prime Farm: a row of four cut-away CIL tanks (kit leachTank) with black carbon granules inside,
// interstage screens, a pulp launder (pulp flows left to right) and a carbon transfer line (carbon pumped right to left),
// a tailings pipe where fine carbon escapes through a worn screen, the host in full PPE, a lock-out padlock and tag.
// Micro world: a coconut shell becomes an activated carbon granule full of pores; inside a pore, dissolved gold sticks to the walls.
import * as T from 'three';
import {endCard,titleCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:-160});
sun.position.set(-14,22,16);sun.target.position.set(0,0,-2);
F.reseed(31);const rnd=F.rnd,cl=F.cl,ss=F.ss,mix=F.mix,add=F.add,M=F.M,P=F.P,box=F.box;
const GOLD=0xffc22e,TEAL=0x19c9b0;
const SKY=S.background,DAY_FOG=S.fog;
// ---------- farm around the plant
F.ground(S,{size:260});
const mt=F.mountains(S,{z:-90,fallX:-18});
const pad=new T.Mesh(new T.PlaneGeometry(34,14),M(0xb9b4a8));pad.rotation.x=-Math.PI/2;pad.position.set(0,.02,0);pad.receiveShadow=true;S.add(pad);
const TX=[-9,-3,3,9],TR=2.4,TH=4.4,LV=3.8;
const tanks=TX.map(x=>F.leachTank(S,x,0,{r:TR,h:TH,level:LV}));
for(const[x,z]of[[-14,-10],[-6,-12],[5,-12]])F.steelTank(S,x,z,{r:2.2,h:4.4});
F.silo(S,-19,-9,{r:1.4,h:6});F.silo(S,14,-12,{r:1.3,h:5.5});
const cv=F.conveyor(S,-28,0,-8,-16,5,-9);
F.waterTower(S,24,-16);F.lab(S,-27,-14,.5);
F.lodge(S,-36,0,.6);F.flowers(S,-33,4,6,2,30);
F.fence(S,22,4,44,4);F.fence(S,22,4,22,-6);
const cows=[[30,-1,0xffffff,.6],[35,-3,0x8a5a3a,-.8],[40,1,0xffffff,2.4]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
for(const[x,z,s]of[[-18,-2,1.3],[19,-3,1.3],[46,-8,1.5],[-40,-12,1.6],[10,-22,1.6],[-24,6,1.2]])F.tree(S,x,0,z,s,0);
for(let i=0;i<14;i++){const x=-30+rnd()*60,z=6+rnd()*6;if(Math.abs(x)<15)continue;F.bush(S,x,0,z,.4+rnd()*.4)}
// walkway in front of the tanks
add(S,box(26,.12,1.6),M(0x5d6a70),0,.06,3.4);F.rail(S,[[-13,4.15],[13,4.15]],.12);
// ---------- pulp launders between tanks (open troughs, pulp flows left -> right)
const laM=P(0xc9d1d8,{metalness:.5,roughness:.35}),pulpM=new T.MeshLambertMaterial({color:TEAL,emissive:0x0a6b5e});
for(let i=0;i<3;i++){const x0=TX[i]+TR-.2,x1=TX[i+1]-TR+.2,L=x1-x0,xm=(x0+x1)/2;add(S,box(L,.35,.7),laM,xm,TH-.55,-.9);add(S,box(L,.08,.5),pulpM,xm,TH-.42,-.9,false)}
// interstage screens: short mesh cylinders at each tank's outlet (right side, just under the launder)
const scrM=new T.MeshStandardMaterial({color:0x9aa4ad,metalness:.6,roughness:.4,wireframe:true}),scrC=M(0x6d7780);
const screens=TX.map(x=>{const G=new T.Group;S.add(G);G.position.set(x+TR-.75,TH-.9,-.9);add(G,new T.CylinderGeometry(.42,.42,1.2,14,4,true),scrM,0,0,0,false);add(G,new T.CylinderGeometry(.44,.44,.1,14),scrC,0,.6,0);return G});
// carbon transfer line above the tanks (carbon pumped right -> left)
const ctp=new T.CatmullRomCurve3([new T.Vector3(10.2,TH+.2,-.4),new T.Vector3(9,TH+1.4,-.4),new T.Vector3(3,TH+1.4,-.4),new T.Vector3(-3,TH+1.4,-.4),new T.Vector3(-9,TH+1.4,-.4),new T.Vector3(-10.2,TH+.2,-.4)]);
add(S,new T.TubeGeometry(ctp,80,.22,12,false),new T.MeshStandardMaterial({color:0xa9c6d2,transparent:true,opacity:.3,roughness:.2,depthWrite:false}),0,0,0,false);
for(const x of[-6,0,6])add(S,new T.CylinderGeometry(.06,.06,1.4,8),M(0x6d7780),x,TH+.7,-.4);
// fresh carbon hopper on the right, loaded carbon to stripping on the left (simple bins)
const hop=new T.Group;S.add(hop);hop.position.set(13.2,0,-.6);add(hop,new T.CylinderGeometry(1,.4,1.4,16),P(0x2f7fd0,{metalness:.3}),0,4.6,0);for(const[a,b]of[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])add(hop,new T.CylinderGeometry(.06,.06,3.9,8),M(0x6d7780),a,1.95,b);
const strip=new T.Group;S.add(strip);strip.position.set(-13.4,0,-.6);add(strip,F.rbox(1.8,2.6,1.8,.15),P(0xe8b23a,{metalness:.3}),0,1.3,0);add(strip,new T.CylinderGeometry(.3,.3,1.2,12),M(0xc9d1d8),0,3.2,0);
// tailings pipe from the last tank to a tailings pond (see-through cut-away)
const tp=new T.CatmullRomCurve3([new T.Vector3(11.2,1,.2),new T.Vector3(13,.8,1.6),new T.Vector3(16,.6,2.6),new T.Vector3(19.5,.4,3)]);
add(S,new T.TubeGeometry(tp,60,.32,16,false),new T.MeshStandardMaterial({color:0xa9c6d2,transparent:true,opacity:.28,roughness:.2,depthWrite:false}),0,0,0,false);
add(S,new T.TubeGeometry(tp,60,.2,12,false),new T.MeshLambertMaterial({color:0xb89a72,emissive:0x2a2010}),0,0,0,false);
const pond=new T.Mesh(new T.CircleGeometry(3.4,40),M(0x8f8578));pond.rotation.x=-Math.PI/2;pond.position.set(23,.05,3.5);S.add(pond);
const bank=new T.Mesh(new T.TorusGeometry(3.5,.35,8,40),M(0xa4502e));bank.rotation.x=-Math.PI/2;bank.position.set(23,.1,3.5);S.add(bank);
// isolator valve on the last tank's feed line with lock-out padlock + tag
const valve=new T.Group;S.add(valve);valve.position.set(6.2,.55,1.5);
const fl=add(S,new T.CylinderGeometry(.13,.13,3,12),P(0x3d6f8e),6.2,.55,.2);fl.rotation.x=Math.PI/2;
add(valve,new T.CylinderGeometry(.22,.22,.36,14),P(0xc9d1d8,{metalness:.5}),0,0,0);add(valve,new T.CylinderGeometry(.04,.04,.5,8),M(0x5d6a70),0,.35,0);
const wheel=add(valve,new T.TorusGeometry(.3,.05,8,24),M(0xff6b3d),0,.62,0);wheel.rotation.x=Math.PI/2;
const lock=new T.Group;valve.add(lock);lock.position.set(.12,.42,.3);
add(lock,F.rbox(.24,.22,.12,.04),M(0xff6b3d),0,0,0);const shk=add(lock,new T.TorusGeometry(.08,.025,6,16,Math.PI),P(0xc9d1d8,{metalness:.7}),0,.11,0);
const tagC=document.createElement('canvas');tagC.width=128;tagC.height=200;{const x=tagC.getContext('2d');x.fillStyle='#ffc21a';x.fillRect(0,0,128,200);x.fillStyle='#1d2226';x.fillRect(0,0,128,26);x.fillStyle='#FF6B3D';x.beginPath();x.moveTo(64,60);x.lineTo(112,150);x.lineTo(16,150);x.closePath();x.fill();x.fillStyle='#1d2226';x.fillRect(58,88,12,36);x.fillRect(58,132,12,10)}
const tagT=new T.CanvasTexture(tagC);tagT.colorSpace=T.SRGBColorSpace;const tag=add(lock,new T.PlaneGeometry(.26,.4),new T.MeshBasicMaterial({map:tagT,side:T.DoubleSide}),0,-.33,.02,false);
// ---------- host (plant: hard hat + safety glasses)
const host=F.person(S,7.2,3.1,{host:true,hat:'on',glasses:true,r:-.3});host.scale.setScalar(1.15);
// ---------- instanced helpers
const I=(geo,mat,n,p=S)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;p.add(m);return m};
const dm=new T.Object3D,put=(m,i,x,y,z,s)=>{dm.position.set(x,y,z);dm.scale.setScalar(Math.max(s,.0001));dm.rotation.set(i,i*2,i*.7);dm.updateMatrix();m.setMatrixAt(i,dm.matrix)};
// carbon granules in each tank (upstream tanks carry more gold: warmer sheen)
const NCG=70;const carb=TX.map((x,j)=>{const ld=[1,.66,.33,0][j];const m=I(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:new T.Color(0x1c1c1c).lerp(new T.Color(0x4a3a1a),ld),emissive:new T.Color(0x000000).lerp(new T.Color(0x5a3c00),ld),roughness:.6,metalness:.2,flatShading:true}),NCG);
  return{m,x,D:Array.from({length:NCG},()=>[rnd(),rnd(),rnd(),rnd()])}});
// carbon moving in the transfer line, pulp specks in the launders, fine carbon + gold in the tailings pipe
const lineC=I(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x1c1c1c,roughness:.6,flatShading:true}),40),LC=Array.from({length:40},()=>[rnd(),rnd(),rnd()]);
const fineC=I(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x242424,emissive:0x2a1c00,flatShading:true}),40),FC=Array.from({length:40},()=>[rnd(),rnd(),rnd()]);
const fineG=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:GOLD,metalness:.8,roughness:.3,emissive:0x6a4a00}),24),FG=Array.from({length:24},()=>[rnd(),rnd(),rnd()]);
// falling carbon into the first shot's tank (carbon goes in)
const dropC=I(new T.DodecahedronGeometry(1,0),new T.MeshStandardMaterial({color:0x1c1c1c,roughness:.6,flatShading:true}),40),DC=Array.from({length:40},()=>[rnd(),rnd(),rnd()]);
// ---------- micro world (far away, own background)
const MW=new T.Group;MW.position.set(400,0,0);S.add(MW);
add(MW,new T.PlaneGeometry(80,60),new T.MeshBasicMaterial({color:0x0d5f56}),0,0,-10,false);
// soft floating pulp specks in the micro background
const mspk=I(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0x3fe0c6,transparent:true,opacity:.5}),60,MW),MS=Array.from({length:60},()=>[rnd(),rnd(),rnd()]);
// activated carbon granule: lumpy dark rock with pores (dark pits) and a few gold-filled pores
const gg=new T.IcosahedronGeometry(2.2,4);{const q=gg.attributes.position;for(let i=0;i<q.count;i++){const v=new T.Vector3(q.getX(i),q.getY(i),q.getZ(i));const k=1+.08*Math.sin(v.x*2.1+v.y*1.3)+.06*Math.sin(v.z*3.1-v.y*2.2)+.05*Math.sin(v.x*5+v.z*4);v.multiplyScalar(k);q.setXYZ(i,v.x,v.y*.9,v.z)}gg.computeVertexNormals()}
const gran=new T.Group;MW.add(gran);gran.position.set(0,-1.2,0);
const granM=new T.MeshStandardMaterial({color:0x2e2e2e,roughness:.85,metalness:.1,flatShading:true});add(gran,gg,granM,0,0,0,false);
const NP=70,pores=I(new T.CircleGeometry(1,14),new T.MeshBasicMaterial({color:0x050505,side:T.DoubleSide}),NP,gran),PD=[];
const goldP=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:GOLD,metalness:.8,roughness:.3,emissive:0x7a5200}),NP,gran);
{const up=new T.Vector3(0,0,1);for(let i=0;i<NP;i++){const n=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();const r=2.2*(1+.08*Math.sin(n.x*2.2*2.1+n.y*2.2*1.3)+.06*Math.sin(n.z*2.2*3.1-n.y*2.2*2.2)+.05*Math.sin(n.x*11+n.z*8.8));
  const p=n.clone().multiplyScalar(r*1.005);p.y*=.9;const s=.08+rnd()*.14;dm.position.copy(p);dm.quaternion.setFromUnitVectors(up,n);dm.scale.setScalar(s);dm.updateMatrix();pores.setMatrixAt(i,dm.matrix);PD.push([p,n,s,rnd()])}
  dm.quaternion.identity();}
// coconut shell half (brown outside, white inside) that becomes carbon
const coco=new T.Group;MW.add(coco);coco.position.set(-4.2,-1.2,0);
add(coco,new T.SphereGeometry(1.5,36,18,0,Math.PI*2,0,Math.PI/2),M(0x7a4a2a,{side:T.FrontSide}),0,0,0,false).rotation.x=Math.PI*.78;
add(coco,new T.SphereGeometry(1.44,36,18,0,Math.PI*2,0,Math.PI/2),M(0xf2ece0,{side:T.BackSide}),0,0,0,false).rotation.x=Math.PI*.78;
const hair=I(new T.CylinderGeometry(.015,.015,.35,4),M(0x5a3a20),80,coco);{const up=new T.Vector3(0,1,0);for(let i=0;i<80;i++){const th=rnd()*6.283,ph=rnd()*1.4;const n=new T.Vector3(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th)).applyAxisAngle(new T.Vector3(1,0,0),Math.PI*.78);dm.position.copy(n.clone().multiplyScalar(1.52));dm.quaternion.setFromUnitVectors(up,n);dm.scale.setScalar(1);dm.updateMatrix();hair.setMatrixAt(i,dm.matrix)}dm.quaternion.identity()}
// arrow from coconut to carbon (simple 3D chevron)
const arr=new T.Group;MW.add(arr);arr.position.set(-2.05,-1.2,.4);{const s=new T.Shape();s.moveTo(-.5,.18);s.lineTo(.15,.18);s.lineTo(.15,.42);s.lineTo(.62,0);s.lineTo(.15,-.42);s.lineTo(.15,-.18);s.lineTo(-.5,-.18);s.closePath();add(arr,new T.ShapeGeometry(s),new T.MeshBasicMaterial({color:0xE8B23A}),0,0,0,false)}
// pore tunnel (inside one pore): dark rough walls, gold-cyanide specks fly in and stick
const PT=new T.Group;PT.position.set(400,60,0);S.add(PT);
const wc=document.createElement('canvas');wc.width=512;wc.height=512;{const x=wc.getContext('2d');x.fillStyle='#262626';x.fillRect(0,0,512,512);for(let i=0;i<1400;i++){x.fillStyle=['#1a1a1a','#333','#3d3d3d','#121212','#2a2a2a'][i%5];x.globalAlpha=.5;x.beginPath();x.arc(rnd()*512,rnd()*512,3+rnd()*14,0,7);x.fill()}}
const wt=new T.CanvasTexture(wc);wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(3,4);wt.colorSpace=T.SRGBColorSpace;
const tun=add(PT,new T.CylinderGeometry(2.6,1.6,26,40,12,true),new T.MeshStandardMaterial({map:wt,color:0x8a8a8a,roughness:.9,side:T.BackSide}),0,0,-12,false);tun.rotation.x=Math.PI/2;
const tl=new T.PointLight(0xfff2d0,60,30,1.6);tl.position.set(0,.5,3);PT.add(tl);
const glowEnd=F.glow(PT,0x3fe0c6,0,0,-24,8,.5);
const NG2=18,auT=I(new T.SphereGeometry(1,16,12),new T.MeshStandardMaterial({color:GOLD,metalness:.7,roughness:.3,emissive:0x7a5200}),NG2,PT),cnA=I(new T.SphereGeometry(1,10,8),new T.MeshLambertMaterial({color:0x3ff0d2,emissive:0x0f7c6a}),NG2,PT),cnB=I(new T.SphereGeometry(1,10,8),new T.MeshLambertMaterial({color:0x3ff0d2,emissive:0x0f7c6a}),NG2,PT);
const TG=Array.from({length:NG2},(_,i)=>{const a=rnd()*6.283,z=-2-i*.9-rnd()*.5;const r=mix(2.35,1.9,cl((-z)/20));return{a,z,r,t0:i*.09+rnd()*.15,w:rnd()}});
// ---------- timing (video time = voice time + 0.1 s)
const ST=[0,2.6,6.4,8.1,11.2,13.1,15.5,16.8,20.4,23.5,26.8,29.6,32.0,34.9,37.4],VO=40.3,END=3.1;window.TOTAL=VO+END;window.SHOTS=ST;
const CAP=[[2.56,"Once *cyanide*"],[3.36,"*dissolves* it,"],[4.32,"the *gold* is"],[4.96,"*hidden* in"],[5.28,"the *liquid.*"],[6.4,"So you *catch it*"],[7.04,"with *carbon.*"],[8.08,"*Activated carbon,*"],[9.52,"often made from"],[10.08,"*coconut shells,*"],[11.12,"is full of"],[11.92,"*tiny pores,*"],[13.04,"and *dissolved gold*"],[14.0,"*sticks inside* them."],[15.44,"Here's the"],[15.84,"*clever part.*"],[16.8,"*Screens* keep"],[17.52,"the *carbon*"],[18.0,"in *each tank*"],[18.8,"while the *pulp*"],[19.44,"*flows on,*"],[20.32,"and the *carbon*"],[20.96,"is *pumped backwards,*"],[22.36,"*against the flow.*"],[23.48,"So the *freshest*"],[24.36,"*carbon* meets"],[24.88,"the *last traces*"],[25.84,"of *gold.*"],[26.76,"*Lose fine carbon,*"],[27.88,"and you *lose*"],[28.4,"the *gold* on it."],[29.52,"*Send this* to"],[30.08,"whoever *looks after*"],[30.96,"*your screens.*"],[31.96,"And *only clean*"],[32.72,"a *screen* with"],[33.36,"the tank"],[33.84,"*locked out.*"],[34.88,"What's your"],[35.28,"*plant's biggest*"],[36.0,"*carbon headache?*"],[37.36,"*Tomorrow:*"],[38.12,"why *gold stays*"],[39.12,"in *your tailings.*"]].map(([a,b])=>[a+.1,b]);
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
// flow arrow drawn over the picture between two 3D points, with a moving dash and a label pill
function flowArrow(p0,p1,a,col,txt,t,dir=1){if(a<=0)return;const[x0,y0]=pr(...p0),[x1,y1]=pr(...p1);g.save();g.globalAlpha=cl(a);
  g.lineCap='round';g.strokeStyle='rgba(18,18,17,.75)';g.lineWidth=30;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=col;g.lineWidth=16;g.setLineDash([36,28]);g.lineDashOffset=-t*120;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.setLineDash([]);
  const an=Math.atan2(y1-y0,x1-x0);g.translate(x1,y1);g.rotate(an);g.fillStyle=col;g.strokeStyle='rgba(18,18,17,.75)';g.lineWidth=6;g.beginPath();g.moveTo(26,0);g.lineTo(-22,-28);g.lineTo(-22,28);g.closePath();g.stroke();g.fill();g.restore();
  if(txt){g.save();g.globalAlpha=cl(a);g.font='700 40px AR';const w=g.measureText(txt).width+48;let mx=cl((x0+x1)/2,w/2+SAFE.side,W-w/2-SAFE.side),my=cl((y0+y1)/2-62,SAFE.top+40,SAFE.caption-160);g.fillStyle='rgba(22,27,31,.92)';g.beginPath();g.roundRect(mx-w/2,my-36,w,72,18);g.fill();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,mx,my+2);g.restore()}}
function caption(t){let i=-1;for(let k=0;k<CAP.length;k++)if(CAP[k][0]<=t)i=k;if(i<0||t>VO)return;const t0=CAP[i][0],e=cl((t-t0)/.13),s=.86+.14*(1-Math.pow(1-e,3));
  g.save();g.translate(W/2,SAFE.caption);g.font='94px AB';g.textBaseline='middle';const P2=CAP[i][1].split('*').map((t,j)=>[t,j%2]),w=P2.reduce((a,[t])=>a+g.measureText(t).width,0),f=Math.min(1,840/w)*s;g.scale(f,f);g.globalAlpha=cl(e*2);
  let x=-w/2;g.textAlign='left';g.lineJoin='round';for(const pass of[0,1]){let X=x;for(const[t,hl]of P2){if(!pass){g.strokeStyle='#15191c';g.lineWidth=26;g.strokeText(t,X,0)}else{g.fillStyle=hl?'#ffd23a':'#fff';g.fillText(t,X,0)}X+=g.measureText(t).width}}g.restore()}
window.frame=async function(t,data=true){
let k=ST.length-1;while(k>0&&t<ST[k])k--;const u=t-ST[k];
const A=(a,b,c=99,e=99.4)=>ss(a,b,u)*(1-ss(c,e,u));
const micro=k==0||k==3||k==4,pore=k==5;S.background=(micro||pore)?new T.Color(pore?0x0a0a0a:0x0b2a2e):SKY;S.fog=(micro||pore)?null:DAY_FOG;
mt.update&&mt.update(t);cv.update(t);cows.forEach((c,i)=>{if(c.head)c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
// tanks: dissolved gold falls from the first tank to the last (last traces)
tanks.forEach((tk,j)=>tk.update(t+j*1.3,{air:.7,gold:k==1?.9:[.95,.6,.32,.12][j],grain:1,auGrain:0}));
// carbon granules swirling in each tank (hidden in the first shot before carbon goes in)
const carbOn=k==1?0:k==2?ss(.4,1.6,u):1;
carb.forEach(({m,x,D},j)=>{const show=(k==2&&j!=0)?1:carbOn;for(let i=0;i<NCG;i++){const[a,b,c,d]=D[i];const rad=.35+1.9*b,y=.3+(LV-.6)*((c+t*.015*(d+.3))%1),th=a*6.283+t*(.2+.2*d);put(m,i,x+Math.cos(th)*rad,y,-Math.abs(Math.sin(th))*rad*.97-.05,show*(.08+.05*d))}m.instanceMatrix.needsUpdate=true});
// carbon dropping into the first tank (shot 2)
DC.forEach(([a,b,c],i)=>{const f=k==2?cl((u-.1-c*.9)/1):0;const x=TX[0]+(a-.5)*2.6,z=-(b)*1.6-.2;put(dropC,i,x,mix(TH+3.2,LV-.2,f*f),z,(f>0&&f<1)?.11:0)});dropC.instanceMatrix.needsUpdate=true;
// transfer line carbon: right -> left, visible in the row shots
const lineOn=(k>=8&&k<=9)?1:(k>=6&&k<=13)?.6:0;LC.forEach(([a,b,c],i)=>{const f=(a+t*.09)%1,p=ctp.getPointAt(f);put(lineC,i,p.x+(b-.5)*.18,p.y+(c-.5)*.18,p.z+(b-.5)*.15,lineOn*.1)});lineC.instanceMatrix.needsUpdate=true;
// fine carbon + gold escaping to tailings (worn screen shot)
const spill=k==10?1:0;FC.forEach(([a,b,c],i)=>{const f=(a+t*.13)%1,p=tp.getPointAt(f);put(fineC,i,p.x+(b-.5)*.24,p.y+.12+(c-.5)*.16,p.z+(b-.5)*.18,spill*.13*(f<.97?1:0))});fineC.instanceMatrix.needsUpdate=true;
FG.forEach(([a,b,c],i)=>{const f=(a+t*.13)%1,p=tp.getPointAt(f);put(fineG,i,p.x+(c-.5)*.24,p.y+.14+(b-.5)*.14,p.z+(c-.5)*.18,spill*.09*(f<.97?1:0))});fineG.instanceMatrix.needsUpdate=true;
screens.forEach((s,i)=>{s.rotation.y=t*.3;s.scale.setScalar(i==3&&k==10?1.08+.04*Math.sin(t*6):1)});
// lock-out
const locked=k==12?ss(.9,1.5,u):0;lock.visible=k==12;lock.scale.setScalar(.001+locked);shk.position.y=.11+(1-locked)*.08;tag.rotation.y=Math.sin(t*2)*.2;
// micro world: granule, pores, coconut
MS.forEach(([a,b,c],i)=>put(mspk,i,(a-.5)*26,(b-.5)*34+Math.sin(t*.3+i)*.4,-6+c*4,.05+.05*c));mspk.instanceMatrix.needsUpdate=true;
gran.rotation.y=.4+t*.12;gran.rotation.x=.15*Math.sin(t*.3);
const gFill=k==0?1:k==4?ss(.2,1.6,u):0;
PD.forEach(([p,n,s,r],i)=>{const on=r<.35?gFill*cl((gFill-r)*3):0;put(goldP,i,p.x,p.y,p.z,s*.55*on)});goldP.instanceMatrix.needsUpdate=true;
const cocoF=k==3?1-ss(1.6,2.6,u):0;coco.visible=k==3;coco.scale.setScalar(.001+cocoF);coco.rotation.y=t*.3;arr.visible=k==3;arr.scale.setScalar(.001+ss(.8,1.2,u)*(1-ss(2.2,2.7,u)));
gran.scale.setScalar(k==3?ss(.9,1.8,u):1);
// pore tunnel: gold-cyanide specks fly in and stick to the walls
wt.offset.y=-t*.02;
TG.forEach((q,i)=>{const f=pore?cl((u-q.t0)/.7):0;const st=ss(0,1,f);const a=q.a+(1-st)*.8;const rr=mix(.2+q.w*.5,q.r,st);const z=mix(1,q.z,st);const x=Math.cos(a)*rr,y=Math.sin(a)*rr;const s=pore&&u>=q.t0?.13:0;
  put(auT,i,x,y,z,s);const off=v3(-Math.sin(a),Math.cos(a),0).multiplyScalar(.24*(1-.3*st));put(cnA,i,x+off.x,y+off.y,z,s*.55*(1-st*.7));put(cnB,i,x-off.x,y-off.y,z,s*.55*(1-st*.7))});
auT.instanceMatrix.needsUpdate=cnA.instanceMatrix.needsUpdate=cnB.instanceMatrix.needsUpdate=true;
// host
const hp=k==12?[4.2,2.4]:[7.2,3.1];host.position.set(hp[0],0,hp[1]);host.rotation.y=k==12?.8:-.25;host.visible=k>=9||k==1||k==2;
F.animatePerson(host,t,{talk:k==11||k==13?1:.4,wave:k==13?ss(.2,.7,u)*(1-ss(2.2,2.5,u)):0});
host.arms[1].rotation.x=0;
// cameras
[()=>key([[0,[401.2,1.4,10.5],[400,-1.9,0]],[2.6,[401.6,1.5,10],[400,-1.9,0]]],u),// cover: close-up on the carbon granule
()=>key([[0,[-4.5,5.2,15],[-9,1.6,0]],[3.8,[-5.5,4.8,13.6],[-9,1.6,0]]],u),// first tank: hidden dissolved gold
()=>key([[0,[-7,8,14],[-9,2.4,0]],[1.7,[-7.6,7.4,13],[-9,2.2,0]]],u),// carbon goes in
()=>key([[0,[397.6,1,17],[397.8,-1.6,0]],[2.5,[398.6,1,16],[398.6,-1.6,0]],[3.1,[400,1,12],[400,-1.6,0]]],u),// coconut -> carbon
()=>key([[0,[400,1,12],[400,-1.6,0]],[1.9,[400.4,.8,9.6],[400,-1.7,0]]],u),// pores fill with gold
()=>key([[0,[400,60.2,6],[400,60,-6]],[2.4,[400,60,2.5],[400,60,-8]]],u),// inside a pore
()=>key([[0,[-6,7,12],[-7,2.6,0]],[1.3,[20,11,21],[-2,2,0]]],u),// clever part: pull out over the row
()=>key([[0,[20,11,21],[-2,2,0]],[3.6,[18,10,19],[-2,2.4,0]]],u),// screens + pulp flows on
()=>key([[0,[-17,12,20],[1,3.2,0]],[3.1,[-15,11,18],[1,3.2,0]]],u),// carbon pumped backwards
()=>key([[0,[13,5,10],[9,2.6,0]],[3.3,[12,4.4,8.6],[9,2.4,0]]],u),// freshest carbon, last traces
()=>key([[0,[18,5.5,12.5],[13.6,1.6,.8]],[2.8,[19,5,11.5],[14.6,1.3,1.2]]],u),// fine carbon escaping
()=>key([[0,[9.5,3.3,10.5],[7.6,2.2,2.5]],[2.4,[8.6,3,9.4],[7.4,2.1,2.5]]],u),// share
()=>key([[0,[9,3,8.5],[6.2,1,1.5]],[2.9,[8.4,2.7,7.6],[6.2,.9,1.5]]],u),// lock-out
()=>key([[0,[9,3.2,9.6],[7.2,2.1,3]],[2.5,[8.2,3,8.8],[7.2,2.1,3]]],u),// question
()=>key([[0,[8.2,3,8.8],[7.2,2.1,3]],[3.4,[-3,16,40],[0,2,-8]]],u)][k]();// bridge: rise over the farm
cam.updateMatrixWorld();if(t<VO+.6){R.render(S,cam);g.drawImage(R.domElement,0,0)}
if(!window.NOCAP){
if(k==1){label('Dissolved gold',-9.6,2,-.6,330,520,A(1.2,1.5),'#ffd23a','hidden in the liquid');label('You can\'t see it',-8,3.2,-.4,740,720,A(2.4,2.7),'#ffffff',0,'warn')}
if(k==2){chip('Catch it with carbon',W/2,380,A(.2,.5),'#E8B23A','tick')}
if(k==3){label('Coconut shell',396,-.2,.8,330,520,A(.4,.7,2.2,2.5),'#ffffff');label('Activated carbon',400,.6,1,760,560,A(1.8,2.1),'#ffd23a','full of tiny pores')}
if(k==4){chip('Gold sticks in the pores',W/2,380,A(.6,.9),'#3FCF7A','tick')}
if(k==5){label('Dissolved gold',400+Math.cos(TG[2].a)*1.9,60+Math.sin(TG[2].a)*1.9,TG[2].z,760,560,A(.8,1.1),'#ffd23a','sticks to the walls')}
if(k==6){chip('The clever part',W/2,380,A(.1,.4),'#E8B23A')}
if(k==7){label('Screens',TX[1]+TR-.75,TH-.6,-.9,300,560,A(.2,.5),'#ffffff','keep carbon in each tank');flowArrow([-11,TH+.3,1.5],[11,TH+.3,1.5],A(1.9,2.3),'#3fe0c6','Pulp flows on',t)}
if(k==8){flowArrow([11,TH+2.2,-.4],[-11,TH+2.2,-.4],A(.3,.7),'#E8B23A','Carbon pumped back',-t);label('Loaded carbon',TX[0],2,-.4,300,900,A(1.6,1.9),'#ffd23a','to stripping');label('Fresh carbon',TX[3],2,-.4,780,900,A(2.2,2.5),'#ffffff','goes in last')}
if(k==9){label('Fresh carbon',9.6,1.8,-.6,320,520,A(.6,.9),'#ffffff','meets the last gold','tick');chip('Against the flow = more gold',W/2,380,A(1.9,2.2),'#E8B23A')}
if(k==10){label('Worn screen',TX[3]+TR-.75,TH-.9,-.9,360,520,A(.2,.5),'#ff9d6b','fine carbon escapes','warn');label('Gold lost',16,.6,2.6,760,780,A(1.1,1.4),'#ffd23a','riding on fine carbon','warn')}
if(k==11){chip('Send this to whoever looks after your screens',W/2,380,A(.1,.4),'#E8B23A')}
if(k==12){label('Lock out first',6.3,1,1.8,560,520,A(1,1.3),'#ff9d6b','then clean the screen','warn');chip('No lock-out, no hands in',W/2,380,A(1.6,1.9),'#FFFFFF','warn')}
if(k==13){chip('Your biggest carbon headache?',W/2,380,A(.1,.4),'#FFFFFF')}
if(k==14)chip('Next: why gold stays in tailings',W/2,380,A(.2,.5),'#E8B23A');
if(t>1.6)caption(t>=2.6?t:0);
titleCard(g,W,H,['HOW DO YOU','CATCH GOLD','YOU CAN\'T SEE?'],{style:'top',scheme:'white',hl:2,a:1-ss(2.3,2.7,t)})}
if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{top:'LEACH TANK SERIES',line:'Carbon catches the gold you can\'t see.'});
return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
