import numpy as np,wave,json,sys
from scipy.signal import butter,sosfilt
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768.
sr=48000;TE=float(sys.argv[1]) if len(sys.argv)>1 else 46.4;n=int(TE*sr)
v=rd('voice.wav');m=rd('music.wav')
V=np.zeros((n,2));q=min(n,len(v));V[:q]=v[:q]
V=sosfilt(butter(2,80,'high',fs=sr,output='sos'),V,axis=0)  # clean the voice: 80 Hz high-pass
act=np.abs(V).max(1)>.02;rms=lambda x:np.sqrt(np.mean(x**2))
V*=.12/rms(V[act])
# speech envelope (smoothed), 1 while speaking, 0 in pauses
env=np.convolve(np.abs(V).mean(1),np.ones(2400)/2400,'same');sp=np.clip(env/.025,0,1)
k=int(.25*sr);sp=np.convolve(sp,np.ones(k)/k,"same")
sp=np.clip(sp*1.6,0,1)
# music: same loudness as the voice, then -22 dB under speech, about -13 dB in pauses, fade in/out
M=np.zeros((n,2));q=min(n,len(m));M[:q]=m[:q];M*=.12/rms(M[:q])
t=np.arange(n)/sr;VO=float(json.load(open('times.json'))['vo'])
gdb=-13-9*sp;gdb=np.where(t>VO+.1,-11.,gdb)
G=10**(gdb/20)*np.clip(t/.4,0,1)*np.clip((TE-t)/1.4,0,1);M*=G[:,None]
# a few quiet effects that bring on-screen moments alive
r=np.random.default_rng(4);X=np.zeros((n,2));bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def put(x,at,g,pan=0):
    i=int(at*sr);q=min(len(x),n-i);X[i:i+q,0]+=x[:q]*g*(1-pan);X[i:i+q,1]+=x[:q]*g*(1+pan)
T=json.load(open('times.json'))
for c in T.get('whoosh',[]):  # gentle whoosh on a scene change
    d=.6;q=np.arange(int(d*sr))/sr;sweep=bp(r.normal(size=len(q)),300,2400)*np.sin(np.pi*q/d)**2;put(sweep,c-.3,.05,.2*np.sin(c))
for c in T.get('click',[]):  # soft click when a label pops
    q=np.arange(int(.05*sr))/sr;put(np.sin(2*np.pi*1900*q)*np.exp(-q*120),c,.05)
for c in T.get('tink',[]):   # steel pin touching metal
    q=np.arange(int(.6*sr))/sr;put((np.sin(2*np.pi*2600*q)+.5*np.sin(2*np.pi*4100*q))*np.exp(-q*14),c,.045)
for c in T.get('crumble',[]):# tiny chips breaking off
    for j in range(6):q=np.arange(int(.06*sr))/sr;put(bp(r.normal(size=len(q)),1500,6000)*np.exp(-q*90),c+j*.045*r.random(),.05,(r.random()-.5)*.6)
for c in T.get('splash',[]): # soft trickle into the stream
    q=np.arange(int(.9*sr))/sr;put(bp(r.normal(size=len(q)),600,3000)*np.sin(np.pi*q/.9)**2*(1+.5*np.sin(2*np.pi*13*q)),c,.035)
for c in T.get('bubble',[]): # soft bubbles rising (a few gentle plips over ~1.2 s)
    for j in range(7):
        d=.05;q=np.arange(int(d*sr))/sr;f0=320+r.random()*260;put(np.sin(2*np.pi*(f0*q+f0*2.5*q*q/d))*np.sin(np.pi*q/d)**2,c+j*.17+.05*r.random(),.03,(r.random()-.5)*.5)
for c in T.get('pop',[]):    # tiny pop when a gold atom lifts away
    d=.07;q=np.arange(int(d*sr))/sr;put(np.sin(2*np.pi*(900*q+4000*q*q))*np.exp(-q*45),c,.035,(r.random()-.5)*.4)
q=np.arange(int(2*sr))/sr  # soft chime under the logo
put((np.sin(2*np.pi*880*q)+.6*np.sin(2*np.pi*1320*q)+.3*np.sin(2*np.pi*1760*q))*np.exp(-q*2.2)*np.minimum(q/.01,1),VO+.1,.03)
o=V+M+X;pk=np.abs(o).max();o*=.89/pk  # add the layers and scale the peak (no saturation)
x=wave.open('mix.wav','wb');x.setnchannels(2);x.setsampwidth(2);x.setframerate(sr);x.writeframes((o*32767).astype('<i2').tobytes())
vs=rms(V[act]);ms=rms(M[sp>.9]) if (sp>.9).any() else 1e-9
print('peak before scale',round(pk,3),'music under voice while speaking dB',round(20*np.log10(ms/vs),1))
