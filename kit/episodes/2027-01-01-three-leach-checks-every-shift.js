// Aurik Prime · New Year 2027 · A golden 2027: three checks every shift (pH, oxygen, tailings)
// Opens at the Aurik Prime Farm entrance gate at dusk with fireworks (wide), then the plant in golden light: pH gauge + lime,
// leach tank cutaway with air bubbles, tailings pond + lab sample, host in full PPE; ends rising over the farm into fireworks.
import * as T from 'three';
import {endCard,titleCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:-160});
sun.position.set(-12,22,16);sun.target.position.set(0,0,-2);
F.reseed(27);const rnd=F.rnd,cl=F.cl,ss=F.ss,mix=F.mix,add=F.add,M=F.M,P=F.P,box=F.box;
const HAZ=0xff6b3d,TEAL=0x19c9b0,GOLD=0xffc22e;
const hemi=S.children.find(o=>o.isHemisphereLight);
const GOLDSKY=F.skyTex('gold'),FOG=S.fog;
const DUSK=(()=>{const c=document.createElement('canvas');c.width=8;c.height=512;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,512);q.addColorStop(0,'#141a3a');q.addColorStop(.35,'#2c3a72');q.addColorStop(.55,'#b0607a');q.addColorStop(.66,'#ffb36b');x.fillStyle=q;x.fillRect(0,0,8,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const DFOG=new T.Fog(0x8a6a86,80,230);
// ---------- the farm
F.ground(S,{size:300});
const mt=F.mountains(S,{z:-90,fallX:-18});
const pad=new T.Mesh(new T.CircleGeometry(15,48),M(0xb9b4a8));pad.rotation.x=-Math.PI/2;pad.position.set(0,.02,-2);pad.receiveShadow=true;S.add(pad);
const lt=F.leachTank(S,0,0,{r:3,h:5,level:4.3});
for(const[x,z]of[[-8.5,-9],[-1.5,-11],[5.5,-9.5]])F.steelTank(S,x,z,{r:2.4,h:4.6});
F.silo(S,-17,-12,{r:1.5,h:6});F.silo(S,14,-12,{r:1.3,h:5.5});
const cv=F.conveyor(S,-24,0,-6,-12,5,-10);
F.waterTower(S,24,-16);
F.lodge(S,-30,8,.6);F.flowers(S,-27,12,6,2,30);
F.fence(S,24,10,44,10);F.fence(S,24,10,24,-4);
const cows=[[31,4,0xffffff,.6],[36,1,0x8a5a3a,-.8],[40,6,0xffffff,2.4]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
for(const[x,z,s]of[[-14,-3,1.2],[-22,-8,1.5],[21,-4,1.3],[44,-10,1.5],[-36,-12,1.6],[10,-20,1.6],[-9,22,1.4],[9,22,1.4],[-16,28,1.6],[16,29,1.5]])F.tree(S,x,0,z,s,0);
for(let i=0;i<18;i++){const x=-28+rnd()*56,z=8+rnd()*14;if(Math.abs(x)<9)continue;F.bush(S,x,0,z,.4+rnd()*.4)}
add(S,box(9,.12,1.6),M(0x5d6a70),0,.06,3.6);F.rail(S,[[-4.5,4.35],[4.5,4.35]],.12);
// lime silo with a chute to the tank (from the pH short)
F.silo(S,-7.2,-2.6,{r:1.3,h:5.2});
const chA=new T.Vector3(-6.2,6.4,-2.2),chB=new T.Vector3(-1.4,5.9,-1.2);
{const c=new T.Group;c.position.copy(chA.clone().lerp(chB,.5));c.lookAt(chB);S.add(c);add(c,box(.55,.4,chA.distanceTo(chB)),M(0xffc21a),0,0,0);
 for(const q of[.2,.8]){const p=chA.clone().lerp(chB,q);add(S,new T.CylinderGeometry(.07,.07,p.y,6),M(0x8a949c),p.x,p.y/2,p.z)}}
// ---------- entrance gate on the drive (foreground of the map)
const drive=add(S,box(7,.06,40),M(0x4a4f55),0,.03,40,false);drive.receiveShadow=true;
for(const s of[-1,1]){for(let i=0;i<20;i++)add(S,box(.3,.18,1),M(i%2?0x1d2226:0xffc21a),s*3.65,.09,21+i*1.05,false)}
const signT=F.textTex(['Aurik Prime Farm'],{w:1024,h:184,font:'600 96px OF',col:'#e8b23a'});
F.gate(S,0,26,signT);
for(const s of[-1,1]){F.flowers(S,s*7.5,27.5,4,2.2,40);F.bush(S,s*6.2,0,25.4,.6)}
// safety-symbol board by the gate (symbols only)
const sb=F.board(S,8.6,2.2,27.4,-.35,{w:2.6,h:1.6});{const x=sb.ctx,w=x.canvas.width,h=x.canvas.height;x.fillStyle='#f4f6f7';x.fillRect(0,0,w,h);
 const sym=(cx,f)=>{x.save();x.translate(cx,h/2);f();x.restore()};x.fillStyle='#2f7fd0';for(let i=0;i<3;i++){x.beginPath();x.arc(180+i*330,h/2,130,0,7);x.fill()}
 x.fillStyle='#fff';sym(180,()=>{x.beginPath();x.arc(0,10,80,Math.PI,0);x.fill();x.fillRect(-100,6,200,24)});
 sym(510,()=>{x.lineWidth=22;x.strokeStyle='#fff';x.beginPath();x.arc(-45,0,38,0,7);x.stroke();x.beginPath();x.arc(45,0,38,0,7);x.stroke()});
 sym(840,()=>{x.fillRect(-45,-60,90,110);for(let j=0;j<4;j++)x.fillRect(-45+j*24,-100,18,50)});sb.refresh()}
// ---------- tailings pond with a pipe from the tank, and the lab with a sample bench
const pond=new T.Group;S.add(pond);pond.position.set(-15,0,6);
{const bank=add(pond,new T.TorusGeometry(4.4,.6,10,40),M(0xa4502e),0,.15,0);bank.rotation.x=-Math.PI/2;bank.scale.set(1,1.25,1);
 const sl=add(pond,new T.CircleGeometry(4.3,40),new T.MeshStandardMaterial({color:0x8d8a80,roughness:.35,metalness:.1}),0,.12,0);sl.rotation.x=-Math.PI/2;sl.scale.set(1,1.25,1)}
{const a=new T.Vector3(-2.9,.45,1),b=new T.Vector3(-10.5,.45,5.2),c=new T.Group;c.position.copy(a.clone().lerp(b,.5));c.lookAt(b);S.add(c);add(c,new T.CylinderGeometry(.18,.18,a.distanceTo(b),12).rotateX(Math.PI/2),P(0x3a3f44),0,0,0)}
const slur=add(S,new T.CylinderGeometry(.22,.1,.01,12),M(0x8d8a80),-10.7,.3,5.3);
const labB=F.lab(S,13,5,-.5);F.bench(S,9.6,.95,7.6,2.4,1.1);
const jars=[];for(let i=0;i<4;i++){const j=new T.Group;j.position.set(8.8+i*.5,1.0,7.7);S.add(j);add(j,new T.CylinderGeometry(.13,.13,.32,14),new T.MeshStandardMaterial({color:0xe9f2f5,transparent:true,opacity:.55}),0,.17,0,false);add(j,new T.CylinderGeometry(.12,.12,.2,14),M(0x8d8a80),0,.11,0,false);jars.push(j)}
// ---------- fireworks (gold, white, warm) for the gate and the end shots
const NFW=8,NP=70,fw=new T.InstancedMesh(new T.SphereGeometry(1,6,5),new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),NFW*NP);fw.frustumCulled=false;S.add(fw);
const FWC=[0xffd23a,0xffffff,0xffb347,0xffe08a];const FW=Array.from({length:NFW},(_,i)=>({x:(rnd()-.5)*30,y:15+rnd()*9,z:12+rnd()*12,ph:rnd()*2.6,c:new T.Color(FWC[i%4]),d:Array.from({length:NP},()=>new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(.7+.3*rnd()))}));
for(let i=0;i<NFW*NP;i++)fw.setColorAt(i,FW[Math.floor(i/NP)].c);
const fdm=new T.Object3D;
function fireworks(t,on){FW.forEach((f,i)=>{const P2=2.6,age=((t+f.ph)%P2),k=age/P2,R2=6*(1-Math.pow(1-cl(age/1.1),3));
 f.d.forEach((d,j)=>{const n=i*NP+j;fdm.position.set(f.x+d.x*R2,f.y+d.y*R2-1.2*age*age,f.z+d.z*R2);fdm.scale.setScalar(Math.max(.0001,on*.26*(1-k)*(age<.05?0:1)));fdm.updateMatrix();fw.setMatrixAt(n,fdm.matrix)})});fw.instanceMatrix.needsUpdate=true}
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
// ---------- host (plant: hard hat + safety glasses)
const host=F.person(S,-4.3,2.4,{host:true,hat:'on',glasses:true,r:.45});host.scale.setScalar(1.15);
add(host,F.rbox(.16,.2,.08,.03),M(0xffc21a),.2,1.5,.3,false);add(host,new T.SphereGeometry(.045,10,8),new T.MeshBasicMaterial({color:0x3fcf7a}),.2,1.57,.35,false);
const I=(geo,mat,n,p=S)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;p.add(m);return m};
const dm=new T.Object3D,put=(m,i,x,y,z,s)=>{dm.position.set(x,y,z);dm.scale.setScalar(Math.max(s,.0001));dm.rotation.set(i,i*2,0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix)};
const lime=I(new T.IcosahedronGeometry(1,0),M(0xf4f4ee),120),LD=Array.from({length:120},()=>[rnd(),rnd(),rnd()]);
// gold specks hiding in the tailings slurry (shown only in the tailings shot)
const tg=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:GOLD,metalness:.8,roughness:.3,emissive:0x6a4500}),30),TG=Array.from({length:30},()=>[rnd(),rnd(),rnd()]);
// ---------- timing (video time = voice time + 0.1 s)
const ST=[0,5.0,13.8,19.3,25.0,29.0,33.3],VO=39.8,END=3.1;window.TOTAL=VO+END;window.SHOTS=ST;
const CAP=[[2.16,"Start with *three checks,*"],[3.68,"*every shift.*"],[5.04,"One: *pH.*"],[6.72,"Keep your leach"],[7.6,"at *10 to 11,*"],[8.6,"and add *lime*"],[9.28,"*before cyanide,*"],[10.36,"so it *stays dissolved*"],[11.6,"instead of turning"],[12.24,"into *deadly gas.*"],[13.84,"Two: *oxygen.*"],[15.44,"Gold *won't dissolve*"],[16.32,"*without it,*"],[17.12,"so *check the air*"],[17.92,"in *every tank.*"],[19.36,"Three:"],[20.08,"*your tailings.*"],[21.2,"*Assay* them,"],[21.92,"because gold"],[22.6,"*lost there*"],[23.2,"is gold you"],[23.92,"*never see.*"],[25.04,"*Three checks,*"],[25.92,"*every shift:*"],[27.04,"*safer people,*"],[28.08,"*more gold.*"],[29.12,"*Send this* to"],[29.6,"your *shift team*"],[30.2,"for the *new year.*"],[31.28,"Which check will"],[31.92,"*your team* start with?"],[33.36,"*Tomorrow:*"],[34.36,"why a leach tank"],[35.2,"*quietly loses gold*"],[36.4,"without *oxygen.*"],[37.76,"*Happy New Year*"],[38.56,"from *Aurik Prime.*"]].map(([a,b])=>[a+.1,b]);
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
window.frame=async function(t,data=true){
let k=ST.length-1;while(k>0&&t<ST[k])k--;const u=t-ST[k];
const A=(a,b,c=99,e=99.4)=>ss(a,b,u)*(1-ss(c,e,u));
const dusk=k==0||k==6;S.background=dusk?DUSK:GOLDSKY;S.fog=dusk?DFOG:FOG;hemi.intensity=dusk?.75:1;sun.intensity=dusk?1.1:1.8;sun.color.set(dusk?0xffb47a:0xfff1d6);
mt.update&&mt.update(t);cv.update(t);cows.forEach((c,i)=>{if(c.head)c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
drawGauge(10.5+.05*Math.sin(t*2));
lt.update(t,{air:k==2?1.3:1,gold:.8,grain:1,auGrain:.6});
fireworks(t,dusk?1:0);
const limeOn=k==1?ss(3.6,4.1,u)*(1-ss(6.6,7.2,u)):0;
LD.forEach(([a,b,c],i)=>{const f=(a+t*.9)%1;let p;if(f<.6){p=chA.clone().lerp(chB,f/.6);p.y+=.25}else{p=chB.clone();p.y-=(f-.6)/.4*1.7;p.x+=(b-.5)*.4}put(lime,i,p.x+(c-.5)*.2,p.y,p.z+(b-.5)*.2,limeOn*(.05+.05*c))});lime.instanceMatrix.needsUpdate=true;
const tOn=k==3?ss(2.4,3.0,u):0;TG.forEach(([a,b,c],i)=>{const r=3.6*Math.sqrt(a),th=b*6.283+t*.05;put(tg,i,-15+Math.cos(th)*r,.16+.03*Math.sin(t*3+i),6+Math.sin(th)*r*1.2,tOn*(.07+.06*c)*(.75+.25*Math.sin(t*4+i)))});tg.instanceMatrix.needsUpdate=true;
// host position per shot
const hp=k==3?[8.4,8.6,.6]:k>=4?[2.6,2.9,.2]:[-4.3,2.4,.45];host.position.set(hp[0],0,hp[1]);host.rotation.y=hp[2];host.visible=k>0&&k<6;
F.animatePerson(host,t,{talk:(k==4||k==5)?1:k==3?.5:0,wave:k==5?ss(2.4,2.8,u)*(1-ss(3.9,4.3,u)):0});
if(k==4){host.arms[1].rotation.z=1.2;host.arms[1].rotation.x=-.5}else host.arms[1].rotation.x=0;
// cameras
[()=>key([[0,[0,4.6,55],[0,4.9,26]],[2.2,[0,4.5,53.5],[0,5,26]],[5,[0,6.5,40],[0,4.4,10]]],u),
()=>key([[0,[3,6,18],[0,3.8,0]],[2.4,[7.6,3.6,10.5],[3.6,3.4,1.2]],[5.2,[2.5,7.4,10.5],[-2.2,5.4,-1.2]],[8.8,[5.5,4.5,13],[1,3.2,0]]],u),
()=>key([[0,[1.5,3.4,10],[0,2.4,0]],[5.5,[-1.2,2.8,8.2],[0,2.2,0]]],u),
()=>key([[0,[-2,14,30],[-9,1,4]],[2.4,[-7,15,28],[-14,0,5]],[5.7,[-8.2,12.5,24.5],[-14.5,0,5.6]]],u),
()=>key([[0,[7.5,3,14.5],[3.2,1.7,2]],[4,[6,2.8,12.5],[3,1.7,2.2]]],u),
()=>key([[0,[5,2.9,13.5],[3.2,1.7,2]],[4.3,[3.6,2.8,11.5],[3,1.7,2.3]]],u),
()=>key([[0,[4,5,16],[0,3,0]],[6.5,[0,22,62],[0,12,10]]],u)][k]();
cam.updateMatrixWorld();if(t<VO+.6){R.render(S,cam);g.drawImage(R.domElement,0,0)}
if(!window.NOCAP){
if(k==0){chip('3 checks · every shift',W/2,380,A(3.0,3.3),'#E8B23A')}
if(k==1){chip('1. pH 10 to 11',W/2,380,A(.2,.5),'#3FCF7A','tick');label('Lime before cyanide',-3.8,6.6,-1.7,330,600,A(3.7,4.0),'#ffffff','lime raises the pH','tick');label('No deadly gas',0,5.3,0,760,820,A(7.3,7.6),'#7dffa0','cyanide stays dissolved','tick')}
if(k==2){chip('2. Oxygen',W/2,380,A(.2,.5),'#3FCF7A','tick');label('Air bubbles',1.5,1.6,-.6,760,560,A(1.0,1.3),'#e9fbff','gold needs oxygen to dissolve');label('Check the air in every tank',0,.4,0,W/2,820,A(3.4,3.7),'#7dffa0',0,'tick')}
if(k==3){chip('3. Assay your tailings',W/2,380,A(.2,.5),'#3FCF7A','tick');label('Tailings',-18.5,.5,3.5,330,620,A(1.0,1.3),'#ffffff','what leaves the plant');label('Lost gold hides here',-15,.2,6,700,880,A(2.6,2.9),'#ffd23a',0,'warn');chip('Sample + assay: find it, fix it',W/2,480,A(3.6,3.9),'#3FCF7A','tick')}
if(k==4){const it=['pH','Oxygen','Tailings'];it.forEach((s,i)=>chip(s,W/2,380+i*100,A(.1+i*.35,.4+i*.35),'#3FCF7A','tick'));chip('Safer people. More gold.',W/2,720,A(2.0,2.3),'#E8B23A')}
if(k==5){chip('Send this to your shift team',W/2,380,A(.1,.4,2.2,2.5),'#E8B23A');chip('Which check will your team start with?',W/2,380,A(2.3,2.6),'#FFFFFF')}
if(k==6){chip('Tomorrow: a tank short of oxygen',W/2,380,A(.2,.5,4.2,4.5),'#E8B23A');chip('Happy New Year!',W/2,380,A(4.5,4.8),'#E8B23A')}
if(t>1.9)caption(t);
titleCard(g,W,H,['A GOLDEN 2027:','3 CHECKS','EVERY SHIFT'],{style:'stack',scheme:'white',hl:1,a:1-ss(1.85,2.2,t)})}
if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{top:'HAPPY NEW YEAR',line:'Safer people. More gold.'});
return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
