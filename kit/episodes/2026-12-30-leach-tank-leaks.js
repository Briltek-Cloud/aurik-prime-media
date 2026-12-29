// Aurik Prime · Leach tank part 3 · What happens when a leach tank leaks?
// The vat-leak cutaway (template/main.js style) rebuilt at Aurik Prime Farm: green farm top, red-brown soil and groundwater
// section, the plant tank row, paddocks with cattle, lodge, water tower and the green mountains with the waterfall.
import * as T from 'three';
import {endCard,titleCard,SAFE} from './endcard.js';
import * as F from './farm.js';
const W=1080,H=1920,out=document.getElementById('o'),g=out.getContext('2d');
const {R,S,cam,sun}=F.setup(W,H,{offset:-160});
sun.position.set(-12,20,14);sun.target.position.set(4,0,-4);Object.assign(sun.shadow.camera,{left:-20,right:24,top:18,bottom:-18,near:1,far:70});sun.shadow.mapSize.set(1024,1024);
S.fog=new T.Fog(0xcfe9f5,70,200);
F.reseed(7);let seed=7;const rnd=F.rnd;
const cl=F.cl,ss=F.ss,mix=F.mix;
const TEAL=0x19c9b0,GOLD=0xffc22e;
const M=(c,o={})=>new T.MeshLambertMaterial({color:c,side:T.DoubleSide,...o});
const add=(p,geo,mat,x=0,y=0,z=0,sh=true)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=sh;p.add(m);return m};
const box=(a,b,c)=>new T.BoxGeometry(a,b,c);
const h=x=>-6.4*ss(10.5,17.5,x)-2*ss(18,19,x)*(1-ss(22,23,x))+5*ss(23,31,x);
// terrain top
{const geo=new T.PlaneGeometry(100,30,200,16);geo.rotateX(-Math.PI/2);geo.translate(10,0,-15);const p=geo.attributes.position;
for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,h(x)+(z<-9?(-z-9)*.09*(1+Math.sin(x*.5+z)*.5)*(x<15||x>25?1:.2):0))}geo.computeVertexNormals();add(S,geo,M(0x62a843)).castShadow=false}
// soil section
const sh=new T.Shape();sh.moveTo(-40,-40);for(let x=-40;x<=60;x+=.2)sh.lineTo(x,h(x));sh.lineTo(60,-40);
const N=256,nd=new Uint8Array(N*N*4);{const oct=[8,16,32,64].map(k=>({k,v:Array.from({length:k*k},rnd)}));const w=x=>x*x*(3-2*x);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0,a=.5;for(const{k,v}of oct){const u=i/N*k,q=j/N*k,x=u|0,y=q|0,f=w(u-x),e=w(q-y),V=(a,b)=>v[(b%k)*k+a%k];s+=a*mix(mix(V(x,y),V(x+1,y),f),mix(V(x,y+1),V(x+1,y+1),f),e);a*=.5}
const o=(j*N+i)*4;nd[o]=nd[o+1]=nd[o+2]=s*255;nd[o+3]=255}}
const nt=new T.DataTexture(nd,N,N);nt.wrapS=nt.wrapT=T.RepeatWrapping;nt.magFilter=nt.minFilter=T.LinearFilter;nt.needsUpdate=true;
const U={n:{value:nt},D:{value:0},L:{value:0},t:{value:0},pb:{value:null}};
{ // pebble texture
const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,1024,1024);
for(let i=0;i<260;i++){const r=5+rnd()*rnd()*26,a=r+30+rnd()*(964-2*r),b=r+30+rnd()*(964-2*r),n=6+(rnd()*3|0),l=rnd()>.5?150+rnd()*40:70+rnd()*40;x.beginPath();for(let k=0;k<n;k++){const q=k/n*6.283,s=r*(.75+rnd()*.35);x.lineTo(a+Math.cos(q)*s*1.3,b+Math.sin(q)*s)}x.closePath();x.fillStyle=`rgb(${l},${l},${l})`;x.fill()}
const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;U.pb.value=t}
const soil=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`precision highp float;varying vec2 p;uniform sampler2D n,pb;uniform float D,L,t;
float h(float x){return -6.4*smoothstep(10.5,17.5,x)-2.*smoothstep(18.,19.,x)*(1.-smoothstep(22.,23.,x))+5.*smoothstep(23.,31.,x);}
void main(){float a=texture2D(n,p*.045).r,b=texture2D(n,p*.17+.3).r;float d=h(p.x)-p.y+(a-.47)*1.6*smoothstep(0.,1.,h(p.x)-p.y);
vec3 c=vec3(.36,.20,.13);c=mix(c,vec3(.72,.31,.17),smoothstep(.42,.5,d));c=mix(c,vec3(.80,.50,.26),smoothstep(2.9,3.,d));c=mix(c,vec3(.56,.46,.38),smoothstep(5.6,5.7,d));c=mix(c,vec3(.34,.33,.36),smoothstep(9.5,9.6,d));
float k=texture2D(pb,p*.13).r-.5;c*=1.+k*.75+(b-.47)*.35;
float wt=mix(-6.2,-7.,clamp(p.x/19.,0.,1.));float wet=smoothstep(wt+.12,wt-.05,p.y+.06*sin(p.x*1.7+t));
float lu=dot(c,vec3(.4,.4,.2));c=mix(c,vec3(.10,.24,.42)*(.55+1.1*lu)+vec3(.0,.04,.08),wet*.88);c+=vec3(.25,.5,.7)*smoothstep(.09,.0,abs(p.y-wt+.06*sin(p.x*1.7+t)))*.7;
float y=-p.y,w=.55+.27*y+(b-.47)*1.8+(a-.47)*1.6;float m=smoothstep(w,w-.55,abs(p.x-5.-.12*y+(a-.47)*2.))*smoothstep(D+.1,D-.7,y+(b-.47)*2.5+abs(p.x-5.)*.35);
m*=step(.01,D);float X=p.x-4.5,th=1.5-X*.035+(b-.47)*1.4;float g=smoothstep(L,L-1.6,X+(a-.47)*3.)*smoothstep(-2.2,-1.,X)*smoothstep(wt+.15,wt-.1,p.y)*smoothstep(wt-th,wt-th+.8,p.y);
m=max(m,g*step(.01,L)*(1.-.45*clamp(X/16.,0.,1.)));
float v=texture2D(n,p*.21+vec2(-t*.02*step(.01,L),t*.035)).r;vec3 pc=mix(vec3(.02,.46,.42),vec3(.22,.98,.80),smoothstep(.3,.65,v));
c=mix(c,pc*(1.+k*.35),m*.85);c*=1.-.35*smoothstep(8.,17.,y);gl_FragColor=vec4(c,1.);}`});
S.add(new T.Mesh(new T.ShapeGeometry(sh),soil));
// stream
const wm=new T.MeshLambertMaterial({color:0x3f9fd0,transparent:true,opacity:.62,side:T.DoubleSide});
{const m=add(S,new T.PlaneGeometry(6,1.6),wm,20.5,-7.8,-.02,false);const q=add(S,new T.PlaneGeometry(6,28),wm,20.5,-7,-14,false);q.rotation.x=-Math.PI/2}
// fish
const fs=new T.Shape();fs.moveTo(.5,0);fs.quadraticCurveTo(.1,.32,-.35,.05);fs.lineTo(-.62,.24);fs.lineTo(-.62,-.24);fs.lineTo(-.35,-.05);fs.quadraticCurveTo(.1,-.32,.5,0);
const fish=[[19.4,-7.55],[20.55,-8.0],[21.65,-7.5]].map(([x,y])=>{const G=new T.Group;add(G,new T.ExtrudeGeometry(fs,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),M(0xf2a23a),0,0,0,false);add(G,new T.SphereGeometry(.05,8,8),M(0x222222),.26,.06,.14,false);G.position.set(x,y,.1);G.scale.setScalar(.72);S.add(G);return G});
// trees
function tree(x,z,s){F.tree(S,x,h(x)+(z<-9?(-z-9)*.09:0),z,s*.9,(x*7|0)%3==0?1:0);return;const G=new T.Group;add(G,new T.CylinderGeometry(.09,.16,2.6,6),M(0x6b4630),0,1.3,0);for(const[a,b,r]of[[0,2.7,1.5],[.9,2.45,.9],[-.9,2.5,1]]){const m=add(G,new T.IcosahedronGeometry(r,1),M(0x6f8f3c,{flatShading:true}),a,b,0);m.scale.y=.28}G.position.set(x,h(x)+(z<-9?(-z-9)*.09:0),z);G.scale.setScalar(s);S.add(G)}
tree(-9,-9,1.6);tree(-13,-6,1.3);tree(8.4,-10,1.7);tree(13.5,-7,1.2);tree(25,-6,1.2);tree(16.5,-11,1.2);tree(2,-15,1.8);tree(-5,-16,1.6);
for(let i=0;i<40;i++){const x=-14+rnd()*30,z=-1-rnd()*9;if(Math.hypot(x,z)<8.5)continue;add(S,new T.IcosahedronGeometry(.08+rnd()*.17,0),M(rnd()>.5?0x9b5f3c:0x8b9a45,{flatShading:true}),x,h(x)+.04,z)}
// tank
const half=(r,a,open=true)=>new T.CylinderGeometry(r,r,a,64,1,open,Math.PI/2,Math.PI);
const conc=M(0xb9b4a8),cut=M(0xdcd6c6),cutD=M(0xa8a196);
function ring(p,a,b,y,mat){const m=add(p,new T.RingGeometry(a,b,64,1,0,Math.PI),mat,0,y,0);m.rotation.x=-Math.PI/2;return m}
const cv=document.createElement('canvas');cv.width=1024;cv.height=480;{const x=cv.getContext('2d');x.fillStyle='#7d6a55';x.fillRect(0,0,1024,480);const C=['#a08a6d','#8c765c','#6a5846','#b09a7c','#75695f','#93806a'];for(let i=0;i<2600;i++){const r=5+rnd()*9,a=rnd()*1024,b=rnd()*480;x.fillStyle=C[rnd()*6|0];x.beginPath();for(let k=0;k<6;k++){const q=k/6*6.283+rnd()*.5;x.lineTo(a+Math.cos(q)*r,b+Math.sin(q)*r)}x.fill()}}
const ot=new T.CanvasTexture(cv);ot.colorSpace=T.SRGBColorSpace;
const tank=new T.Group;S.add(tank);
add(tank,half(4,5),conc,0,2.5,0);add(tank,half(3.5,4.5),conc,0,2.75,0);ring(tank,3.5,4,5,cut);
add(tank,new T.PlaneGeometry(.5,5),cut,3.75,2.5,.01);add(tank,new T.PlaneGeometry(.5,5),cut,-3.75,2.5,.01);add(tank,new T.PlaneGeometry(7,.5),cut,0,.25,.01);
for(const y of[1.3,3.7])add(tank,new T.TorusGeometry(4.03,.07,6,64,Math.PI),M(0x5d6a70),0,y,0).rotation.x=-Math.PI/2;
add(tank,new T.PlaneGeometry(7,3),M(0xffffff,{map:ot}),0,2,.012);
{const m=add(tank,new T.CircleGeometry(3.5,48,0,Math.PI),M(0x8c765c),0,3.5,0);m.rotation.x=-Math.PI/2}
const sm=new T.MeshLambertMaterial({color:TEAL,transparent:true,opacity:.72,side:T.DoubleSide,emissive:0x0a6b5e});
const wetm=new T.MeshBasicMaterial({color:TEAL,transparent:true,opacity:.24});
const wet=add(tank,new T.PlaneGeometry(7,3),wetm,0,2,.02,false);
const pf=add(tank,new T.PlaneGeometry(7,1),sm,0,4,.015,false),pt=add(tank,new T.CircleGeometry(3.5,48,0,Math.PI),sm,0,4.4,0,false);pt.rotation.x=-Math.PI/2;
// pipe & carbon columns
const pipe=M(0x3d6f8e);{const m=add(tank,new T.CylinderGeometry(.13,.13,3.2,10),pipe,-5.4,.55,-1.2);m.rotation.z=Math.PI/2}
for(const x of[-7.3,-8.7]){add(S,new T.CylinderGeometry(.55,.55,2.6,20),M(0xe0a23b),x,1.5,-1.8);add(S,new T.ConeGeometry(.55,.5,20),M(0xb97f28),x,3.05,-1.8)}
// crack
const crk=[[3.48,1.55],[3.6,1.32],[3.72,1.42],[3.85,1.12],[4.03,1.02]],crk2=[[3.72,1.42],[3.66,1.9],[3.8,2.2],[3.72,2.65]],crk3=[[3.85,1.12],[3.76,.8],[3.9,.45]];
const cg=new T.Group;tank.add(cg);const cm=new T.MeshBasicMaterial({color:0x2a2320});
const segs=[];for(const[c,w]of[[crk,.075],[crk2,.04],[crk3,.04]])for(let i=0;i<c.length-1;i++){const[a,b]=c[i],[d,e]=c[i+1],l=Math.hypot(d-a,e-b),m=add(cg,new T.PlaneGeometry(l+.03,w),cm,(a+d)/2,(b+e)/2,.03,false);m.rotation.z=Math.atan2(e-b,d-a);segs.push(m)}
// instanced
const I=(geo,mat,n)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;S.add(m);return m};
const dm=new T.Object3D,put=(m,i,x,y,z,s)=>{dm.position.set(x,y,z);dm.scale.setScalar(Math.max(s,.0001));dm.rotation.set(i,i*2,0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix)};
const gm=new T.MeshLambertMaterial({color:GOLD,emissive:0xa86a00,flatShading:true});
const nug=I(new T.IcosahedronGeometry(1,0),gm,60),ND=Array.from({length:60},()=>[-3.3+rnd()*6.6,.7+rnd()*2.6,.05+rnd()*.06,rnd()]);
const ions=I(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0xffd34d}),110),ID=Array.from({length:110},()=>[rnd(),rnd(),rnd()]);
const drops=I(new T.SphereGeometry(1,8,6),new T.MeshLambertMaterial({color:0x3ff0d2,emissive:0x0f9c86}),130),DD=Array.from({length:130},()=>[-3.3+rnd()*6.6,rnd(),rnd()]);
const jet=I(new T.SphereGeometry(1,8,6),new T.MeshLambertMaterial({color:0x35e6c8,emissive:0x0d8f7b}),110),JD=Array.from({length:110},()=>[rnd(),rnd(),rnd()]);
const tubes=[.06,.25].map(o=>{const V=1.4+o;const c=new T.CatmullRomCurve3(Array.from({length:12},(_,i)=>{const q=i/11*.6;return new T.Vector3(3.98+V*q,1.02+.35*q-3.2*q*q,-.03-o*.3)}));const m=add(S,new T.TubeGeometry(c,24,.06,8),new T.MeshLambertMaterial({color:0x2fd9bd,emissive:0x0d8f7b}),0,0,0);return m});
const pud=add(S,new T.CircleGeometry(1,40,0,Math.PI),sm,5.1,.03,0,false);pud.rotation.x=-Math.PI/2;
// well
const well=new T.Group;S.add(well);{const X=9;add(well,half(.85,1),conc,X,.5,0);add(well,half(.62,1),conc,X,.5,0);for(const a of[-.74,.74])add(well,new T.PlaneGeometry(.23,8.3),cut,X+a,-3.15,.01);add(well,new T.PlaneGeometry(1.25,7.3),new T.MeshBasicMaterial({color:0x2a211d}),X,-3.65,.005);
for(const a of[-.8,.8])add(well,box(.12,2.3,.12),M(0x6b4630),X+a,1.6,-.4);add(well,new T.CylinderGeometry(.09,.09,1.9,8),M(0x6b4630),X,2.3,-.4).rotation.z=Math.PI/2;const rf=add(well,new T.ConeGeometry(1.6,.8,4),M(0x9a6a3a,{flatShading:true}),X,3.1,-.4);rf.rotation.y=.785;
add(well,box(.025,7.6,.025),M(0xe9ddc0),X,-1.5,.05);add(well,new T.CylinderGeometry(.24,.18,.4,14),M(0x9aa7ad),X,-5.3,.1)}
const ww=add(well,new T.PlaneGeometry(1.25,.7),new T.MeshBasicMaterial({color:0x2f8fc4}),9,-6.92,.02,false);
// bund
const good=new T.Group;S.add(good);const rubber=M(0x24303a);
add(good,new T.PlaneGeometry(15,.5),cut,0,-.25,.02);add(good,new T.PlaneGeometry(15.4,.16),rubber,0,-.57,.03);
{const m=add(good,new T.CircleGeometry(7.5,64,0,Math.PI),conc,0,.02,0);m.rotation.x=-Math.PI/2}
add(good,half(7.5,2.2),conc,0,1.1,0);add(good,half(7.05,2.2),conc,0,1.1,0);ring(good,7.05,7.5,2.2,cut);for(const a of[-7.275,7.275])add(good,new T.PlaneGeometry(.45,2.2),cut,a,1.1,.02);
const bf=[-5.525,5.525].map(x=>add(good,new T.PlaneGeometry(3.05,1),sm,x,.5,.025,false)),bt=ring(good,4.02,7.05,1,sm);bt.castShadow=false;
const lamps=[-9.2,9.2].map(x=>{add(good,new T.PlaneGeometry(.34,8.4),M(0xe9eef0),x,-4,.03);add(good,new T.PlaneGeometry(.2,8.2),new T.MeshBasicMaterial({color:0x33434d}),x,-3.95,.04);for(let i=0;i<5;i++)add(good,new T.PlaneGeometry(.34,.05),M(0x33434d),x,-7.9+i*.3,.05);add(good,new T.CylinderGeometry(.28,.28,.9,14),M(0x2f7fb0),x,.45,-.1);return add(good,new T.SphereGeometry(.17,12,10),new T.MeshBasicMaterial({color:0x5dff8a}),x,1.05,-.1,false)});

// ---------- Aurik Prime Farm around the section
const hT=(x,z)=>h(x)+(z<-9?(-z-9)*.09*(1+Math.sin(x*.5+z)*.5)*(x<15||x>25?1:.2):0);
const mt=F.mountains(S,{z:-95,fallX:22});
// plant: tank row and silos behind the cut tank
for(const[x,z]of[[-10,-9],[-3,-12]])F.steelTank(S,x,z,{r:2.4,h:4.4}).position.y=hT(x,z);
F.silo(S,-17,-11).position.y=hT(-17,-11);F.silo(S,-20.5,-8.5,{r:1.3,h:6}).position.y=hT(-20.5,-8.5);
F.waterTower(S,-27,-16);
F.lodge(S,-30,-6,.5);F.flowers(S,-27,-2,5,2,30);
// paddocks on the far bank, with cattle
F.fence(S,29,-3,44,-3,{y:-1.4});F.fence(S,29,-3,29,-14,{y:-1.4});
const cows=[[33,-7,0xffffff,.6],[37,-10,0x8a5a3a,-.8],[41,-6,0xffffff,2.4],[35,-12.5,0x7a4a2a,1.2]].map(([x,z,c,r])=>{const q=F.cow(S,x,z,{col:c,spot:c==0xffffff?0x5a3a2a:0xf2e6d0,r});q.position.y=hT(x,z);return q});
for(const[x,z,s]of[[27,-8,1.3],[45,-12,1.5],[-15,-3,1.1],[-22,-14,1.4]])F.tree(S,x,hT(x,z),z,s,0);
for(let i=0;i<18;i++){const x=-24+rnd()*20,z=-2-rnd()*6;if(x>-12&&x<-1)continue;F.bush(S,x,hT(x,z),z,.4+rnd()*.4,rnd()>.5?0x4f9a3a:0x5fae44)}
// host (white AP hard hat + safety glasses near the tank)
const host=F.person(S,-5.6,-.9,{host:true,hat:'on',glasses:true,r:.35});host.scale.setScalar(1.15);
// ---------- timing (video time = voice time + 0.1 s)
const ST=[0,2.7,8.0,13.1,22.3,33.0,37.5],VO=40.6,END=3.1;window.TOTAL=VO+END;window.SHOTS=ST;
const CAP=[[2.64,"This tank is full"],[3.76,"of *dissolved gold*"],[4.64,"and *cyanide...*"],[6.16,"and it just"],[6.84,"*cracked.*"],[7.92,"First, you"],[8.92,"*lose gold.*"],[9.92,"It's *dissolved,*"],[10.8,"so it *vanishes*"],[11.84,"into the *soil.*"],[13.04,"Then, the"],[13.84,"*real danger.*"],[15.04,"It keeps *sinking,*"],[16.44,"toward *groundwater,*"],[17.72,"*wells* and *streams,*"],[19.24,"where *tiny amounts*"],[20.08,"of *cyanide*"],[20.92,"can *kill fish.*"],[22.24,"Here's the *fix*"],[22.96,"most plants *forget:*"],[24.4,"a tank should"],[25.28,"*never stand alone.*"],[26.64,"Put it on a"],[27.2,"*sealed base,*"],[28.36,"inside a *bund*"],[29.04,"that holds *more*"],[29.76,"than the *whole tank,*"],[30.96,"with *monitoring*"],[31.6,"*wells* downhill."],[32.96,"*Send this* to someone"],[34.0,"who works near"],[34.48,"*leach tanks.*"],[35.52,"Does *your plant*"],[36.16,"have a *bund?*"],[37.44,"*Tomorrow:*"],[38.2,"why *cyanide* needs"],[39.24,"a *high pH.*"]].map(([a,b])=>[a+.1,b]);
const v=(...a)=>new T.Vector3(...a),pr=(x,y,z=0)=>{const p=v(x,y,z).project(cam);return[(p.x+1)*W/2,(1-p.y)*H/2]};
const key=(ks,u)=>F.key(cam,ks,u);
function icon(kind,x,y){g.save();g.translate(x,y);if(kind=='warn'){g.fillStyle='#FF6B3D';g.beginPath();g.moveTo(0,-22);g.lineTo(24,20);g.lineTo(-24,20);g.closePath();g.fill();g.fillStyle='#1d2226';g.fillRect(-3,-8,6,16);g.fillRect(-3,11,6,5)}
  else{g.fillStyle='#3FCF7A';g.beginPath();g.arc(0,0,22,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-10,1);g.lineTo(-3,9);g.lineTo(11,-8);g.stroke()}g.restore()}
function label(txt,x,y,lx,ly,a,col='#fff',sub,ic){if(a<=0)return;const[px,py]=pr(x,y,.05);g.save();g.globalAlpha=cl(a);const pp=.85+.15*ss(0,1,a);g.font='700 42px AR';let w=g.measureText(txt).width;if(sub){g.font='700 30px AR';w=Math.max(w,g.measureText(sub).width)}w+=52+(ic?56:0);const hh=sub?116:74;
  lx=cl(lx,w/2+SAFE.side,W-w/2-SAFE.side);ly=cl(ly,SAFE.top+hh/2,SAFE.caption-120-hh/2);
  g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(lx,ly);g.lineTo(px,py);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(px,py,11,0,7);g.fill();
  g.translate(lx,ly);g.scale(pp,pp);g.fillStyle='rgba(22,27,31,.92)';g.beginPath();g.roundRect(-w/2,-hh/2,w,hh,18);g.fill();const tx=ic?28:0;if(ic)icon(ic,-w/2+42,0);
  g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.font='700 42px AR';g.fillText(txt,tx,sub?-20:2);if(sub){g.fillStyle='#d5dade';g.font='700 30px AR';g.fillText(sub,tx,28)}g.restore()}
function chip(txt,x,y,a,col='#E8B23A',ic){if(a<=0)return;g.save();g.globalAlpha=cl(a);g.font='700 44px AR';const w=g.measureText(txt).width+64+(ic?56:0);g.translate(x,y);g.scale(.85+.15*cl(a),.85+.15*cl(a));g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-40,w,80,40);g.fill();
  if(ic)icon(ic,-w/2+46,0);g.fillStyle='#141311';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,ic?28:0,2);g.restore()}
function caption(t){let i=-1;for(let k=0;k<CAP.length;k++)if(CAP[k][0]<=t)i=k;if(i<0||t>VO)return;const t0=CAP[i][0],e=cl((t-t0)/.13),s=.86+.14*(1-Math.pow(1-e,3));
  g.save();g.translate(W/2,SAFE.caption);g.font='94px AB';g.textBaseline='middle';const P2=CAP[i][1].split('*').map((t,j)=>[t,j%2]),w=P2.reduce((a,[t])=>a+g.measureText(t).width,0),f=Math.min(1,840/w)*s;g.scale(f,f);g.globalAlpha=cl(e*2);
  let x=-w/2;g.textAlign='left';g.lineJoin='round';for(const pass of[0,1]){let X=x;for(const[t,hl]of P2){if(!pass){g.strokeStyle='#15191c';g.lineWidth=26;g.strokeText(t,X,0)}else{g.fillStyle=hl?'#ffd23a':'#fff';g.fillText(t,X,0)}X+=g.measureText(t).width}}g.restore()}
const HOST0=[-5.6,-.9],HOST1=[-10.8,.9];
window.frame=async function(t,data=true){
let k=ST.length-1;while(k>0&&t<ST[k])k--;const u=t-ST[k],safe=k>=4;
U.t.value=t;mt.update(t);const A=(a,b,c=99,e=99.4)=>ss(a,b,u)*(1-ss(c,e,u));
cows.forEach((c,i)=>{if(c.head)c.head.rotation.z=-.25-.2*Math.sin(t*.8+i)});
// state
const crackT=k==0?0:k==1?ss(4.1,4.5,u):1;segs.forEach((m,i)=>m.visible=crackT>i/segs.length);
const leak=k==0?0:k==1?ss(4.3,4.7,u):1;
U.D.value=[0,ss(4.5,5.3,u)*1.2,1.2+u*.62,Math.min(9,5+u*1.4),0,0,0][k];U.L.value=k==3?ss(1.6,7.4,u)*18:0;
good.visible=safe;well.visible=!safe;
const lev=[.85,.85-.05*leak,.8-u*.03,.6-u*.02,.75-u*.035,.38,.36][k];pf.scale.y=lev;pf.position.y=3.5+lev/2;pt.position.y=3.5+lev;
tubes.forEach(m=>{m.visible=leak>0;m.geometry.setDrawRange(0,Math.floor(leak*24)*48)});pud.visible=!safe&&leak>0;const ps=[0,.7*ss(4.5,5.3,u),.8+.06*u,1.2+.02*u,0,0,0][k]||.001;pud.scale.set(ps,ps,1);
const b=k==4?.05+u*.06:.7;bf.forEach(m=>{m.scale.y=b;m.position.y=b/2+.02});bt.position.y=b+.02;
lamps.forEach(l=>l.scale.setScalar(1+.35*Math.max(0,Math.sin(t*5))));
const diss=k==0?0:k==1?ss(.6,3.4,u):.8;
ND.forEach(([x,y,z,r],i)=>put(nug,i,x,y,z,(.07+.07*r)*(1-cl(diss*1.5-r*.5))));
DD.forEach(([x,o,r],i)=>{const f=(o+t*(.12+.08*r))%1;put(drops,i,x+Math.sin(f*9+i)*.12,3.5-f*2.9,.09,k<=3?.035+.03*r:0)});
JD.forEach(([a,b2,c],i)=>{const f=(a+t*1.9)%1,tt=f*.62,vx=1.4+b2*.7,y=1.02+.35*tt-3.2*tt*tt;put(jet,i,4.02+vx*tt,Math.max(y,safe?b:.02),-.05-c*.22+.1,leak>.5&&k<5?(.03+.04*c)*(y>0?1:.3):0)});
tubes.forEach(m=>m.visible=m.visible&&k<5);
ID.forEach(([a,b2,c],i)=>{let x=0,y=0,s=0;if(k==1){const D=ND[i%60];const f=cl((u-.6-D[3]*2.2)/2);x=D[0]+(b2-.5)*.5*f;y=mix(D[1],Math.max(.62,D[1]-1.3*c-.3),f);s=f>0?.045*(.7+c*.6):0}
 else if(k==2||k==3){const dd=U.D.value,f=(a+t*.09)%1;y=-f*dd*.92;x=5-.12*y+(b2-.5)*(.3+.42*-y);s=(.045+.03*c)*ss(0,.08,f)*(1-ss(.9,1,f));if(k==3)s*=1-ss(2,3.5,u)}
 put(ions,i,x,y,.1,s)});
for(const m of[nug,drops,jet,ions])m.instanceMatrix.needsUpdate=true;
const sick=k==3?ss(7.6,8.9,u):0;fish.forEach((f,i)=>{f.rotation.set(0,k==3&&u<7.6?Math.sin(t*6+i)*.25:0,Math.sin(t*2+i)*.05);f.rotation.x=sick*(2.8+i*.15);f.position.y=[-7.5,-8,-7.45][i]+sick*[.3,.7,.25][i]+Math.sin(t*2+i)*.05});
wm.color.set(0x3f9fd0).lerp(new T.Color(0x35b8a0),k==3?ss(6.4,8.4,u)*.6:0);
ww.material.color.set(0x2f8fc4).lerp(new T.Color(0x22c9ac),k==3?ss(4.2,5.4,u):0);
const hp=safe?HOST1:HOST0;host.position.set(hp[0],0,hp[1]);host.rotation.y=safe?.55:.35;
F.animatePerson(host,t,{talk:k==5?1:k==4?.5:0,wave:k==6?ss(.2,.7,u)*(1-ss(2.4,2.9,u)):0});
[()=>key([[0,[-11,1.6,25],[2,3.6,-2]],[2.7,[-9.5,2,22.5],[2,3.3,-2]]],u),
()=>key([[0,[3.5,7.6,16],[0,1.8,0]],[2.4,[1.2,3.9,10.2],[.4,1.4,0]],[3.7,[6.6,2.6,9],[4,.8,0]],[5.3,[6.6,2.1,8.3],[4.2,.4,0]]],u),
()=>key([[0,[7.2,2.1,9.8],[4.4,-.2,0]],[5.1,[4,-.8,15.5],[4.8,-2.3,0]]],u),
()=>key([[0,[5.5,-1.2,18.5],[5.3,-4,0]],[2.2,[7,-1.5,18.5],[6.4,-5,0]],[4.4,[10.5,-1.5,20],[9.8,-5,0]],[6.8,[19,-3.2,14],[19.6,-7.9,0]],[9.2,[19.8,-4.4,11],[20.3,-8.2,0]]],u),
()=>key([[0,[-7,9,38],[0,-1.5,0]],[2.9,[.5,2.6,26],[.4,-1.4,0]],[5,[8,4.4,19],[5.2,-.7,0]],[7.4,[8,4.2,19.5],[5.4,-.8,0]],[8.8,[9,1.5,25],[7.4,-2.6,0]],[10.7,[6.5,2.6,33],[4.9,-2.8,0]]],u),
()=>key([[0,[-15.5,2.9,12.5],[-10,1.9,0]],[4.5,[-16.5,3.4,15],[-9,2,0]]],u),
()=>key([[0,[-16.5,3.4,15],[-9,2,0]],[3.1,[-10,13,44],[4,1,-14]]],u)][k]();
if(k==1){const s=ss(4.15,4.25,u)*(1-ss(4.25,4.8,u))*.16;cam.position.x+=Math.sin(t*70)*s;cam.position.y+=Math.cos(t*83)*s}
cam.updateMatrixWorld();if(t<VO+.6){R.render(S,cam);g.drawImage(R.domElement,0,0)}
if(!window.NOCAP){
if(k==1){label('Cyanide solution',-.3,3.95,330,380,A(.8,1.1,3.4,3.7),'#5fe6cf');label('Dissolved gold',.4,1.8,760,520,A(1.6,1.9,3.5,3.8),'#ffd23a','held in the liquid');label('Crack!',4,1.1,780,420,A(4.4,4.6),'#ff9d6b',0,'warn')}
if(k==2){label('Gold you never see again',5.1,-1.6,560,430,A(1.1,1.4),'#ffd23a','dissolved, lost into the soil')}
if(k==3){label('Groundwater',7.7,-6.4,330,480,A(3.4,3.7,5,5.3),'#8fd4ff');label('Drinking well',9,-1.5,700,380,A(4.4,4.7,6.2,6.5),'#ffffff',0,'warn');label('Stream and fish',21,-7.1,700,420,A(6.6,6.9),'#8fd4ff',0,'warn')}
if(k==4){chip('A tank never stands alone',W/2,380,A(2.8,3.1,4.6,4.9),'#E8B23A');label('Sealed base + liner',-1,-.45,360,1000,A(4.8,5.1,6.4,6.7),'#ffffff',0,'tick');label('Bund wall',7.27,1.4,700,380,A(6.3,6.6,8.4,8.7),'#7dffa0','holds more than the tank','tick');label('Monitoring well',9.2,-3,740,980,A(8.7,9),'#7dffa0',0,'tick')}
if(k==5){chip('Send this to a leach tank worker',W/2,380,A(.1,.4,2.4,2.7));chip('Does your plant have a bund?',W/2,380,A(2.6,2.9),'#FFFFFF')}
if(k==6)chip('Tomorrow: why pH matters',W/2,380,A(.2,.5),'#E8B23A','warn');
if(t>2.3)caption(t);
titleCard(g,W,H,['WHAT HAPPENS','WHEN A LEACH','TANK LEAKS?'],{style:'band',scheme:'gold',hl:2,a:1-ss(2.3,2.65,t)})}
if(t>=VO-.2)endCard(g,W,H,LOGO,t-(VO-.2),{top:'LEACH TANK SERIES',line:'A tank never stands alone.'});
return data?out.toDataURL('image/jpeg',.92):0};
const LOGO=new Image;LOGO.src='logo.png';await LOGO.decode();
await Promise.all([document.fonts.load('94px AB'),document.fonts.load('700 40px AR'),document.fonts.load('600 40px OF'),document.fonts.load('400 40px OF')]);window.READY=1;
