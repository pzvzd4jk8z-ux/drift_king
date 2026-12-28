"""Signal-path RMS check separately for engine and exhaust, before compressor.
Reuses the V188 biquad model; all 48 original anchor samples, all three camera modes.
"""
from pathlib import Path
import numpy as np,subprocess,json,base64
from scipy import signal
root=Path(__file__).resolve().parents[1]
# Filter helpers without running V188's complete regression again.
src=(root/'tests/audio-v188.py').read_text();src=src[src.index('SR=16000'):src.index('ratios=[]')]
exec(src)
out=json.loads(subprocess.check_output(['node','-e',"""
const fs=require('fs'),vm=require('vm'),x=vm.createContext({atob});vm.runInContext(fs.readFileSync('dist/engine187-bank.js','utf8'),x);const src=fs.readFileSync('dist/engine187-audition.js','utf8');const a=vm.runInContext(src+'\\n({decodeBank187,prepared189,cameraMix189,motorParams186,exhaustMix188,BAY189,MOTOR_SOUND186})',x);
const c={createBuffer(ch,n,sr){const d=new Float32Array(n);return{getChannelData(){return d}}}}, enc=(a)=>Buffer.from(a.buffer).toString('base64');
const o={};for(const k of Object.keys(a.MOTOR_SOUND186)){const bank=a.decodeBank187(k,c);bank.real187=true;const pair=a.prepared189(k,c,bank);
o[k]=bank.map((b,i)=>({r:b.nominal,tail:enc(pair.exhaust[i].buffer.getChannelData(0)),engine:enc(pair.engine[i].buffer.getChannelData(0)),tone:a.BAY189[k][1]*.59,modes:[0,1,2].map(mode=>{const p=a.motorParams186(k,{exh:3},b.nominal,.85,.7,20,false,false,mode===2,false,false);const mix=a.exhaustMix188(k,p,.85,3,mode===2,false),space=a.cameraMix189(k,b.nominal,.85,mode,3);return {p,mix,space}})}));}
console.log(JSON.stringify(o));
"""],cwd=root))
def rms(x):return np.sqrt(np.mean(x*x))
ratios=[[],[],[]]
for k,bank in out.items():
 for b in bank:
  t=np.tile(np.frombuffer(base64.b64decode(b['tail']),np.float32),5);e=np.tile(np.frombuffer(base64.b64decode(b['engine']),np.float32),5)
  for mode,a in enumerate(b['modes']):
   p,m,space=a['p'],a['mix'],a['space'];m['level']*=space['tail'];m['cutoff']*=space['cutoff'];m['body']+=space['body'];m['depth']*=space['depth']
   tail=render(t,p,m).mean(0)[SR:]
   bay=apply(apply(apply(e,'highpass',82,.65),'peaking',b['tone'],.85,1.9),'lowpass',space['bayHz'],.68)*space['bay']*p['level']*.5
   r=rms(bay[SR:])/max(1e-8,rms(tail));ratios[mode].append(r)
 print(k,'rear max engine/tail %.2f; cabin min %.2f'%(max(ratios[0][-4:]),min(ratios[2][-4:])))
print('rear ratio max',max(ratios[0]),'hood ratio median',np.median(ratios[1]),'cabin ratio min',min(ratios[2]))
assert max(ratios[0])<.45
assert min(ratios[2])>1.0, min(ratios[2])
