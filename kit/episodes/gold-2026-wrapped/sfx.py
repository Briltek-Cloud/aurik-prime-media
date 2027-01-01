import numpy as np, subprocess, json
SR=48000
C=[('cover',2.5),('intro',3),('record',3),('fall',3),('year',2.5),('buying',3),('banks',3),('podium',3),('africa',3),('mission',3.5),('aurikx',3.5),('cta',3),('end',3)]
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
# whoosh at each card change
for n,_ in C[1:]: add(whoosh(),t0[n]-.12,.28)
# pops when stickers / pills land (pill at +0.05)
for n in ['intro','record','fall','year','buying','banks','podium','africa','mission']: add(pop(1000),t0[n]+.08,.22)
# count-up ticks
for n,s,dur in [('record',.25,1.15),('fall',.3,1.1),('buying',.3,1.2),('banks',.3,1.1),('year',.9,.8)]:
    for k in range(10):
        add(tick(2200+k*60),t0[n]+s+dur*(1-(1-k/10)**(1/3)),.07)
    add(pop(1400,.12),t0[n]+s+dur,.25)
add(pop(700),t0['record']+1.4,.25); add(chime(1560,.9),t0['record']+1.42,.12)
add(pop(800),t0['buying']+1.6,.22)
for k,d in [(1,0),(2,.5),(3,.3)]: add(pop(600+k*120),t0['podium']+.15+d*.9+.35,.22)
add(chime(990,1.0),t0['africa']+.9,.12)
for i in range(4): add(pop(900+i*150),t0['mission']+.7+i*.2,.2)
add(riser(2.0),t0['aurikx']-1.6,.18)
add(impact(),t0['aurikx']+.85,.42)
add(chime(1320,1.6),t0['aurikx']+1.3,.15)
add(pop(1100),t0['cta']+1.3,.3);add(chime(1760,.8),t0['cta']+1.35,.12);add(bell(),t0['cta']+1.5,.18)
add(pop(900),t0['end']+1.0,.25);add(pop(1200),t0['end']+1.95,.25)
np.save('fx.npy',fx);json.dump({'TOT':TOT},open('tot.json','w'));print(TOT, np.abs(fx).max())
