import numpy as np, subprocess, json
SR=48000
import json
CJ=json.load(open('cards.json'));C=[(c['id'],c['d']) for c in CJ]
t0={};a=0
for n,d in C: t0[n]=a;a+=d
TOT=a
L=int((TOT+.5)*SR);fx=np.zeros((L,2))
rng=np.random.default_rng(3)
def add(sig,t,g=1.0,pan=0.0):
    i=int(t*SR);s=sig[:max(0,L-i)]
    fx[i:i+len(s),0]+=s*g*(1-pan)**.5*1.0; fx[i:i+len(s),1]+=s*g*(1+pan)**.5*1.0
def env(n,a,r):
    e=np.ones(n);ai=int(a*SR);ri=int(r*SR)
    if ai: e[:ai]=np.linspace(0,1,ai)
    e[-ri:]*=np.exp(-np.linspace(0,6,ri)); return e
def lp(x,k):  # one-pole
    y=np.zeros_like(x);s=0
    for i in range(len(x)): s+=k*(x[i]-s);y[i]=s
    return y
def whoosh(d=.38):
    n=int(d*SR);x=rng.standard_normal(n);t=np.arange(n)/SR
    # band sweep by mixing two lowpasses
    k=np.linspace(.02,.25,n)**1.0
    y=np.zeros(n);s=0;s2=0
    for i in range(n): s+=k[i]*(x[i]-s);s2+=k[i]*(s-s2);y[i]=s-s2*.6
    e=np.sin(np.pi*np.linspace(0,1,n))**2
    return y*e/np.abs(y).max()
def pop(f=900,d=.09):
    n=int(d*SR);t=np.arange(n)/SR;fr=f*(1+2*np.exp(-t*60))
    return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*45)
def tick(f=2400):
    n=int(.025*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*f*t)*np.exp(-t*260)
def chime(f=1320,d=1.2):
    n=int(d*SR);t=np.arange(n)/SR;return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*(3+m*2))/m for m in (1,2.01,3.02))*.6
def riser(d=2.0):
    n=int(d*SR);t=np.arange(n)/SR;x=rng.standard_normal(n)
    y=lp(x,.08)+lp(x,.3)*np.linspace(0,1,n)
    tone=np.sin(2*np.pi*np.cumsum(np.linspace(200,900,n))/SR)*.3
    return (y/np.abs(y).max()+tone)*np.linspace(0,1,n)**2
def impact(d=1.6):
    n=int(d*SR);t=np.arange(n)/SR;boom=np.sin(2*np.pi*np.cumsum(55+80*np.exp(-t*12))/SR)*np.exp(-t*3)
    x=rng.standard_normal(n);crack=lp(x,.4)*np.exp(-t*18)
    return boom*1.0+crack*.5
def bell():
    return chime(880,1.0)*.7+chime(1175,1.0)*.5

for c in CJ[1:]: add(whoosh(),t0[c['id']]-.12,.28)
for c in CJ:
    n=c['id'];T0=t0[n]
    if n not in ('cover','end','aurikx','cta','share','tour'): add(pop(1000),T0+.08,.2)
    for p in c.get('pops',[]): add(pop(700+int(p*150)%600),T0+p,.24)
    for p in c.get('chimes',[]): add(chime(1320,1.0),T0+p,.12)
    if 'count' in c:
        s0,dur=c['count']
        for k in range(10): add(tick(2200+k*60),T0+s0+dur*(1-(1-k/10)**(1/3)),.07)
        add(pop(1400,.12),T0+s0+dur,.25)
    if 'ticks' in c:
        a,b=c['ticks'];x=a
        while x<b: add(tick(1600),T0+x,.12);x+=.25
    if 'ding' in c: add(chime(1760,1.2),T0+c['ding'],.2);add(pop(900),T0+c['ding'],.3)
A=t0['aurikx']
add(riser(2.0),A-1.6,.18);add(impact(),A+.85,.42);add(chime(1320,1.6),A+1.3,.15)
Ct=t0['cta'];add(pop(1100),Ct+1.3,.3);add(chime(1760,.8),Ct+1.35,.12);add(bell(),Ct+1.5,.18)
E=t0['end'];add(pop(900),E+1.0,.25);add(pop(1200),E+1.95,.25)
np.save('fx.npy',fx);json.dump({'TOT':TOT},open('tot.json','w'));print(TOT,np.abs(fx).max())
