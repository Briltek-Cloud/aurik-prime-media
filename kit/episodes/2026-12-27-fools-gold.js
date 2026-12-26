// Aurik Prime · Gold facts part 2 · Fool's gold: how to tell pyrite from gold
// Set at Aurik Prime Farm: the mountain stream below the waterfall, paddocks beyond.
import * as T from 'three';
import {endCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const {add,M,P,B,box,ss,cl,mix,rnd}=F;
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:40});
sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-14;sun.shadow.camera.right=14;sun.shadow.camera.top=14;sun.shadow.camera.bottom=-14;
F.reseed(21);
// ---------- world
F.ground(S,{size:260});
const mt=F.mountains(S,{z:-78,fallX:-2});
const st=F.stream(S,[[-2,-66],[1,-48],[-2,-30],[2.5,-14],[4.5,0],[4.8,9],[3,22],[5,44]],{w:3});
// paddocks with cattle across the stream
F.fence(S,10,-6,34,-6);F.fence(S,10,-6,10,-30);F.fence(S,10,-30,34,-30);
const cows=[[15,-12,0xffffff,.6],[20,-18,0x8a5a3a,-.8],[25,-11,0xffffff,2.4],[28,-22,0x7a4a2a,1.2],[17,-24,0xffffff,-2]].map(([x,z,c,r])=>F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r}));
F.lodge(S,-20,-26,.35);F.lab(S,-9,-36,.1);F.waterTower(S,26,-44);
for(const[x,z,s,k]of[[-7,-6,1.3,0],[-11,-14,1.6,0],[-5,-19,1.2,1],[-16,-8,1.4,0],[9,4,1.2,0],[12,-36,1.5,0],[-26,-12,1.7,1],[30,-2,1.4,0],[-10,17,1.3,0],[13,14,1.5,0],[-14,4,1.2,1],[36,-36,1.8,0]])F.tree(S,x,0,z,s,k);
for(let i=0;i<30;i++){const x=-24+rnd()*48,z=-30+rnd()*44;if(Math.abs(x-4)<3.5||Math.hypot(x,z)<4)continue;F.bush(S,x,0,z,.5+rnd()*.6,rnd()>.5?0x4f9a3a:0x5fae44)}
F.flowers(S,-3.2,3,3,2.5,40);F.flowers(S,-6,-3,4,3,30);
// sample bench on the left bank and the host
const bench=F.bench(S,0,1,0,2.2,1);
const host=F.person(S,-1.75,.35,{host:true,hat:'on',glasses:true,r:.5});
// ---------- specimens
const pyM=new T.MeshStandardMaterial({color:0xf0cf6a,metalness:.75,roughness:.2,flatShading:true,envMapIntensity:2.2});
const auM=new T.MeshStandardMaterial({color:0xffc22e,metalness:.85,roughness:.45,envMapIntensity:1.6});
const matrixM=F.rockM(0x8f8a84);
function pyrite(p,x,y,z,s=1){const G=new T.Group;const base=add(G,new T.IcosahedronGeometry(.16,1),matrixM,0,.02,0);base.scale.set(1.3,.45,1);
  const cubes=[[0,.1,0,.11,.2],[.12,.08,.06,.08,.9],[-.1,.07,.07,.07,.4],[.04,.17,-.07,.07,1.3],[-.05,.06,-.1,.06,2.1],[.15,.04,-.08,.05,.6]].map(([a,b,c,w,r])=>{const m=add(G,box(w*2,w*2,w*2),pyM,a,b+w*.4,c);m.rotation.set(r*.4,r,r*.3);return m});
  G.position.set(x,y,z);G.scale.setScalar(s);p.add(G);G.cubes=cubes;return G}
function goldFlake(p,x,y,z,s=1){const geo=new T.SphereGeometry(.1,40,24);const q=geo.attributes.position;for(let i=0;i<q.count;i++){const a=q.getX(i),b=q.getY(i),c=q.getZ(i);const k=1+.12*Math.sin(a*40+c*25)+.08*Math.cos(c*50);q.setXYZ(i,a*1.5*k,b*.42,c*1.1*k)}geo.computeVertexNormals();
  const m=add(p,geo,auM,x,y,z);m.scale.setScalar(s);m.orig=Float32Array.from(q.array);return m}
const tray=add(S,F.rbox(1.6,.05,.7,.02),M(0x2c3338),0,1.085,.05);
const py=pyrite(S,-.4,1.11,.05,1.25);
const flake=goldFlake(S,.38,1.14,.05,1.15);
const grains=[[.66,.12],[.58,-.12],[.18,-.16],[.7,-.02]].map(([a,b],i)=>{const m=add(S,new T.IcosahedronGeometry(.035,2),auM,a,1.125,.05+b);m.scale.set(1.2,.6,1);return m});
// turntables for the light test
{const L=new T.PointLight(0xfff2d0,3,4,1.5);L.position.set(-.2,1.9,1);S.add(L)}
const sparkles=Array.from({length:18},()=>F.glow(S,0xfff4c4,0,0,0,.2,0));
// steel pin with a yellow handle, held in a gloved hand
const pin=new T.Group;S.add(pin);{const stl=P(0xd8dde2,{metalness:1,roughness:.2});add(pin,new T.CylinderGeometry(.008,.008,.34,10),stl,0,.17,0);add(pin,new T.ConeGeometry(.008,.04,10),stl,0,-.02,0).rotation.x=Math.PI;
  add(pin,F.rbox(.06,.2,.06,.025),M(0xffc21a),0,.42,0);add(pin,new T.SphereGeometry(.07,14,10),M(0x3d4a56),.02,.45,.05);add(pin,new T.CapsuleGeometry(.05,.26,4,10),M(0xc2a36b),.05,.68,.08).rotation.z=-.3}
pin.visible=false;
const chips=Array.from({length:14},(_,i)=>{const m=add(S,box(.018,.018,.018),pyM,0,0,0,false);m.d=[rnd()-.5,rnd(),rnd()-.5,rnd()];m.visible=false;return m});
// waste rock: bad spot next to the stream, good spot on a lined pad far from water
const waste=new T.Group;S.add(waste);for(let i=0;i<26;i++){const a=rnd()*6.28,r=rnd()*1.3;F.boulder(waste,Math.cos(a)*r,.15+rnd()*.5*(1.4-r),Math.sin(a)*r,.22+rnd()*.25,rnd()>.5?0x8a8580:0x77726c)}
for(let i=0;i<20;i++){const a=rnd()*6.28,r=rnd()*1.1;const m=add(waste,box(.09,.09,.09),pyM,Math.cos(a)*r,.3+rnd()*.5*(1.3-r),Math.sin(a)*r);m.rotation.set(i,i*2,i*.5)}
waste.position.set(1.4,0,7);
const pad=new T.Group;S.add(pad);add(pad,F.rbox(4.6,.08,4,.03),M(0x22282e),0,.04,0);for(const[w,d,x,z]of[[4.8,.3,0,2.05],[4.8,.3,0,-2.05],[.3,4.4,2.35,0],[.3,4.4,-2.35,0]])add(pad,F.rbox(w,.45,d,.08),M(0xb9ae9f),x,.22,z);
pad.position.set(-6.5,0,8);
const seepC=new T.CatmullRomCurve3([[1.9,.05,7.4],[2.6,.05,7.7],[3.1,.05,7.9],[3.6,.05,8.1]].map(a=>new T.Vector3(...a)));
const seep=add(S,new T.TubeGeometry(seepC,30,.22,8),new T.MeshLambertMaterial({color:0xff6b3d,emissive:0x7a2000}),0,0,0,false);seep.scale.y=.25;
// ---------- script: captions [start, text]
const CAP=[[0,'This *shiny rock*'],[1.04,'*fools miners*'],[1.92,'every day.'],[3.08,"It's *pyrite,*"],[4.08,"called *fool's gold:*"],[5.68,'*iron* and *sulphur,*'],[7.04,'*not gold.*'],
[8.16,'Here are'],[8.48,'*three quick checks.*'],[9.96,'First, *the shape.*'],[11.48,'Pyrite often grows'],[12.6,'in *sharp cubes.*'],[13.92,'Gold comes in'],[14.72,'*rounded flakes*'],[15.52,'and *grains.*'],
[16.64,'Second, *the light.*'],[18.32,'Turn it *in the sun.*'],[19.52,'Pyrite *flashes,*'],[20.88,'but gold stays'],[21.76,'the *same warm yellow*'],[23.08,'from *every angle.*'],
[24.48,"But here's the check"],[25.28,'that *never lies.*'],[26.68,'Press it with'],[27.12,'a *steel pin.*'],[28.56,'Gold is *soft,*'],[29.56,'so it *dents.*'],[30.76,'Pyrite is'],[31.52,'*hard* and *brittle,*'],[32.52,"and it *won't dent.*"],
[33.8,'And pyrite'],[34.56,'in *waste rock*'],[35.12,'can turn water *acid,*'],[36.64,'so keep it'],[37.12,'*away from streams.*'],[38.6,'Which check'],[39.04,'would *you* use *first?*'],
[40.64,'Tomorrow:'],[41.4,'how *cyanide*'],[42.32,'actually *dissolves gold.*']];
const SHOT=[0,3.08,8.1,9.9,16.6,24.42,33.78,38.55];const VO=44.2,END=2.7;window.TOTAL=VO+END;window.SHOTS=SHOT;
// ---------- 2D overlay helpers
const v=(...a)=>new T.Vector3(...a),pr=(x,y,z)=>{const p=v(x,y,z).project(cam);return[(p.x+1)*W/2,(1-p.y)*H/2]};
function icon(kind,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);if(kind=='warn'){g.fillStyle='#FF6B3D';g.beginPath();g.moveTo(0,-22);g.lineTo(24,20);g.lineTo(-24,20);g.closePath();g.fill();g.fillStyle='#1d2226';g.fillRect(-3,-8,6,16);g.fillRect(-3,11,6,5)}
  else if(kind=='tick'){g.fillStyle='#3FCF7A';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-10,1);g.lineTo(-3,9);g.lineTo(11,-8);g.stroke()}
  else if(kind=='cross'){g.fillStyle='#FF6B3D';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-8,-8);g.lineTo(8,8);g.moveTo(8,-8);g.lineTo(-8,8);g.stroke()}g.restore()}
function label(txt,p3,lx,ly,a,{col='#fff',sub,ic}={}){if(a<=0)return;const[px,py]=pr(...p3);g.save();g.globalAlpha=cl(a);const pop=.85+.15*ss(0,1,a);
  g.font='700 42px AR';let w=g.measureText(txt).width;if(sub){g.font='700 30px AR';w=Math.max(w,g.measureText(sub).width)}w+=52+(ic?56:0);const hh=sub?116:74;
  lx=cl(lx,w/2+SAFE.side,W-w/2-SAFE.side);ly=cl(ly,SAFE.top+hh/2,SAFE.caption-120-hh/2);
  g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(lx,ly);g.lineTo(px,py);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(px,py,11,0,7);g.fill();
  g.translate(lx,ly);g.scale(pop,pop);g.fillStyle='rgba(22,27,31,.92)';g.beginPath();g.roundRect(-w/2,-hh/2,w,hh,18);g.fill();
  const tx=ic?28:0;if(ic)icon(ic,-w/2+42,0,1);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font='700 42px AR';g.fillText(txt,tx,sub?-20:2);if(sub){g.fillStyle='#d5dade';g.font='700 30px AR';g.fillText(sub,tx,28)}g.restore()}
function caption(t){let i=-1;for(let k=0;k<CAP.length;k++)if(CAP[k][0]<=t)i=k;if(i<0||t>VO)return;const t0=CAP[i][0],e=t0==0?1:cl((t-t0)/.13),s=.86+.14*(1-Math.pow(1-e,3));
  g.save();g.translate(W/2,SAFE.caption);g.font='94px AB';g.textBaseline='middle';const P2=CAP[i][1].split('*').map((t,j)=>[t,j%2]),w=P2.reduce((a,[t])=>a+g.measureText(t).width,0),f=Math.min(1,840/w)*s;g.scale(f,f);g.globalAlpha=cl(e*2);
  let x=-w/2;g.textAlign='left';g.lineJoin='round';for(const pass of[0,1]){let X=x;for(const[t,hl]of P2){if(!pass){g.strokeStyle='#15191c';g.lineWidth=26;g.strokeText(t,X,0)}else{g.fillStyle=hl?'#ffd23a':'#fff';g.fillText(t,X,0)}X+=g.measureText(t).width}}g.restore()}
function chip(txt,x,y,a,col='#E8B23A'){if(a<=0)return;g.save();g.globalAlpha=cl(a);g.font='700 40px AR';const w=g.measureText(txt).width+60;g.translate(x,y);g.scale(.85+.15*a,.85+.15*a);g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-36,w,72,36);g.fill();g.fillStyle='#1d2226';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,2);g.restore()}
const A=(t,a,b,c=999,e=999.4)=>ss(a,b,t)*(1-ss(c,e,t));
const key=(ks,u)=>F.key(cam,ks,u);
const sunDir=sun.position.clone().normalize(),tmp=new T.Vector3(),nrm=new T.Vector3();
// ---------- frame
window.frame=async function(t,data=true){
  let k=SHOT.length-1;while(k>0&&t<SHOT[k])k--;const u=t-SHOT[k];
  mt.update(t);st.update(t);
  cows.forEach((c,i)=>{c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
  // host
  F.animatePerson(host,t,{talk:k==1||k==2||k==7?1:0,wave:k==7?ss(.2,.8,u)*(1-ss(4.6,5.2,u)):0});
  host.rotation.y=k==7?.25:.5;
  // turntables (light test) and specimen spin
  const spin=k==4?ss(1.6,2.6,u)*(u-1.6)*1.1:k==3?.0:0;py.rotation.y=spin+(k==0?-.3+u*.12:k==1?.2:0);flake.rotation.y=spin*.6;
  // sparkles on pyrite faces (real reflection of the sun toward the camera)
  let si=0;sparkles.forEach(s=>s.material.opacity=0);
  if(k<=1||k==4){const camDir=tmp.copy(cam.position);py.updateMatrixWorld(true);for(const c of py.cubes){for(const n of[[0,1,0],[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]]){nrm.set(...n).applyQuaternion(c.getWorldQuaternion(new T.Quaternion()));const wp=c.getWorldPosition(new T.Vector3());const cd=camDir.clone().sub(wp).normalize();const hv=cd.add(sunDir).normalize();const sp=Math.pow(Math.max(0,nrm.dot(hv)),24);
      if(sp>.08&&si<sparkles.length){const s=sparkles[si++];s.position.copy(wp).addScaledVector(nrm,.06*py.scale.x);s.material.opacity=Math.min(1,sp*1.6)*(k==4?1:.8);s.scale.setScalar(.12+.22*sp)}}}}
  // pin test
  let pinOn=k==5&&u>2.2;pin.visible=pinOn;const tg=t;let dent=0;
  if(pinOn){const T0=SHOT[5];const gx=.38,pxx=-.36;let x,y;
    if(tg<T0+6.1){x=gx;y=1.2+.5*(1-ss(T0+2.4,T0+4.6,tg))+.25*ss(T0+5.6,T0+6.1,tg);dent=ss(T0+4.5,T0+5.3,tg)}
    else{x=mix(gx,pxx,ss(T0+6.1,T0+6.7,tg));y=mix(1.45,1.29,ss(T0+6.5,T0+7.0,tg))-.0*ss(T0+7,T0+7.1,tg)+.2*ss(T0+8.3,T0+8.9,tg);dent=1}
    pin.position.set(x,y,.05);pin.rotation.z=.12}
  {const q=flake.geometry.attributes.position,o=flake.orig;const d=k==5?dent:k>5?1:0;for(let i=0;i<q.count;i++){const a=o[i*3],b=o[i*3+1],c=o[i*3+2];const r2=(a*a+c*c)/.0016;q.setY(i,b>0?b-d*.028*Math.exp(-r2):b)}q.needsUpdate=true;flake.geometry.computeVertexNormals()}
  const T0=SHOT[5],cf=k==5?cl((t-(T0+7.05))/1.2):0;chips.forEach(m=>{m.visible=cf>0&&cf<1;if(!m.visible)return;const[a,b,c,r]=m.d;m.position.set(-.36+a*.5*cf,1.3+b*.25*cf-.9*cf*cf*(.5+r),.05+c*.5*cf);m.rotation.set(cf*9*r,cf*7,0)});
  // waste rock: bad then good
  const fixd=k==6&&u>2.85;waste.position.set(fixd?-6.5:1.4,fixd?.1:0,fixd?8:7);pad.visible=k==6;
  const sp2=k==6&&!fixd?ss(.7,2.2,u):0;seep.visible=sp2>0;seep.scale.set(1,.25,1);seep.material.opacity=1;seep.geometry.setDrawRange(0,Math.floor(sp2*30)*48);
  st.tint(f=>{const z=mix(-66,44,f);const o=k==6&&!fixd?ss(1.6,2.6,u)*ss(7.5,9,z)*(1-ss(16,24,z))*.75:0;return[1+o*.55,1-o*.35,1-o*.85]});
  // cameras
  [()=>key([[0,[-.5,1.5,1.55],[-.4,1.24,.05]],[3.1,[-.58,1.46,1.3],[-.4,1.23,.05]]],u),
   ()=>key([[0,[-.7,1.7,2.1],[-.45,1.2,.05]],[1.9,[-1.9,2.3,5],[-1,1.55,0]],[5,[-2.2,2.4,5.8],[-1.05,1.6,0]]],u),
   ()=>key([[0,[3,4.6,12.5],[0,1.9,-6]],[1.8,[2.6,4.3,11.5],[0,1.8,-6]]],u),
   ()=>key([[0,[0,1.75,2.3],[0,1.2,.05]],[2.2,[-.38,1.55,1.6],[-.4,1.22,.05]],[4.4,[.4,1.55,1.6],[.38,1.2,.05]],[6.7,[0,1.7,2.1],[0,1.2,.05]]],u),
   ()=>key([[0,[0,1.6,2],[0,1.21,.05]],[7.8,[0,1.55,1.8],[0,1.21,.05]]],u),
   ()=>key([[0,[1.6,2.6,4.6],[0,1.15,0]],[2.1,[.36,1.52,1.3],[.37,1.18,.05]],[5.8,[.38,1.48,1.15],[.38,1.16,.05]],[6.6,[-.33,1.5,1.2],[-.36,1.18,.05]],[9.4,[-.35,1.5,1.25],[-.36,1.18,.05]]],u),
   ()=>key([[0,[-.4,6.2,16.5],[2.7,.2,7.6]],[2.8,[-.6,5.8,15.8],[2.6,.2,7.6]],[2.86,[.6,7.4,18.5],[-2.4,.2,8]],[4.8,[.3,7.1,18],[-2.6,.2,8]]],u),
   ()=>key([[0,[-.5,2.4,5.6],[-1.3,1.8,0]],[2,[0,2.9,8],[-1.1,2,-2]],[5.7,[1.5,6.5,20],[-1,5.5,-40]]],u)][k]();
  cam.updateMatrixWorld();R.render(S,cam);g.drawImage(R.domElement,0,0);
  // labels
  if(!window.NOCAP){
  if(k==1){label("Pyrite",[-.4,1.32,.05],330,420,A(u,.15,.45),{col:'#ffd23a',sub:"fool's gold"});label('Iron + sulphur',[-.4,1.2,.05],720,560,A(u,2.6,2.9),{sub:'not gold',ic:'cross'})}
  if(k==2){chip('1  Shape',300,470,A(u,.3,.5));chip('2  Light',540,470,A(u,.5,.7));chip('3  Pin test',800,470,A(u,.7,.9))}
  if(k==3){label('Sharp cubes',[-.4,1.3,.05],320,420,A(u,1.5,1.8),{col:'#ffd23a',sub:'pyrite'});label('Rounded flakes',[.38,1.17,.05],760,560,A(u,4.1,4.4),{col:'#ffd23a',sub:'gold',ic:'tick'})}
  if(k==4){label('Flashes',[-.4,1.3,.05],320,420,A(u,3.1,3.4),{sub:'pyrite',ic:'warn'});label('Same warm yellow',[.38,1.17,.05],730,560,A(u,4.6,4.9),{col:'#ffd23a',sub:'gold, from every angle',ic:'tick'})}
  if(k==5){label('Steel pin',[pin.position.x,pin.position.y+.3,.05],760,400,A(u,2.8,3.1,3.9,4.2));label('Gold dents',[.38,1.16,.05],760,560,A(u,5.1,5.4,6,6.3),{col:'#ffd23a',sub:'soft metal',ic:'tick'});label("Pyrite won't dent",[-.36,1.24,.05],330,560,A(u,7.3,7.6),{sub:'hard and brittle',ic:'cross'})}
  if(k==6){label('Acid water',[3.4,.1,8.1],720,420,A(u,1.4,1.7,2.6,2.85),{col:'#ff9d6b',sub:'from pyrite waste',ic:'warn'});label('Lined pad, away from water',[-6.5,.6,8],560,420,A(u,3,3.3),{col:'#7dffa0',ic:'tick'})}
  if(t<VO)caption(t);}
  if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{line:'Gold dents. Pyrite doesn’t.'});
  return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
