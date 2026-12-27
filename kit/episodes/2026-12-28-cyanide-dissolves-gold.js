// Aurik Prime · Leach tank part 1 · How cyanide dissolves gold
// Set at Aurik Prime Farm: the processing plant (cut-away leach tank, steel tanks, silos, conveyor),
// the lab bench, and the micro world inside a gold grain.
import * as T from 'three';
import {endCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const {add,M,P,B,box,ss,cl,mix,rnd}=F;
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:40});
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-18,right:18,top:16,bottom:-16});sun.position.set(-10,24,18);
F.reseed(31);
const CAP=await (await fetch('cap.json')).json();
// ---------- world
F.ground(S,{size:260});
const mt=F.mountains(S,{z:-80,fallX:10});
add(S,box(34,.12,13),M(0xc9c4b8),4,.06,-1).castShadow=false; // concrete pad
for(const[w,d,x,z]of[[34,.35,4,5.4],[34,.35,4,-7.4],[.35,13,-12.9,-1],[.35,13,20.9,-1]])add(S,F.rbox(w,.6,d,.06),M(0xb9b4a8),x,.3,z);
const tk=F.leachTank(S,0,0,{r:3,h:5,level:4.3});
for(const x of[-7.2,7.2,14.4])F.steelTank(S,x,0);
// walkway behind the tank tops
add(S,box(26,.15,1),M(0x8a949c),3.6,5.3,-3.6);F.rail(S,[[-9.4,-4.1],[16.6,-4.1]],5.38);F.rail(S,[[-9.4,-3.1],[16.6,-3.1]],5.38);
for(const x of[-9,3.6,16.2])add(S,new T.CylinderGeometry(.1,.1,5.3,8),M(0x8a949c),x,2.65,-3.6);
F.silo(S,24,-3);F.silo(S,27.5,-.5,{r:1.4,h:6});
const cv=F.conveyor(S,-24,.4,-9,-12.5,6.2,-3.5);
for(let i=0;i<14;i++)F.boulder(S,-25+rnd()*3,.3,-10+rnd()*3,.5+rnd()*.5,rnd()>.5?0x9a6a4a:0x8a7a6a);
F.hazardBoard(S,-5.3,0,3.6,.2);
const host=F.person(S,-3.7,4.3,{host:true,hat:'on',glasses:true,r:.45});
// farm around the plant
F.fence(S,-6,-16,30,-16);F.fence(S,-6,-16,-6,-36);F.fence(S,30,-16,30,-36);
const cows=[[2,-22,0xffffff,.6],[9,-26,0x8a5a3a,-.8],[16,-20,0xffffff,2.4],[22,-30,0x7a4a2a,1.2],[5,-32,0xffffff,-2],[26,-22,0x8a5a3a,.3]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
F.lodge(S,-22,-22,.3);F.waterTower(S,34,-16);
F.lab(S,-24,12.5,0);const bench=F.bench(S,-24,1,16,2.4,1);
for(const[x,z,s,k]of[[-16,-12,1.5,0],[-30,-6,1.7,1],[-14,8,1.3,0],[-32,18,1.6,0],[-18,22,1.4,1],[36,-4,1.5,0],[32,8,1.7,0],[-4,-40,1.6,1],[40,-30,1.8,0],[-36,-30,1.7,0],[24,14,1.3,0],[-28,4,1.2,0]])F.tree(S,x,0,z,s,k);
for(let i=0;i<26;i++){const x=-34+rnd()*70,z=8+rnd()*20;if(Math.abs(x+24)<5&&z<20)continue;F.bush(S,x,0,z,.5+rnd()*.6,rnd()>.5?0x4f9a3a:0x5fae44)}
F.flowers(S,-24,19,5,2,40);F.flowers(S,-6,8,6,3,40);
// hero gold grain inside the tank (the camera zooms into it)
const auM=new T.MeshStandardMaterial({color:0xffc22e,metalness:.85,roughness:.4,envMapIntensity:1.6,emissive:0x3a2600});
const hero=add(tk.G,new T.IcosahedronGeometry(.13,2),auM,.9,1.7,-.7);hero.scale.set(1.3,.8,1);
// lab beakers: water and acid, gold grain unchanged in each
const glass=new T.MeshStandardMaterial({color:0xe8f6ff,transparent:true,opacity:.28,roughness:.05,metalness:.1,side:T.DoubleSide,depthWrite:false});
const beakers=[[-24.5,0x6fc3f0],[-23.5,0xd9f08a]].map(([x,c])=>{const G=new T.Group;add(G,new T.CylinderGeometry(.24,.24,.6,32,1,true),glass,0,.3,0,false);
  add(G,new T.CylinderGeometry(.225,.225,.42,32),new T.MeshLambertMaterial({color:c,transparent:true,opacity:.55,depthWrite:false}),0,.22,0,false);
  const gr=add(G,new T.IcosahedronGeometry(.06,2),auM,0,.05,0);gr.scale.set(1.3,.7,1);G.position.set(x,1.06,16);S.add(G);G.gr=gr;return G});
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
// dissolving events: [time, atom] (with oxygen) and failed tries (no oxygen)
const tops=atoms.filter(a=>a.top&&Math.abs(a.base.x)<2.6&&a.base.z>-1.2&&a.base.z<3.2);tops.sort(()=>rnd()-.5);
const EV=[17.3,17.9,18.5,19.0,19.5,19.9,20.3,20.7,21.1,21.6,22.1,22.6,23.1].map((t,i)=>({t,a:tops[i],ok:true}));
const FAIL=[24.0,24.6,25.2,25.8].map((t,i)=>({t,a:tops[13+i],ok:false}));
for(const e of[...EV,...FAIL]){e.c1=mol(cyM);e.c2=mol(cyM);e.o=e.ok?mol([oxM,oxM],.24,.4):null;e.r=[rnd()-.5,rnd(),rnd()-.5,rnd()]}
// ---------- timing
const SHOT=[0,2.9,6.25,11.9,15.05,16.8,21.3,26.5,32.25,37.2,39.7];const VO=43.0,END=2.7;window.TOTAL=VO+END;window.SHOTS=SHOT;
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
function hookTitle(a){if(a<=0)return;g.save();g.globalAlpha=a;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  for(const[txt,y,c]of[['HOW DOES A LIQUID',390,'#fff'],['DISSOLVE SOLID GOLD?',490,'#ffd23a']]){g.font='78px AB';const f=Math.min(1,880/g.measureText(txt).width);g.save();g.translate(W/2,y);g.scale(f,f);g.strokeStyle='#15191c';g.lineWidth=22;g.strokeText(txt,0,0);g.fillStyle=c;g.fillText(txt,0,0);g.restore()}g.restore()}
function chip(txt,x,y,a,col='#E8B23A'){if(a<=0)return;g.save();g.globalAlpha=cl(a);g.font='700 40px AR';const w=g.measureText(txt).width+60;g.translate(x,y);g.scale(.85+.15*a,.85+.15*a);g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-36,w,72,36);g.fill();g.fillStyle='#1d2226';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,2);g.restore()}
const A=(t,a,b,c=999,e=999.4)=>ss(a,b,t)*(1-ss(c,e,t));
const key=(ks,u,c=cam)=>F.key(c,ks,u);
// ---------- micro world update
const up=v(0,1,0);
function micro(t){floaters.forEach((m,i)=>{m.position.y=((m.d*9+t*.3*(.5+m.d))%9);m.position.x+=0});
  for(const e of[...EV,...FAIL]){const a=e.a,b=a.base,dt=t-e.t,[rx,ry,rz,rr]=e.r;const show=dt>-1.4;e.c1.visible=e.c2.visible=show;if(e.o)e.o.visible=show&&dt<.35;
    if(!show){a.position.copy(b);continue}
    const arr=ss(-1.4,-.15,dt);// cyanides arrive
    const s1=v(b.x-3+rx*2,b.y+5+ry*2,b.z+2+rz),s2=v(b.x+3+rx*2,b.y+5+ry,b.z+2-rz);
    const d1=v(b.x-.72,b.y+.15,b.z),d2=v(b.x+.72,b.y+.15,b.z);
    if(e.ok){const lift=ss(0,1.6,dt)*0+Math.max(0,dt)*1.1;const drift=v(rx*1.2*Math.max(0,dt),lift+ .25*ss(0,.4,dt),rz*.8*Math.max(0,dt)+.5*Math.max(0,dt));
      a.position.copy(b).add(drift);
      e.c1.position.copy(s1.clone().lerp(d1,arr)).add(drift);e.c2.position.copy(s2.clone().lerp(d2,arr)).add(drift);
      e.c1.rotation.set(0,0,0);e.c2.rotation.set(0,0,0);
      if(e.o){const so=v(b.x+rx*3,b.y+4.5,b.z+3),dO=v(b.x+.2,b.y+.55,b.z+.55);e.o.position.copy(so.lerp(dO,ss(-1.3,-.3,dt)));e.o.rotation.y=t;e.o.scale.setScalar(1-ss(0,.35,dt))}
      const k=cl(dt/.3);a.scale.setScalar(1);}
    else{const bounce=ss(-.15,.9,dt);a.position.copy(b).add(v(0,.06*Math.sin(dt*20)*(dt>0&&dt<.6?1:0),0));
      e.c1.position.copy(s1.clone().lerp(d1,arr)).lerp(s1,bounce*.7);e.c2.position.copy(s2.clone().lerp(d2,arr)).lerp(s2,bounce*.7)}}}
// ---------- frame
window.frame=async function(t,data=true){
  let k=SHOT.length-1;while(k>0&&t<SHOT[k])k--;const u=t-SHOT[k];
  mt.update(t);cv.update(t);
  cows.forEach((c,i)=>{c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
  const air=k==3?ss(.2,1.2,u):k>=2&&k!=6?1:1;const dis=k==7?ss(.3,2.2,u):k>7?1:0;
  tk.update(t,{air,gold:dis,grain:1,auGrain:k>=7?.35:1});
  hero.rotation.y=t*.4;hero.visible=k<7;
  F.animatePerson(host,t,{talk:k==2||k==8?1:0,wave:k==9?ss(.2,.8,u)*(1-ss(2,2.5,u)):0});host.rotation.y=k==9?.15:.45;
  let micro_=k==5||k==6;CAM=micro_?mcam:cam;
  // cameras
  if(!micro_)[()=>key([[0,[2.2,4.6,13],[0,2.4,0]],[2.9,[1.6,4.2,11.5],[0,2.3,0]]],u),
   ()=>key([[0,[-24.3,2.0,20.6],[-24,1.3,16]],[3.4,[-23.7,1.9,20.1],[-24,1.3,16]]],u),
   ()=>key([[0,[16,10,28],[2,3,-3]],[1.9,[11,7.5,20],[1,2.8,-2]],[5.7,[2,4.5,15],[0,2.4,0]]],u),
   ()=>key([[0,[-2.5,2.6,10],[0,2,0]],[3.2,[2.2,2.8,9.5],[0,2,0]]],u),
   ()=>key([[0,[2.5,3,10],[.9,1.7,-.7]],[1.75,[.95,1.75,-.05],[.9,1.7,-.7]]],u),
   0,0,
   ()=>key([[0,[3.5,4.4,14],[0,2.3,0]],[5.8,[-2.5,4.2,13.5],[0,2.3,0]]],u),
   ()=>key([[0,[-3.6,2.3,14.2],[-4.3,1.6,4]],[5,[-4.6,2.2,13.6],[-4.3,1.6,4]]],u),
   ()=>key([[0,[-3.2,2.0,10.5],[-3.6,1.6,4.3]],[2.5,[-3.4,2.0,10],[-3.6,1.6,4.3]]],u),
   ()=>key([[0,[-3,3,12],[-3,2,0]],[1.5,[0,8,26],[2,3,-10]],[5.6,[6,18,48],[6,6,-45]]],u)][k]();
  else{micro(t);const m0=SHOT[5];key([[m0,[1.5,7.5,18],[0,0,.5]],[m0+4.3,[.6,6.2,15],[0,.3,.8]],[SHOT[6],[0,5.8,14],[0,.4,.8]],[SHOT[7],[-1.2,5.2,13],[0,.3,.8]]],t,mcam)}
  if(micro_){mcam.updateMatrixWorld();R.render(MS,mcam)}else{cam.updateMatrixWorld();R.render(S,cam)}
  g.drawImage(R.domElement,0,0);
  if(!window.NOCAP){
  if(k==0)hookTitle(1);
  if(k==1){label('Water',[-24.5,1.15,16],300,430,A(u,.9,1.2),{sub:'gold stays solid',ic:'cross'});label('Most acids',[-23.5,1.15,16],780,560,A(u,2.4,2.7),{sub:'gold stays solid',ic:'cross'})}
  if(k==2){label('Crushed ore + water',[-1,1.6,-.5],330,420,A(u,1.5,1.8),{col:'#ffd23a'});label('Very weak cyanide',[1.4,3.3,-.5],760,580,A(u,4.0,4.3),{col:'#5fe6cf',sub:'process solution'})}
  if(k==3){label('Air blown in',[1.5,.5,-.3],760,430,A(u,.5,.8),{col:'#ffffff',sub:'oxygen'})}
  if(k==5){const m=EV[0];label('Gold atom',[m.a.base.x-2,0,m.a.base.z],300,430,A(t,16.95,17.2),{col:'#ffd23a'});label('Oxygen',m.o?[m.o.position.x,m.o.position.y,m.o.position.z]:[0,0,0],780,430,A(t,16.95,17.2,17.55,17.7)*(m.o&&m.o.visible?1:0),{col:'#eaf8ff'});
    label('Cyanide',[EV[2].c1.position.x,EV[2].c1.position.y,EV[2].c1.position.z],780,560,A(t,17.9,18.1),{col:'#5fe6cf'});label('Dissolved gold',[EV[0].a.position.x,EV[0].a.position.y,EV[0].a.position.z],330,600,A(t,19.2,19.5),{col:'#ffd23a',sub:'held by cyanide',ic:'tick'})}
  if(k==6){label('No oxygen',[0,0,0],540,470,A(t,23.8,24.1),{sub:'gold stays put',ic:'warn',line:false})}
  if(k==7){label('Dissolved gold',[1,2.6,-.4],760,430,A(u,2.4,2.7),{col:'#ffd23a',sub:'invisible in the liquid'});label('Caught later',[-1.5,3.6,-1],330,600,A(u,4.5,4.8),{sub:'on carbon',ic:'tick'})}
  if(k==8){label('Cyanide is deadly',[-5.3,1.55,3.6],760,430,A(u,.6,.9),{col:'#ff9d6b',ic:'warn'});label('Trained crew, full PPE',[-3.7,2.2,4.3],350,580,A(u,2.6,2.9),{col:'#7dffa0',ic:'tick'})}
  if(t<VO)caption(t);}
  if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{line:'No oxygen, no dissolved gold.'});
  return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
