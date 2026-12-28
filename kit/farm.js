// Aurik Prime Farm kit (kit/farm.js): reusable three.js pieces for every episode.
// Style: bright, clean, stylised toy-like 3D (rounded shapes, saturated colours, soft shadows),
// following the Christmas short (xmas.js) and the vat tank leak short (main.js).
// Places: gate, lodge, paddocks with cattle, terraced pit, plant, lab, water tower,
// green mountains with a waterfall and stream. Host: female mining engineer in full PPE.
import * as T from 'three';
import {RoomEnvironment} from './node_modules/three/examples/jsm/environments/RoomEnvironment.js';

export const PAL={grass:0x62a843,grass2:0x4f9238,grassD:0x3f7d2e,earth:0xa4502e,earth2:0xc46a3c,earthD:0x7a3a22,
  gold:0xe8b23a,silver:0xc9d1d8,sky:0x8fd0f0,water:0x3f9fd0,teal:0x19c9b0,hazard:0xff6b3d,ok:0x3fcf7a,
  khaki:0xc2a36b,vest:0xffc21a,white:0xf4f4f0,wood:0x9a6a3e,stone:0xb9ae9f,rock:0x8a7f74};

let seed=5;export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export const reseed=s=>{seed=s};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
export const mix=(a,b,t)=>a+(b-a)*t;
export const M=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
export const P=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.55,metalness:0,...o});
export const B=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
export const box=(a,b,c)=>new T.BoxGeometry(a,b,c);
export function add(p,geo,mat,x=0,y=0,z=0,sh=true){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=sh;p.add(m);return m}
// rounded box (toy look)
export function rbox(w,h,d,r=.08){const s=new T.Shape(),x=-w/2+r,y=-h/2+r,W=w-2*r,H=h-2*r;s.moveTo(x,-h/2);s.lineTo(x+W,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,y);s.lineTo(w/2,y+H);s.quadraticCurveTo(w/2,h/2,x+W,h/2);s.lineTo(x,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,y+H);s.lineTo(-w/2,y);s.quadraticCurveTo(-w/2,-h/2,x,-h/2);
  const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:4});g.translate(0,0,-(d-2*r)/2);return g}

// ---------- renderer, camera, light
export function setup(W,H,{offset=-150,fov=36,bg='day'}={}){
  const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.setPixelRatio(1);
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;R.outputColorSpace=T.SRGBColorSpace;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(fov,W/H,.05,400);if(offset)cam.setViewOffset(W,H,0,offset,W,H);cam.userData.offset=offset;
  const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
  S.background=skyTex(bg);S.fog=new T.Fog(0xcfe9f5,90,240);
  S.add(new T.HemisphereLight(0xe4f4ff,0x5f8a3a,1.0));
  const sun=new T.DirectionalLight(0xfff1d6,1.8);sun.position.set(-14,24,16);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-22,right:22,top:20,bottom:-20,near:1,far:90});sun.shadow.bias=-.0015;sun.shadow.normalBias=.03;sun.shadow.radius=4;S.add(sun,sun.target);
  return {R,S,cam,sun}}
export function skyTex(kind='day'){const c=document.createElement('canvas');c.width=8;c.height=512;const x=c.getContext('2d'),q=x.createLinearGradient(0,0,0,512);
  if(kind=='gold'){q.addColorStop(0,'#5a8fc9');q.addColorStop(.45,'#9fd0ea');q.addColorStop(.62,'#ffe1a8')}else{q.addColorStop(0,'#3f97d8');q.addColorStop(.4,'#8fd0f0');q.addColorStop(.62,'#e6f6fb')}
  x.fillStyle=q;x.fillRect(0,0,8,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}

// soft round blob shadow sprite / glow
let _gt;export function glowTex(){if(_gt)return _gt;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,2,64,64,62);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.3,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,128,128);_gt=new T.CanvasTexture(c);return _gt}
export function glow(p,c,x,y,z,s,o=.8){const m=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.position.set(x,y,z);m.scale.setScalar(s);p.add(m);return m}

// ---------- nature
// rolling green ground. h(x,z) gives the height so props can sit on it.
export function ground(S,{size=220,h=(x,z)=>0,color=PAL.grass}={}){const geo=new T.PlaneGeometry(size,size,180,180);geo.rotateX(-Math.PI/2);const p=geo.attributes.position,col=[];const c1=new T.Color(color),c2=new T.Color(PAL.grass2),c3=new T.Color(0x7cc04e);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,h(x,z));const n=.5+.5*Math.sin(x*.21+Math.cos(z*.17)*2)*Math.cos(z*.13+x*.05);const c=c1.clone().lerp(n>.5?c3:c2,Math.abs(n-.5)*1.2);col.push(c.r,c.g,c.b)}
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();const m=add(S,geo,M(0xffffff,{vertexColors:true}));m.castShadow=false;return m}
export function tree(p,x,y,z,s=1,kind=0){const G=new T.Group;add(G,new T.CylinderGeometry(.12,.18,1.4,8),M(0x7a5232),0,.7,0);
  const cols=[0x4f9a3a,0x5fae44,0x3f8a34];if(kind==1){for(let i=0;i<3;i++)add(G,new T.ConeGeometry(1-.22*i,1.2,10),M(0x3c7f3a),0,1.4+i*.62,0)}
  else for(const[a,b,c,r]of[[0,2,0,1.05],[.55,1.7,.2,.7],[-.5,1.75,-.15,.75],[.1,2.55,-.1,.7]])add(G,new T.IcosahedronGeometry(r,2),M(cols[(a*10|0)%3<0?0:(a*10|0)%3]),a,b,c);
  G.position.set(x,y,z);G.scale.setScalar(s);p.add(G);return G}
export function bush(p,x,y,z,s=1,c=0x4f9a3a){const m=add(p,new T.IcosahedronGeometry(.5,2),M(c),x,y+.3*s,z);m.scale.set(s*1.2,s*.75,s);return m}
export function flowers(p,x,z,w,d,n=40,y=0){const cs=[0xff5a7a,0xffd23a,0xffffff,0xff8a3d,0xc86bff];for(let i=0;i<n;i++){add(p,new T.SphereGeometry(.07,6,5),M(cs[i%5]),x+(rnd()-.5)*w,y+.12,z+(rnd()-.5)*d,false)}}
export function rockM(c=PAL.rock){return M(c,{flatShading:true})}
export function boulder(p,x,y,z,s=1,c=PAL.rock){const g=new T.IcosahedronGeometry(1,1);const q=g.attributes.position;for(let i=0;i<q.count;i++){const k=.82+rnd()*.3;q.setXYZ(i,q.getX(i)*k,q.getY(i)*k*.7,q.getZ(i)*k)}g.computeVertexNormals();const m=add(p,g,rockM(c),x,y,z);m.scale.setScalar(s);m.rotation.y=rnd()*6;return m}
// green mountain range with a waterfall feeding a stream. Returns {update(t)}.
export function mountains(S,{z=-70,fallX=0}={}){const G=new T.Group;S.add(G);
  for(const[x,s,c,y]of[[-55,26,0x4f8f3e,-4],[-20,34,0x5a9e46,-6],[18,30,0x4a8a3a,-5],[52,24,0x5a9e46,-4],[0,20,0x6aa850,-2]]){const m=add(G,new T.SphereGeometry(1,40,20),M(c),x,y,z-8,false);m.scale.set(s*1.3,s*1.05,14)}
  for(const[x,s]of[[-20,8],[18,7]]){const m=add(G,new T.SphereGeometry(1,24,12),M(0x9a8f80,{flatShading:true}),x,s*3.1,z-12,false);m.scale.set(s,s*.7,4)}
  // cliff + waterfall
  const cliff=add(G,rbox(10,16,6,.8),rockM(0x8d8478),fallX,8,z+4,false);
  for(const s of[-1,1]){const m=add(G,new T.SphereGeometry(1,32,16),M(0x4f9a3e),fallX+s*12,0,z+4,false);m.scale.set(9,15,7)}
  for(const s of[-1,1])for(let i=0;i<5;i++)tree(G,fallX+s*(6.5+i*1.6),9+i*.8-(i%2)*2,z+8.5-i*.3,1.4,1);
  const fc=document.createElement('canvas');fc.width=64;fc.height=256;const fx=fc.getContext('2d');for(let i=0;i<220;i++){fx.fillStyle=`rgba(255,255,255,${.25+rnd()*.6})`;fx.fillRect(rnd()*64,rnd()*256,1+rnd()*3,8+rnd()*30)}
  const ft=new T.CanvasTexture(fc);ft.wrapS=ft.wrapT=T.RepeatWrapping;const fm=new T.MeshBasicMaterial({color:0x9fdcff,map:ft,transparent:true,opacity:.92});
  const fall=add(G,new T.PlaneGeometry(3.2,15.5),fm,fallX,7.8,z+7.1,false);
  const foam=[];for(let i=0;i<14;i++)foam.push(add(G,new T.SphereGeometry(.6+rnd()*.5,10,8),M(0xffffff),fallX+(rnd()-.5)*4,.3,z+8+rnd()*1.5,false));
  const pool=add(G,new T.CircleGeometry(5,40),new T.MeshLambertMaterial({color:PAL.water,transparent:true,opacity:.9}),fallX,.08,z+10,false);pool.rotation.x=-Math.PI/2;
  return {G,update(t){ft.offset.y=t*1.6;foam.forEach((f,i)=>{const k=1+.15*Math.sin(t*6+i*1.7);f.scale.set(k,k*.6,k)})}}}
// stream as a flat ribbon along a path [[x,z],...]. Colour can be tinted per segment with tint(fn).
export function stream(S,pts,{w=3,y=.06}={}){const c=new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,y,z)));const n=120,pos=[],col=[],idx=[],uv=[];
  for(let i=0;i<=n;i++){const u=i/n,p=c.getPoint(u),d=c.getTangent(u),nx=-d.z,nz=d.x,k=w*(.85+.15*Math.sin(u*20));for(const s of[-1,1]){pos.push(p.x+nx*k/2*s,y,p.z+nz*k/2*s);col.push(1,1,1);uv.push(s<0?0:1,u*20)}if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const rc=document.createElement('canvas');rc.width=64;rc.height=64;const rx=rc.getContext('2d');rx.fillStyle='#ffffff';rx.fillRect(0,0,64,64);for(let i=0;i<40;i++){rx.fillStyle=`rgba(120,190,235,${.3+rnd()*.4})`;rx.fillRect(rnd()*64,rnd()*64,2+rnd()*14,1.5)}
  const rt=new T.CanvasTexture(rc);rt.wrapS=rt.wrapT=T.RepeatWrapping;rt.colorSpace=T.SRGBColorSpace;
  const mat=new T.MeshLambertMaterial({color:PAL.water,vertexColors:true,map:rt,transparent:true,opacity:.93});const m=add(S,g,mat);m.castShadow=false;
  // banks
  for(let i=0;i<=24;i++){const u=i/24,p=c.getPoint(u),d=c.getTangent(u),nx=-d.z,nz=d.x;for(const s of[-1,1])if(rnd()>.35)boulder(S,p.x+nx*(w/2+.2)*s,.05,p.z+nz*(w/2+.2)*s,.25+rnd()*.3,0xa79c8e)}
  return {m,curve:c,tint(fn){const C=g.attributes.color;for(let i=0;i<=n;i++){const [r,gg,b]=fn(i/n);for(const s of[0,1])C.setXYZ(i*2+s,r,gg,b)}C.needsUpdate=true},update(t){rt.offset.y=-t*.9}}}
export function fence(p,x0,z0,x1,z1,{h=1.1,y=0}={}){const G=new T.Group;p.add(G);const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/2.2)),wd=M(0xb07a45);
  for(let i=0;i<=n;i++){const f=i/n;add(G,rbox(.16,h+.2,.16,.04),wd,mix(x0,x1,f),y+(h+.2)/2,mix(z0,z1,f))}
  for(const k of[.45,.85]){const m=add(G,rbox(L,.12,.08,.03),wd,(x0+x1)/2,y+h*k,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0)}return G}
export function cow(p,x,z,{col=0xffffff,spot=0x5a3a2a,r=0,y=0}={}){const G=new T.Group;const body=add(G,new T.CapsuleGeometry(.45,1,6,14),M(col),0,.95,0);body.rotation.z=Math.PI/2;
  for(let i=0;i<4;i++){const s=add(G,new T.SphereGeometry(.22,10,8),M(spot),-.4+i*.3,1.2-(i%2)*.2,(i%2?.34:-.3));s.scale.set(1,.6,.5)}
  const head=add(G,rbox(.42,.42,.5,.14),M(col),.95,1.15,0);add(G,rbox(.3,.24,.46,.1),M(0xf2b6a6),1.17,1.05,0);for(const s of[-1,1]){add(G,new T.ConeGeometry(.05,.18,6),M(0xf1e6cc),.92,1.42,.15*s);add(G,new T.SphereGeometry(.035,6,6),B(0x111111),1.13,1.24,.17*s,false)}
  for(const[a,b]of[[-.5,-.22],[-.5,.22],[.5,-.22],[.5,.22]])add(G,new T.CylinderGeometry(.09,.08,.6,8),M(col),a,.3,b);
  G.position.set(x,y,z);G.rotation.y=r;p.add(G);G.head=head;return G}

// ---------- buildings
// farmhouse lodge with veranda
export function lodge(p,x,z,r=0){const G=new T.Group;const wall=M(0xf3e6cf),roof=M(0x9b3b2a),wd=M(0x8a5a34);
  add(G,rbox(7,3,5,.12),wall,0,1.5,0);const rs=new T.Shape();rs.moveTo(-4.2,0);rs.lineTo(0,2.4);rs.lineTo(4.2,0);rs.closePath();const rf=add(G,new T.ExtrudeGeometry(rs,{depth:6,bevelEnabled:false}),roof,0,3,-3);
  add(G,box(8,.25,2.4),wd,0,.12,3.6);add(G,box(8.2,.15,2.6),roof,0,2.9,3.65);for(const a of[-3.8,-1.3,1.3,3.8])add(G,new T.CylinderGeometry(.1,.1,2.8,8),wd,a,1.5,4.7);
  for(const a of[-2.2,2.2]){add(G,box(1.2,1.1,.1),M(0x9fd6f0),a,1.8,2.52);add(G,box(1.4,.12,.15),wd,a,1.2,2.55)}add(G,box(1.1,2,.1),wd,0,1,2.52);
  add(G,box(.7,1.2,.7),M(0xb9ae9f),2.5,4.6,-1);G.position.set(x,0,z);G.rotation.y=r;p.add(G);return G}
// entrance gate with stone pillars, lamps and the gold AP sign
export function gate(p,x,z,signTex){const G=new T.Group;const st=M(0xc8bba8),blk=P(0x1c1f22,{metalness:.6,roughness:.4}),gd=P(0xe8b23a,{metalness:.9,roughness:.3});
  for(const s of[-1,1]){add(G,rbox(1.4,4,1.4,.1),st,4.5*s,2,0);add(G,rbox(1.7,.35,1.7,.08),st,4.5*s,4.15,0);add(G,new T.CylinderGeometry(.18,.25,.5,10),blk,4.5*s,4.55,0);glow(G,0xffe7a0,4.5*s,4.95,0,1.2,.7);add(G,new T.SphereGeometry(.22,12,10),B(0xfff1c0),4.5*s,4.95,0,false)}
  for(const s of[-1,1]){for(let i=0;i<9;i++)add(G,box(.07,2.6,.07),blk,s*(.35+i*.42),1.4,0);for(const y of[.4,2.5])add(G,box(3.7,.1,.1),blk,s*2.05,y,0)}
  add(G,box(8,.2,.25),blk,0,3.6,0);const sg=add(G,box(5.2,1,.12),blk,0,4.3,0);
  if(signTex){add(G,new T.PlaneGeometry(5,.9),new T.MeshBasicMaterial({map:signTex,transparent:true}),0,4.3,.07,false)}
  G.position.set(x,0,z);p.add(G);return G}
export function textTex(lines,{w=1024,h=184,bg='rgba(0,0,0,0)',col='#e8b23a',font='600 92px OF'}={}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.font=font;lines.forEach((l,i)=>x.fillText(l,w/2,h/2+(i-(lines.length-1)/2)*h/lines.length));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
export function waterTower(p,x,z){const G=new T.Group;const s=P(0xc9d1d8,{metalness:.5,roughness:.35});for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])add(G,new T.CylinderGeometry(.12,.12,6,8),s,a,3,b);add(G,new T.CylinderGeometry(1.9,1.9,2.6,24),s,0,7.2,0);add(G,new T.ConeGeometry(2.05,.9,24),s,0,8.95,0);G.position.set(x,0,z);p.add(G);return G}
// white lab with a blue flask symbol
export function lab(p,x,z,r=0){const G=new T.Group;add(G,rbox(6,3,4.5,.15),M(0xf7f8f8),0,1.5,0);add(G,box(6.4,.3,4.9),M(0xd7dde2),0,3.1,0);
  const fs=new T.Shape();fs.moveTo(-.25,.9);fs.lineTo(.25,.9);fs.lineTo(.25,.3);fs.lineTo(.8,-.7);fs.lineTo(-.8,-.7);fs.lineTo(-.25,.3);fs.closePath();add(G,new T.ShapeGeometry(fs),B(0x2f7fd0),0,2,2.27,false);
  for(const a of[-2,2])add(G,box(1.1,1,.1),M(0x9fd6f0),a,1.7,2.27);G.position.set(x,0,z);G.rotation.y=r;p.add(G);return G}
// simple sample table / bench
export function bench(p,x,y,z,w=2.4,d=1.1){const G=new T.Group;add(G,rbox(w,.12,d,.04),M(0xe9e2d4),0,y,0);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])add(G,box(.08,y,.08),M(0x6d7780),a*(w/2-.1),y/2,b*(d/2-.1));G.position.set(x,0,z);p.add(G);return G}

// ---------- people (toy-like, always in correct PPE)
// opts: host (burgundy braids, AP vest), hat ('on' | 'hand'), glasses, vest colour, skin.
export function person(p,x,z,{host=false,hat='on',glasses=true,skin=0x7a4a30,shirt=PAL.khaki,vest=0xffb81c,r=0,y=0,s=1}={}){
  const G=new T.Group,sk=M(skin),kh=M(shirt),boot=M(0x6b4226),vm=M(vest),refl=M(0xe8eef2,{emissive:0x555555});
  const legs=[];for(const a of[-.14,.14]){const L=new T.Group;L.position.set(a,.95,0);add(L,new T.CapsuleGeometry(.12,.6,4,10),M(0x8f7a52),0,-.45,0);add(L,rbox(.24,.2,.38,.07),boot,0,-.86,.06);G.add(L);legs.push(L)}
  add(G,new T.CapsuleGeometry(.28,.5,6,14),kh,0,1.35,0);
  const v=add(G,new T.CapsuleGeometry(.3,.36,6,14),vm,0,1.42,0);v.scale.set(1.02,1,.98);
  for(const yy of[1.3,1.52])add(G,new T.CylinderGeometry(.307,.307,.05,20,1,true),refl,0,yy,0);
  if(host){const ap=add(G,new T.PlaneGeometry(.2,.12),new T.MeshBasicMaterial({map:textTex(['AP'],{w:128,h:80,font:'700 60px OF',col:'#1c1f22',bg:'#e8b23a'})}),.14,1.62,.29,false)}
  const arms=[];for(const a of[-1,1]){const A=new T.Group;A.position.set(.36*a,1.72,0);add(A,new T.CapsuleGeometry(.09,.5,4,10),kh,0,-.3,0);add(A,new T.SphereGeometry(.1,10,8),M(0x3d4a56),0,-.62,0);G.add(A);arms.push(A)}// gloved hands
  const Hd=new T.Group;Hd.position.set(0,2.08,0);G.add(Hd);add(Hd,new T.SphereGeometry(.25,20,16),sk,0,0,0);
  for(const a of[-1,1])add(Hd,new T.SphereGeometry(.035,8,6),B(0x1a1a1a),.09*a,.02,.23,false);
  const sm=add(Hd,new T.TorusGeometry(.07,.015,6,12,Math.PI),B(0x3a1a12),0,-.08,.22,false);sm.rotation.z=Math.PI;
  if(host){const hair=M(0x6e1a2a);add(Hd,new T.SphereGeometry(.265,20,14,0,6.3,0,1.5),hair,0,.02,-.02);for(const a of[-1,1]){const br=new T.Group;br.position.set(.2*a,-.05,-.12);for(let i=0;i<5;i++)add(br,new T.SphereGeometry(.065-i*.006,8,6),hair,0,-i*.11,-i*.02);Hd.add(br)}}
  if(glasses&&hat=='on'){const gm=new T.MeshStandardMaterial({color:0x9fdcff,transparent:true,opacity:.45,metalness:.2,roughness:.1});add(Hd,rbox(.4,.12,.05,.03),gm,0,.03,.24,false)}
  const hatG=new T.Group;add(hatG,new T.SphereGeometry(.29,20,12,0,6.3,0,1.6),P(0xf7f7f4,{roughness:.35}),0,0,0);const br=add(hatG,new T.CylinderGeometry(.36,.36,.03,24),P(0xf7f7f4,{roughness:.35}),0,0,.04);
  add(hatG,box(.06,.06,.5),P(0xf7f7f4),0,.27,0);if(host)add(hatG,new T.PlaneGeometry(.14,.08),new T.MeshBasicMaterial({map:textTex(['AP'],{w:128,h:80,font:'700 60px OF',col:'#e8b23a',bg:'#ffffff'})}),0,.15,.25,false);
  if(hat=='on'){hatG.position.set(0,.1,0);Hd.add(hatG)}else{hatG.position.set(0,-.62,.12);hatG.rotation.x=-1.2;arms[0].add(hatG)}
  if(host){add(G,rbox(.1,.22,.07,.03),M(0x222222),-.22,1.62,.25)}// radio
  G.position.set(x,y,z);G.rotation.y=r;G.scale.setScalar(s);p.add(G);G.arms=arms;G.legs=legs;G.head=Hd;return G}
// gentle idle / talking animation
export function animatePerson(m,t,{talk=0,wave=0,walk=0}={}){m.head.rotation.y=Math.sin(t*.9)*.12;m.head.rotation.x=talk*Math.sin(t*7)*.04;
  m.arms[1].rotation.z=.12+wave*(2.4+.25*Math.sin(t*9));m.arms[0].rotation.z=-.12-talk*.25*(1+Math.sin(t*2.2))*.5;
  m.legs.forEach((l,i)=>l.rotation.x=walk*Math.sin(t*7+i*Math.PI)*.45)}

// ---------- camera helper: keyframes [[time,[px,py,pz],[lx,ly,lz]],...]
export function key(cam,ks,u){let i=0;while(i<ks.length-2&&u>ks[i+1][0])i++;const[a,p,l]=ks[i],[b,q,m]=ks[i+1],e=ss(a,b,u);cam.position.set(...p.map((x,j)=>mix(x,q[j],e)));cam.lookAt(...l.map((x,j)=>mix(x,m[j],e)))}

// ---------- processing plant (added 27 Dec 2026)
// yellow handrail along a path of points [[x,z],...] at height y
export function rail(p,pts,y,{h=1,col=0xffc21a}={}){const G=new T.Group;p.add(G);const m=M(col);
  for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1],L=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(L/1.4));
    for(let k=0;k<=n;k++){const f=k/n;add(G,new T.CylinderGeometry(.04,.04,h,6),m,mix(a,c,f),y+h/2,mix(b,d,f),false)}
    for(const q of[.5,1]){const r=add(G,new T.CylinderGeometry(.04,.04,L,6),m,(a+c)/2,y+h*q,(b+d)/2,false);r.rotation.z=Math.PI/2;r.rotation.y=-Math.atan2(d-b,c-a)}}return G}
// closed steel tank with an agitator motor on top
export function steelTank(p,x,z,{r=3,h=5}={}){const G=new T.Group;const s=P(0xc9d1d8,{metalness:.55,roughness:.35});
  add(G,new T.CylinderGeometry(r,r,h,40),s,0,h/2,0);for(const y of[h*.3,h*.65])add(G,new T.TorusGeometry(r+.03,.06,6,40),P(0x9aa4ad,{metalness:.6}),0,y,0).rotation.x=Math.PI/2;
  add(G,new T.CylinderGeometry(r+.05,r+.05,.15,40),P(0xaab3bb),0,h,0);{const mo=F_motor();mo.position.set(0,h+.15,0);G.add(mo)}
  G.position.set(x,0,z);p.add(G);return G}
function F_motor(){const G=new T.Group;add(G,box(3.6,.18,.7),M(0xffc21a),0,.09,0);add(G,new T.CylinderGeometry(.35,.35,.8,16),M(0x2f7fb0),0,.58,0);add(G,new T.CylinderGeometry(.2,.2,.3,12),M(0x3d4a56),0,1.1,0);return G}
// silver silo
export function silo(p,x,z,{r=1.6,h=7}={}){const G=new T.Group;const s=P(0xd3d9de,{metalness:.55,roughness:.3});add(G,new T.CylinderGeometry(r,r,h,28),s,0,h/2+2,0);add(G,new T.ConeGeometry(r,1.3,28),s,0,h+2.65,0);add(G,new T.ConeGeometry(r,1.6,28),s,0,1.2,0).rotation.x=Math.PI;
  for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])add(G,new T.CylinderGeometry(.08,.08,2.2,6),M(0x8a949c),a*r*.65,1.1,b*r*.65);G.position.set(x,0,z);p.add(G);return G}
// inclined conveyor with ore lumps (update(t) moves them)
export function conveyor(p,x0,y0,z0,x1,y1,z1){const G=new T.Group;p.add(G);const a=new T.Vector3(x0,y0,z0),b=new T.Vector3(x1,y1,z1),L=a.distanceTo(b),mid=a.clone().lerp(b,.5);
  const belt=new T.Group;belt.position.copy(mid);belt.lookAt(b);G.add(belt);add(belt,box(1.1,.25,L),M(0x2b3035),0,0,0);for(const s of[-1,1])add(belt,box(.08,.4,L),M(0xffc21a),.6*s,.15,0);
  const n=Math.round(L/2.5);for(let i=0;i<=n;i++){const q=a.clone().lerp(b,i/n);add(G,new T.CylinderGeometry(.08,.08,q.y,6),M(0x8a949c),q.x,q.y/2,q.z)}
  const lumps=Array.from({length:Math.round(L*2)},(_,i)=>{const m=add(belt,new T.IcosahedronGeometry(.16+rnd()*.08,0),rockM(rnd()>.5?0x9a6a4a:0x7d6a5a),(rnd()-.5)*.6,.25,0);m.o=i/Math.round(L*2);return m});
  return {G,update(t){lumps.forEach(m=>{m.position.z=((m.o+t*.05)%1-.5)*L})}}}
// cut-away leach tank: steel shell, pulp with ore grains, agitator, air sparger and bubbles, dissolved gold dots.
// update(t,{air,gold,grain}) air 0..1 bubbles, gold 0..1 dissolved gold dots, grain 0..1 ore swirl visibility.
export function leachTank(p,x,z,{r=3,h=5,level=4.3}={}){const G=new T.Group;p.add(G);G.position.set(x,0,z);
  const half=(rr,hh,open=true)=>new T.CylinderGeometry(rr,rr,hh,64,1,open,Math.PI/2,Math.PI);
  const st=P(0xc9d1d8,{metalness:.55,roughness:.35,side:T.DoubleSide}),cut=M(0xe8ecef),inner=M(0x9fa9b1,{side:T.BackSide});
  add(G,half(r,h),st,0,h/2,0);add(G,half(r-.15,h),inner,0,h/2,0);
  const ring=add(G,new T.RingGeometry(r-.15,r,64,1,0,Math.PI),cut,0,h+.001,0);ring.rotation.x=-Math.PI/2;
  for(const s of[-1,1])add(G,new T.PlaneGeometry(.15,h),cut,s*(r-.075),h/2,.002,false);
  const fl=add(G,new T.CircleGeometry(r,48,0,Math.PI),M(0x8a949c),0,.02,0);fl.rotation.x=-Math.PI/2;
  // pulp: back volume + front cut face + top surface
  const pc=document.createElement('canvas');pc.width=512;pc.height=512;const px=pc.getContext('2d');px.fillStyle='#1fb9a2';px.fillRect(0,0,512,512);
  for(let i=0;i<900;i++){const c=['#15a08c','#2fd3ba','#5fe6cf','#118a79','#7a8f83','#8c7a62'][i%6];px.fillStyle=c;px.globalAlpha=.25+rnd()*.35;px.beginPath();px.arc(rnd()*512,rnd()*512,2+rnd()*7,0,7);px.fill()}
  const ptx=new T.CanvasTexture(pc);ptx.wrapS=ptx.wrapT=T.RepeatWrapping;ptx.colorSpace=T.SRGBColorSpace;ptx.repeat.set(2,1.4);
  const pm=new T.MeshLambertMaterial({color:0xffffff,map:ptx,transparent:true,opacity:.62,emissive:0x0a5a4f,side:T.DoubleSide,depthWrite:false});
  const back=add(G,half(r-.16,level),new T.MeshLambertMaterial({color:0x19c9b0,emissive:0x0a6b5e,side:T.BackSide}),0,level/2,0,false);
  const front=add(G,new T.PlaneGeometry(2*(r-.16),level),pm,0,level/2,.01,false);
  const top=add(G,new T.CircleGeometry(r-.16,48,0,Math.PI),new T.MeshLambertMaterial({color:0x2fd3ba,emissive:0x0a6b5e,transparent:true,opacity:.9}),0,level,0,false);top.rotation.x=-Math.PI/2;
  // agitator
  const shaft=new T.Group;G.add(shaft);add(shaft,new T.CylinderGeometry(.09,.09,h+.6,10),P(0x6d7780,{metalness:.7}),0,(h+.6)/2,-.0);
  for(let i=0;i<3;i++){const b=add(shaft,box(1.7,.06,.45),P(0x6d7780,{metalness:.7}),Math.cos(i*2.09)*.85,1,Math.sin(i*2.09)*.85);b.rotation.y=-i*2.09;b.rotation.x=.4}
  const mot=F_motor();mot.position.set(0,h,0);G.add(mot);
  // sparger ring at the bottom
  const sp=add(G,new T.TorusGeometry(1.6,.07,6,40,Math.PI),P(0x3d6f8e),0,.35,0);sp.rotation.x=-Math.PI/2;sp.rotation.z=Math.PI;
  // instanced: ore grains, bubbles, dissolved gold
  const I=(geo,mat,n)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;G.add(m);return m};
  const dm=new T.Object3D,put=(m,i,x,y,z,s)=>{dm.position.set(x,y,z);dm.scale.setScalar(Math.max(s,.0001));dm.rotation.set(i,i*2,0);dm.updateMatrix();m.setMatrixAt(i,dm.matrix)};
  const NG=160,ore=I(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color:0x8c6a50,flatShading:true}),NG),OD=Array.from({length:NG},()=>[rnd(),rnd(),rnd(),rnd()]);
  const NA=14,au=I(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:0xffc22e,metalness:.8,roughness:.35,emissive:0x5a3a00}),NA),AD=Array.from({length:NA},()=>[rnd(),rnd(),rnd()]);
  const NB=120,bub=I(new T.SphereGeometry(1,10,8),new T.MeshLambertMaterial({color:0xe9fbff,emissive:0x5a8a90,transparent:true,opacity:.8}),NB),BD=Array.from({length:NB},()=>[rnd(),rnd(),rnd()]);
  const ND=150,dis=I(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0xffd34d}),ND),DD=Array.from({length:ND},()=>[rnd(),rnd(),rnd()]);
  const spot=(a,rad,y,ang)=>{const th=Math.PI*(.05+.9*a)+ang;return[Math.cos(th)*rad,y,-Math.abs(Math.sin(th))*rad*.98-.04]};
  return {G,shaft,update(t,{air=1,gold=0,grain=1,auGrain=1}={}){shaft.rotation.y=t*1.6;ptx.offset.x=t*.05;ptx.offset.y=Math.sin(t*.4)*.05;
    for(let i=0;i<NG;i++){const[a,b,c,d]=OD[i];const rad=.4+2.3*b,y=.25+(level-.5)*((c+t*.02*(d+.3))%1);const ang=t*(.25+.25*d);const th=a*6.283+ang;put(ore,i,Math.cos(th)*rad,y,-Math.abs(Math.sin(th))*rad,grain*(.05+.07*d))}
    for(let i=0;i<NA;i++){const[a,b,c]=AD[i];const rad=.6+2*b,y=.4+(level-1)*c+.2*Math.sin(t+i);const th=a*6.283+t*.3;put(au,i,Math.cos(th)*rad,y,-Math.abs(Math.sin(th))*rad,auGrain*.07)}
    for(let i=0;i<NB;i++){const[a,b,c]=BD[i];const ph=(c+t*.35*(.7+.5*b))%1;const th=Math.PI*a;const rad=1.6+.25*(b-.5);put(bub,i,Math.cos(th)*rad+.15*Math.sin(ph*12+i),.35+ph*(level-.35),-Math.sin(th)*rad*.95,air*(.05+.07*b)*(ph<.96?1:0))}
    for(let i=0;i<ND;i++){const[a,b,c]=DD[i];const rad=.3+2.4*b,y=.3+(level-.4)*((c+t*.01)%1);const th=a*6.283+t*.15;put(dis,i,Math.cos(th)*rad,y,-Math.abs(Math.sin(th))*rad*.97,gold*.03*(.7+.6*Math.sin(t*3+i)**2))}
    for(const m of[ore,au,bub,dis])m.instanceMatrix.needsUpdate=true}}}
// hazard board: post with a red-orange warning triangle (symbol only)
export function hazardBoard(p,x,y,z,r=0){const G=new T.Group;add(G,new T.CylinderGeometry(.05,.05,1.4,8),M(0x6d7780),0,.7,0);
  const s=new T.Shape();s.moveTo(0,.42);s.lineTo(.48,-.38);s.lineTo(-.48,-.38);s.closePath();add(G,new T.ShapeGeometry(s),B(0xff6b3d),0,1.55,.03,false);
  add(G,box(.07,.36,.02),B(0x1d2226),0,1.55,.05,false);add(G,box(.07,.07,.02),B(0x1d2226),0,1.3,.05,false);add(G,box(1.1,1,.04),M(0xf4f4f0),0,1.5,0);
  G.position.set(x,y,z);G.rotation.y=r;p.add(G);return G}

// ---------- lab pieces (added 28 Dec 2026)
// bottle-roll leach test rig: base, two steel rollers, two bottles of process solution. update(t) spins them.
export function bottleRoll(p,x,y,z){const G=new T.Group;G.position.set(x,y,z);p.add(G);add(G,rbox(2.2,.16,.9,.04),M(0x6d7780),0,.08,0);
  const rollers=[];for(const zz of[-.25,.25]){const r=add(G,new T.CylinderGeometry(.06,.06,2,12),P(0x9aa4ad,{metalness:.6}),0,.24,zz);r.rotation.z=Math.PI/2;rollers.push(r)}
  const bottles=[-.5,.5].map(x0=>{const B2=new T.Group;B2.position.set(x0,.47,0);G.add(B2);const b=add(B2,new T.CylinderGeometry(.22,.22,.7,24),new T.MeshStandardMaterial({color:0xf4f8fa,roughness:.3,transparent:true,opacity:.9}),0,0,0);b.rotation.z=Math.PI/2;
    const l=add(B2,new T.CylinderGeometry(.205,.205,.5,24),M(0x19c9b0),0,0,0);l.rotation.z=Math.PI/2;const c=add(B2,new T.CylinderGeometry(.11,.11,.14,16),M(0x2f7fd0),.41,0,0);c.rotation.z=Math.PI/2;add(B2,box(.05,.46,.46),M(0xffc21a),-.1,0,0);return B2});
  return {G,update(t){rollers.forEach(r=>r.rotation.x=t*6);bottles.forEach(b=>b.rotation.x=-t*2.7)}}}
// whiteboard on two posts with a canvas texture (draw on .ctx, then call .refresh())
export function board(p,x,y,z,r=0,{w=3.6,h=2.6}={}){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*(h-.2)/(w-.2));const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  const G=new T.Group;add(G,rbox(w,h,.12,.06),M(0x2b3035),0,0,0);add(G,new T.PlaneGeometry(w-.2,h-.2),new T.MeshBasicMaterial({map:tex}),0,0,.07,false);
  for(const s of[-1,1])add(G,new T.CylinderGeometry(.05,.05,y-.1,8),M(0x6d7780),s*(w/2-.3),-(y-.1)/2-h/2+.6,-.02);G.position.set(x,y,z);G.rotation.y=r;p.add(G);return {G,ctx:c.getContext('2d'),refresh(){tex.needsUpdate=true}}}
