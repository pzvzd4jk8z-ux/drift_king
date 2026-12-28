"""Numerical, mono-compatible A/B of the exact 48 existing exhaust waves.
Simulates Web Audio equalizer and reflection topology, before final compressor.
It is not a subjective listening test or an iPhone frequency-response measurement.
"""
import json,base64,subprocess
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.fft import rfft,irfft
root=Path(__file__).resolve().parents[1]
bank=json.loads((root/'dist/engine187-bank.js').read_text().split('const ENGINE_BANK187=')[1].strip().rstrip(';'))
params=json.loads(subprocess.check_output(['node','-e',"""
const fs=require('fs'),vm=require('vm');
const s=fs.readFileSync('dist/engine187-audition.js','utf8');
console.log(JSON.stringify(vm.runInNewContext(s+'\\nObject.fromEntries(Object.keys(MOTOR_SOUND186).map(k=>[k,[1000,2500,4500,6500].map(r=>{const p=motorParams186(k,{exh:0},r,.85,.7,20,false,false,false,false,false);return [p,exhaustMix188(k,p,.85,0,false,true),exhaustMix188(k,p,.85,0,false,false)]})]))')));
"""],cwd=root))
SR=16000
def filt(kind,f,q,g=0):
 w=2*np.pi*f/SR;c=np.cos(w);sn=np.sin(w);a=sn/(2*q);A=10**(g/40)
 if kind=='lowpass':b=[(1-c)/2,1-c,(1-c)/2];d=[1+a,-2*c,1-a]
 elif kind=='highpass':b=[(1+c)/2,-(1+c),(1+c)/2];d=[1+a,-2*c,1-a]
 elif kind=='bandpass':b=[a,0,-a];d=[1+a,-2*c,1-a]
 elif kind=='peaking':b=[1+a*A,-2*c,1-a*A];d=[1+a/A,-2*c,1-a/A]
 else:
  z=sn*np.sqrt(2*A)
  b=[A*((A+1)-(A-1)*c+z),2*A*((A-1)-(A+1)*c),A*((A+1)-(A-1)*c-z)]
  d=[(A+1)+(A-1)*c+z,-2*((A-1)+(A+1)*c),(A+1)+(A-1)*c-z]
 return b,d
def apply(x,kind,f,q=.7,g=0):
 b,a=filt(kind,f,q,g);return signal.lfilter(b,a,x)
def render(x,p,m):
 y=apply(x,'peaking',p['res'],.85,p['resGain'])
 y=apply(y,'peaking',p['bite'],1.2,.65)
 y=apply(y,'lowpass',m['cutoff'],.55)
 y=apply(y,'lowshelf',m['bassHz'],.7,m['bass'])
 y=apply(y,'peaking',m['bodyHz'],.82,m['body'])
 y=apply(y,'highpass',34,.65)*p['level']*m['level']
 d=apply(y,'bandpass',np.clip(p['res']*1.02,116,260),.70)
 d=.49*np.tanh(2.7*np.clip(d,-1,1)+.17*np.clip(d,-1,1)**2)
 d=apply(apply(d,'highpass',108,.58),'lowpass',770,.62)*m['depth']
 w=apply(apply(y,'highpass',235,.6),'lowpass',1650,.65)*m['room']
 # Render approximate stereo panner coefficients, including mono fold-down.
 stereo=np.array([y+d+.97*np.roll(w,int(.013*SR))+.24*.79*np.roll(w,int(.024*SR)),y+d+.24*np.roll(w,int(.013*SR))+.97*.79*np.roll(w,int(.024*SR))])
 return stereo*.5
def spectrum(y):
 y=y.mean(0)[SR:]
 P=abs(rfft(y*np.hanning(len(y))))**2;f=np.fft.rfftfreq(len(y),1/SR)
 def band(a,b):return float(P[(f>=a)&(f<b)].sum())
 return [band(55,500),band(180,500),band(700,3000)]
ratios=[];portable=[];rawpeaks=[];width=[]
for k,rows in bank.items():
 changes=[]
 for i,(_,cycles,b64) in enumerate(rows):
  u=(np.frombuffer(base64.b64decode(b64),dtype=np.uint8).astype(float)-128)/127
  wave=np.sign(u)*np.expm1(np.log(256)*abs(u))/255
  x=np.tile(wave,6)
  p,old,new=params[k][i];a=render(x,p,old);b=render(x,p,new);fa,fb=spectrum(a),spectrum(b)
  ratio=10*np.log10((fb[0]/fb[2])/(fa[0]/fa[2]));phone=10*np.log10((fb[1]/fb[2])/(fa[1]/fa[2]))
  ratios.append(ratio);portable.append(phone);rawpeaks.append(abs(b).max());width.append(np.std(b[0]-b[1])/np.std(b.mean(0)));changes.append(round(phone,1))
 print(k,changes,'dB presence contrast 180–500 Hz relative to 700–3000 Hz')
assert min(ratios)>2.0 and min(portable)>1.0,(min(ratios),min(portable))
assert max(rawpeaks)<1.9, max(rawpeaks) # final dynamics compressor follows
assert min(width)>0.001 and max(width)<.30, (min(width),max(width))
print('All 48 anchors: bass contrast median %.1f dB; low-mid contrast median %.1f dB; stereo difference %.3f–%.3f' %(np.median(ratios),np.median(portable),min(width),max(width)))
print('Pre-compressor raw peak',max(rawpeaks))
