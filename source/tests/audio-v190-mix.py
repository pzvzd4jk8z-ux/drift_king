"""Measure the two filtered sources and total cabin/rear sound.
Approximate Web Audio biquads and stationary compressor gain; actual phone
speaker response, iOS volume controls and subjective listening are not modeled.
"""
from pathlib import Path
import numpy as np,subprocess,json,base64
from scipy import signal
root=Path(__file__).resolve().parents[1]
src=(root/'tests/audio-v188.py').read_text();src=src[src.index('SR=16000'):src.index('def render')]
exec(src)
out=json.loads(subprocess.check_output(['node','-e',"""
const fs=require('fs'),vm=require('vm'),x=vm.createContext({atob});vm.runInContext(fs.readFileSync('dist/engine187-bank.js','utf8'),x);const src=fs.readFileSync('dist/engine187-audition.js','utf8');const a=vm.runInContext(src+'\\n({decodeBank187,prepared189,perspective190,motorParams186,exhaustMix188,BAY189,MOTOR_SOUND186})',x);
const c={createBuffer(ch,n,sr){const d=new Float32Array(n);return{getChannelData(){return d}}}}, enc=(a)=>Buffer.from(a.buffer).toString('base64');
const o={};for(const k of Object.keys(a.MOTOR_SOUND186)){const bank=a.decodeBank187(k,c);bank.real187=true;const pair=a.prepared189(k,c,bank);
o[k]=bank.map((b,i)=>({r:b.nominal,tail:enc(pair.exhaust[i].buffer.getChannelData(0)),engine:enc(pair.engine[i].buffer.getChannelData(0)),tone:a.BAY189[k][1]*.59,builds:[0,1,3].map(ex=>[.3,1].map(thr=>[0,1,2].map(mode=>{const p=a.motorParams186(k,{exh:ex},b.nominal,thr,.7,20,false,false,mode===2,false,false);const mix=a.exhaustMix188(k,p,thr,ex,mode===2,false),space=a.perspective190(k,b.nominal,thr,mode,ex);return {p,mix,space}})))}));}
console.log(JSON.stringify(o));
"""],cwd=root))
def rms(x):return np.sqrt(np.mean(x*x))
def lp(x,f,q=.707):return apply(x,'lowpass',min(SR*.46,f),q)
def render190(x,e,p,m,space,r,tone,mode):
 y=apply(x,'peaking',p['res'],.85,p['resGain']);y=apply(y,'peaking',p['bite'],1.2,.65)
 y=lp(y,m['cutoff']*space['cutoff'],.55);y=apply(y,'lowshelf',m['bassHz'],.7,m['bass'])
 y=apply(y,'peaking',m['bodyHz'],.82,m['body']+space['body']);y=apply(y,'highpass',34,.65)
 y=lp(y,space['tailHz'])*p['level']*m['level']*space['tail']
 d=apply(y,'bandpass',np.clip(p['res']*1.02,116,260),.70);d=.49*np.tanh(2.7*np.clip(d,-1,1)+.17*np.clip(d,-1,1)**2)
 d=lp(apply(d,'highpass',108,.58),770,.62)*m['depth']*space['depth']
 w=lp(apply(y,'highpass',235,.6),1650,.65)*m['room'];w=.605*np.roll(w,int(.013*SR))+.605*.79*np.roll(w,int(.024*SR))
 press=apply(y,'bandpass',np.clip(p['res']*1.95+r*.023,285,620),.66);press=.47*np.tanh(3.2*np.clip(press,-1,1)+.38*np.clip(press,-1,1)**2)
 press=lp(apply(press,'highpass',155,.65),680 if mode==2 else min(1450,900+r*.066),.63)*space['pressure']
 tail=(y+d+w+press)*.5
 bay=lp(apply(apply(e,'highpass',82,.65),'peaking',tone,.85,1.9),space['bayHz'],.68)*space['bay']*p['level']*.5
 tail=lp(tail,space['listenerHz'])*space['listener'];bay=lp(bay,space['listenerHz'])*space['listener']
 raw=(tail+bay)[SR:];before=20*np.log10(max(1e-8,rms(raw)/space['listener']));reduction=max(0,before+13)*(1-1/3.5)
 return rms(tail[SR:]),rms(bay[SR:]),rms(raw)*10**(-reduction/20)
ratios=[[],[],[]];vol=[];hoodvol=[]
for k,bank in out.items():
 start=len(vol)
 for b in bank:
  t=np.tile(np.frombuffer(base64.b64decode(b['tail']),np.float32),4);e=np.tile(np.frombuffer(base64.b64decode(b['engine']),np.float32),4)
  for build in b['builds']:
   for row in build:
    res=[]
    for mode,a in enumerate(row):
     tail,bay,v=render190(t,e,a['p'],a['mix'],a['space'],b['r'],b['tone'],mode)
     ratios[mode].append(bay/max(1e-8,tail));res.append(v)
    vol.append(res[2]/res[0]);hoodvol.append(res[1]/res[0])
 print(k,'cabin/rear loudness min/max',round(min(vol[start:]),2),round(max(vol[start:]),2),'cabin bay/tail',round(min(ratios[2][start:]),2),round(max(ratios[2][start:]),2))
print('rear bay/tail max',max(ratios[0]),'hood bay/tail min',min(ratios[1]),'cabin bay/tail range',min(ratios[2]),max(ratios[2]),'cabin/rear level range',min(vol),max(vol))
assert max(ratios[0])<.045 # nearly no engine bay behind
assert min(ratios[1])>2.2 # engine clearly dominant at hood
assert min(ratios[2])>.42 and max(ratios[2])<3.0 # both audible in cabin
print("hood/rear total level max",max(hoodvol));assert max(hoodvol)<1.02
assert max(vol)<.85 # cabin genuinely quieter even after compression
