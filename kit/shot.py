import sys,base64,time,subprocess
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':1080,'height':1920});g.on('console',lambda m:print(m.text[:600]));g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://localhost:8123/index.html');g.wait_for_function('window.READY',timeout=90000)
    if mode in('still','clean'):
        if mode=='clean':g.evaluate('window.NOCAP=1')
        for t in sys.argv[2:]:
            a=time.time();d=g.evaluate(f'frame({t})');open(f"{'c' if mode=='clean' else 's'}_{float(t):05.2f}.jpg",'wb').write(base64.b64decode(d[23:]));print(t,round(time.time()-a,2),flush=True)
    else:  # chunk i of n
        i,n=int(sys.argv[2]),int(sys.argv[3]);N=round(g.evaluate('TOTAL')*30);f0,f1=N*i//n,N*(i+1)//n
        import os
        if os.environ.get('F0'):f0,f1=int(os.environ['F0']),int(os.environ['F1'])
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','14','-preset','veryfast','-r','30',f'chunk{i}.mp4'],stdin=subprocess.PIPE)
        a=time.time()
        for f in range(f0,f1):
            ff.stdin.write(base64.b64decode(g.evaluate(f'frame({f/30})')[23:]))
            if f%100==0:print(i,f,round(time.time()-a),flush=True)
        ff.stdin.close();ff.wait();print('done',i,f1-f0)
    b.close()
