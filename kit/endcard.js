// Aurik Prime end card + like/follow CTA (earth and gold design), inside the 9:16 safe zone (y 300-1240, x 70-1010).
// u = seconds since the card starts fading in. With opts.skill (30 Dec 2026): 5 s = logo, the video's SKILL BADGE with "Earn the skill · link in bio" (2 s), then Like & Follow. Without it: 3 s.
// Use endSeconds(opts) for the card length.
// No website text in the video (Tekena, 29 Dec 2026). opts.top = small label above the logo, opts.line = short closing line.
// Needs fonts OF (Outfit 600) and AB (Archivo Black) loaded.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const pop=(a,b,x)=>{const t=cl((x-a)/(b-a));return t<=0?0:1+Math.sin(t*Math.PI)*.18*(1-t)+(t<1?-(1-t)*(1-t)*.6:0)}; // springy 0 -> 1
export const SAFE={top:300,bottom:1240,side:70,caption:1170};
export const END_SECONDS=3;
export const SKILL_SECONDS=2;
export const endSeconds=(opts={})=>END_SECONDS+(opts.skill?SKILL_SECONDS:0);
function wrap(g,t,max){const w=t.split(' '),L=[];let c='';for(const x of w){const n=c?c+' '+x:x;if(g.measureText(n).width>max&&c){L.push(c);c=x}else c=n}if(c)L.push(c);return L}
function shield(g,r){g.beginPath();g.moveTo(0,-r);g.bezierCurveTo(r*.7,-r*.9,r*.95,-r*.75,r*.95,-r*.55);g.lineTo(r*.95,r*.1);g.bezierCurveTo(r*.95,r*.6,r*.4,r*.9,0,r*1.05);g.bezierCurveTo(-r*.4,r*.9,-r*.95,r*.6,-r*.95,r*.1);g.lineTo(-r*.95,-r*.55);g.bezierCurveTo(-r*.95,-r*.75,-r*.7,-r*.9,0,-r);g.closePath()}
// Skill badge segment: gold shield badge pops, skill name, "Earn the skill" pill, "link in bio". t = seconds into the segment (0-2).
function skillSeg(g,W,t,name,sp){if(t<0||t>SKILL_SECONDS+.25)return;const out=1-ss(SKILL_SECONDS-.25,SKILL_SECONDS+.2,t);
  const bp=pop(0,.45,t);if(bp>0){g.save();g.globalAlpha=out;g.translate(W/2,960);g.scale(bp,bp);g.shadowColor='rgba(232,178,58,.55)';g.shadowBlur=40;shield(g,118);const q=g.createLinearGradient(-118,-118,118,118);q.addColorStop(0,'#F5CE87');q.addColorStop(.5,'#E8B23A');q.addColorStop(1,'#B98A2E');g.fillStyle=q;g.fill();g.shadowBlur=0;g.lineWidth=8;g.strokeStyle='#121211';shield(g,96);g.stroke();
    g.fillStyle='#121211';g.font='34px AB';g.textAlign='center';g.textBaseline='middle';g.fillText('SKILL',0,-34);g.beginPath();g.moveTo(-14,8);g.lineTo(-2,22);g.lineTo(22,-6);g.lineWidth=10;g.lineCap='round';g.lineJoin='round';g.stroke();g.restore();
    // sparkle ring
    if(t<.9){const k=t/.9;for(let i=0;i<12;i++){const an=i/12*Math.PI*2,r=140+k*120;g.globalAlpha=cl(1-k)*out;g.fillStyle=i%2?'#FFFFFF':'#F0C040';g.beginPath();g.arc(W/2+Math.cos(an)*r,960+Math.sin(an)*r,6*(1-k)+2,0,7);g.fill()}}}
  g.globalAlpha=ss(.35,.7,t)*out;g.font='54px AB';let L=wrap(g,name,860).slice(0,2);if(L.length===2){const w=name.split(' ');let best=null;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.abs(g.measureText(a).width-g.measureText(b).width);if(g.measureText(a).width<=860&&g.measureText(b).width<=860&&(!best||d<best[0]))best=[d,[a,b]]}if(best)L=best[1]}L.forEach((ln,i)=>sp(ln,1135+i*62,54,0,'#FFFFFF','54px AB'));
  const pp=pop(.7,1.1,t),py=1135+L.length*62+30;if(pp>0){g.save();g.globalAlpha=out;g.translate(W/2,py);g.scale(pp,pp);g.font='44px AB';const tw=g.measureText('Earn the skill').width+90;g.fillStyle='#E8B23A';g.beginPath();g.roundRect(-tw/2,-48,tw,96,48);g.fill();g.fillStyle='#121211';g.textAlign='center';g.textBaseline='middle';g.fillText('Earn the skill',0,3);g.restore()}
  g.globalAlpha=ss(1.0,1.3,t)*out;sp('link in bio',py+92,36,4,'#D5DADE')}
function heart(g,s){g.beginPath();g.moveTo(0,s*.32);g.bezierCurveTo(-s*.95,-s*.25,-s*.45,-s*.95,0,-s*.42);g.bezierCurveTo(s*.45,-s*.95,s*.95,-s*.25,0,s*.32);g.closePath()}
export function endCard(g,W,H,logo,u,opts={}){
  const a=ss(0,.4,u);if(a<=0)return;g.save();
  g.globalAlpha=a;{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#141311');q.addColorStop(.55,'#1d1410');q.addColorStop(1,'#2b1810');g.fillStyle=q;g.fillRect(0,0,W,H);
  const hill=(y0,amp,f,ph,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=12)g.lineTo(x,y0-amp*(Math.sin(x*f+ph)*.6+Math.sin(x*f*2.3+ph*1.7)*.4));g.lineTo(W,H);g.fill()};
  hill(1560,46,.004,1.2,'#5a2c1a');hill(1620,30,.006,3.1,'#7a3a22');
  for(let i=0;i<26;i++){const x=(i*.618%1)*W,y=1590+28*Math.sin(x*.006+3.1)*.6;g.fillStyle=i%2?'#3f5a2a':'#5e7a3a';g.beginPath();g.ellipse(x,y-8,22+i%3*8,10+i%2*4,0,0,7);g.fill()}
  hill(1690,18,.008,.4,'#a4502e');g.fillStyle='rgba(232,178,58,.55)';g.fillRect(0,1536,W,2)}
  for(let i=0;i<46;i++){const q=(i*.618)%1,y=((i*97.3-u*(18+i%5*9))%1920+1920)%1920;g.globalAlpha=a*(.10+.28*Math.sin(u*2+i)**2);g.fillStyle='#F0C040';g.beginPath();g.arc(q*W,y*.78,1.5+i%4,0,7);g.fill()}
  const sp=(txt,y,size,ls,fill,font='600 '+size+'px OF')=>{g.font=font;g.letterSpacing=ls+'px';g.textAlign='center';g.textBaseline='middle';g.fillStyle=fill;g.fillText(txt,W/2+ls/2,y);g.letterSpacing='0px'};
  const gold=(x0,x1)=>{const q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,'#F5CE87');q.addColorStop(.5,'#E4B65C');q.addColorStop(1,'#D0A348');return q};
  // logo + name + tagline (upper half of the safe zone)
  const e=ss(.15,.8,u),s=330*(.94+.06*e);
  g.globalAlpha=a*e;g.globalCompositeOperation='lighten';g.drawImage(logo,W/2-s*.522,470-s*.47,s,s);g.globalCompositeOperation='source-over';
  if(opts.top){g.globalAlpha=ss(.3,.7,u);sp(opts.top,320,40,12,'#E8B23A')}
  g.globalAlpha=ss(.45,.9,u);sp('AURIK',640,84,18,'#FFFFFF');sp('PRIME',712,40,30,gold(410,670));
  g.globalAlpha=ss(.7,1.1,u);sp(opts.line||'Intelligent Mining. Maximum Value.',780,opts.line?46:32,0,opts.line?'#FFFFFF':'#D5DADE');
  if(opts.line){g.globalAlpha=ss(.8,1.2,u);sp('Intelligent Mining. Maximum Value.',836,28,0,'#D5DADE')}
  if(opts.skill)skillSeg(g,W,u-.9,opts.skill,sp);
  if(opts.skill)u-=SKILL_SECONDS; // the Like & Follow part starts after the skill badge
  // CTA: heart pops and fills, Follow pill pops, a tap turns it into "Following"
  const cy=985,hx=W/2-205,fx=W/2+105;
  const hp=pop(1.0,1.45,u),filled=u>1.55;
  if(hp>0){g.save();g.globalAlpha=1;g.translate(hx,cy);g.scale(hp,hp);
    g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.arc(0,0,78,0,7);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.stroke();
    const hs=56*(filled?1+.14*Math.max(0,Math.sin((u-1.55)*9)*Math.exp(-(u-1.55)*5)):1);g.scale(hs/56,hs/56);heart(g,56);
    if(filled){g.fillStyle='#FF3B5C';g.fill()}else{g.strokeStyle='#FFFFFF';g.lineWidth=7;g.stroke()}g.restore();
    if(filled){const k=u-1.55;if(k<.7){for(let i=0;i<10;i++){const an=i/10*Math.PI*2,r=70+k*170;g.globalAlpha=cl(1-k/.7);g.fillStyle=i%2?'#FF3B5C':'#F0C040';g.beginPath();g.arc(hx+Math.cos(an)*r,cy+Math.sin(an)*r,7*(1-k/.7)+2,0,7);g.fill()}}}}
  const fp=pop(1.35,1.8,u),done=u>2.15;
  if(fp>0){g.save();g.globalAlpha=1;g.translate(fx,cy);const press=1-.08*Math.exp(-Math.pow((u-2.1)*12,2));g.scale(fp*press,fp*press);
    const w=done?400:300,h=112;g.fillStyle=done?'#2b2622':'#E8B23A';g.beginPath();g.roundRect(-w/2,-h/2,w,h,56);g.fill();if(done){g.strokeStyle='#E8B23A';g.lineWidth=4;g.stroke()}
    g.fillStyle=done?'#E8B23A':'#141311';g.font=(done?'48px':'52px')+' AB';g.textAlign='center';g.textBaseline='middle';g.fillText(done?'✓ Following':'+ Follow',0,3);g.restore()}
  // tap ripple on the Follow button
  if(u>1.95&&u<2.6){const k=(u-1.95)/.65;g.globalAlpha=cl(1-k)*.8;g.strokeStyle='#FFFFFF';g.lineWidth=5;g.beginPath();g.arc(fx+40,cy+20,20+k*90,0,7);g.stroke();
    g.globalAlpha=cl(1-k);g.fillStyle='#FFFFFF';g.beginPath();g.arc(fx+40,cy+20,16,0,7);g.fill()}
  g.globalAlpha=ss(1.5,1.9,u);sp('Like & follow for more',1130,50,0,'#FFFFFF','52px AB');
  g.restore()}

// Title card for the first frame (the cover/thumbnail). lines = 1-3 short lines; hl = index of the highlighted line.
// BRAND COLOURS ONLY: black #121211, gold #E8B23A, white #FFFFFF. Variety comes from style + scheme + the 3D scene, never new colours.
// style: 'band' (black band across the middle), 'top' (big title high up), 'box' (title in a rounded box), 'stack' (huge stacked words, left aligned), 'badge' (small badge + big title).
// scheme: 'gold' (white text, gold highlight, black panels), 'white' (gold text, white highlight, black panels), 'inverse' (black text on gold panels, white highlight).
export function titleCard(g,W,H,lines,{style='band',scheme='gold',hl=lines.length-1,badge='',a=1}={}){
  if(a<=0)return;const K='#121211',G='#E8B23A',Wt='#FFFFFF';
  const sc={gold:{txt:Wt,hi:G,panel:'rgba(18,18,17,.78)',edge:G,badgeBg:G,badgeTx:K},white:{txt:G,hi:Wt,panel:'rgba(18,18,17,.78)',edge:Wt,badgeBg:Wt,badgeTx:K},inverse:{txt:K,hi:Wt,panel:'rgba(232,178,58,.96)',edge:K,badgeBg:K,badgeTx:G}}[scheme];
  g.save();g.globalAlpha=a;g.textBaseline='middle';g.lineJoin='round';
  const fit=(txt,size,maxW)=>{g.font=size+'px AB';return Math.min(1,maxW/g.measureText(txt).width)};
  const draw=(txt,x,y,size,col,align='center',stroke=true)=>{const f=fit(txt,size,W-2*SAFE.side-20);g.save();g.translate(x,y);g.scale(f,f);g.font=size+'px AB';g.textAlign=align;
    if(stroke){g.strokeStyle=col==K?'rgba(255,255,255,.9)':'rgba(18,18,17,.95)';g.lineWidth=size*.22;g.strokeText(txt,0,0)}g.fillStyle=col;g.fillText(txt,0,0);g.restore()};
  const L=lines.length,col=i=>i==hl?sc.hi:sc.txt,onPanel=scheme=='inverse';
  const free=i=>scheme=='inverse'?(i==hl?G:Wt):col(i); // text drawn straight on the picture (no panel)
  if(style=='band'){const y0=820-L*62;g.fillStyle=sc.panel;g.fillRect(0,y0-40,W,L*124+80);g.fillStyle=sc.edge;g.fillRect(0,y0-40,W,8);g.fillRect(0,y0+L*124+32,W,8);lines.forEach((t,i)=>draw(t,W/2,y0+40+i*124,112,col(i),'center',false))}
  else if(style=='top'){lines.forEach((t,i)=>draw(t,W/2,SAFE.top+90+i*128,120,free(i)))}
  else if(style=='box'){const bh=L*118+70,y0=760-bh/2;g.fillStyle=sc.panel;g.beginPath();g.roundRect(SAFE.side,y0,W-2*SAFE.side,bh,36);g.fill();g.strokeStyle=sc.edge;g.lineWidth=6;g.stroke();lines.forEach((t,i)=>draw(t,W/2,y0+35+59+i*118,100,col(i),'center',false))}
  else if(style=='stack'){lines.forEach((t,i)=>draw(t,SAFE.side+10,SAFE.top+120+i*150,150,free(i),'left'))}
  else if(style=='badge'){g.font='700 44px AR';const bw=g.measureText(badge).width+56;g.fillStyle=sc.badgeBg;g.beginPath();g.roundRect(W/2-bw/2,SAFE.top+20,bw,72,36);g.fill();g.fillStyle=sc.badgeTx;g.textAlign='center';g.fillText(badge,W/2,SAFE.top+58);
    lines.forEach((t,i)=>draw(t,W/2,SAFE.top+190+i*124,112,free(i)))}
  g.restore()}
