import numpy as np, subprocess, json
SR=48000;TOT=json.load(open('tot.json'))['TOT']
raw=subprocess.run(['ffmpeg','-v','error','-i','music_s.wav','-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
m=np.frombuffer(raw,np.float32).reshape(-1,2).astype(float)
fx=np.load('fx.npy');L=int(TOT*SR)
m=m[:L] if len(m)>=L else np.pad(m,((0,L-len(m)),(0,0)))
fx=fx[:L]
t=np.arange(L)/SR
g=np.ones(L);g*=np.clip(t/.02,0,1);fo=(t>TOT-1.6);g[fo]*=np.cos((t[fo]-(TOT-1.6))/1.6*np.pi/2)**1.5
m=m/np.abs(m).max()*.62
out=m*g[:,None]+fx*.9
out/=np.abs(out).max()/ (10**(-1.5/20))
out.astype(np.float32).tofile('mix.f32')
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','mix.f32','mix.wav'],check=True);print('ok')
