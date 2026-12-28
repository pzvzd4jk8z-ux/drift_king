"""Numerical A/B of the exact V196 and V197 engine loops and rear projection.
Uses the actual runtime parameter function and biquad/short reflection graph.
Steady-state compressor approximation, not an actual phone listening test."""
import numpy as np, json,base64,subprocess
from pathlib import Path
from scipy import signal
from scipy.fft import rfft
root=Path(__file__).resolve().parents[1]
src=(root/'tests/audio-v188.py').read_text();exec(src[src.index('SR=16000'):src.index('def render')])
o=json.loads(subprocess.check_output(['node','-e',"""
const fs=require('fs'),vm=require('vm'),x=vm.createContext({atob});vm.runInContext(fs.readFileSync('dist/engine187-bank.js','utf8'),x);vm.runInContext(fs.readFileSync('dist/engine197-rotor.js','utf8'),x);const a=vm.runInContext(fs.readFileSync('dist/engine187-audition.js','utf8')+'\\n({decodeBank187,prepared191,prepared197,MOTOR_SOUND186,BAY189,motorParams186,mixPosition196})',x);
const c={createBuffer(ch,n,sr){const d=new Float32Array(n);return{getChannelData(){return d}}}}, enc=(a)=>Buffer.from(a.buffer).toString('base64'),o={};
for(const k of Object.keys(a.MOTOR_SOUND186)){const bank=a.decodeBank187(k,c);bank.real187=true;const pair=a.prepared191(k,c,bank),next=a.prepared197(k,c,bank);o[k]=bank.map((b,i)=>({r:b.nominal,tail:enc(pair.exhaust[i].buffer.getChannelData(0)),next:enc(next.exhaust[i].buffer.getChannelData(0)),engine:enc(pair.engine[i].buffer.getChannelData(0)),tone:a.BAY189[k][1]*.59,builds:[0,1,3].map(ex=>[.05,.5,1].map(thr=>[0,1,2].map(mode=>{const p=a.motorParams186(k,{exh:ex},b.nominal,thr,.7,20,false,false,mode===2,false,false);return {p,old:a.mixPosition196(k,p,b.nominal,thr,ex,mode,'',{compare196:true}),fresh:a.mixPosition196(k,p,b.nominal,thr,ex,mode)}})))}));}
console.log(JSON.stringify(o));
""" ],cwd=root))
def rms(x):return np.sqrt(np.mean(x*x))
def lp(x,f,q=.707):return apply(x,'lowpass',min(SR*.46,f),q)
def hs(x,f,g):
 if not g:return x
 A=10**(g/40);w=2*np.pi*min(SR*.46,f)/SR;c=np.cos(w);z=np.sin(w)*np.sqrt(2*A)
 b=[A*((A+1)+(A-1)*c+z),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-z)]
 d=[(A+1)-(A-1)*c+z,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-z]
 return signal.lfilter(b,d,x)
def render(x,e,p,mixplan,r,tone,mode):
 m=mixplan['mix'];a=mixplan['space'];eq=mixplan['eq']
 y=apply(x,'peaking',p['res'],.85,p['resGain']);y=apply(y,'peaking',p['bite'],1.2,eq['bite'])
 y=lp(y,m['cutoff']*a['cutoff'],.55);y=apply(y,'lowshelf',m['bassHz'],.7,m['bass'])
 y=apply(y,'peaking',m['bodyHz'],.82,m['body']+a['body']);y=hs(y,eq['airHz'],eq['air']);y=apply(y,'highpass',34,.65)
 y=lp(y,a['tailHz'])*p['level']*m['level']*a['tail']
 d=apply(y,'bandpass',np.clip(p['res']*1.02,116,260),.70);d=.49*np.tanh(2.7*np.clip(d,-1,1)+.17*np.clip(d,-1,1)**2)
 d=lp(apply(d,'highpass',108,.58),770,.62)*m['depth']*a['depth']
 w=lp(apply(y,'highpass',eq['roomHP'],.6),eq['roomLP'],.65)*m['room']
 press=apply(y,'bandpass',np.clip(p['res']*1.95+r*.023,285,620),.66);press=.47*np.tanh(3.2*np.clip(press,-1,1)+.38*np.clip(press,-1,1)**2)
 press=lp(apply(press,'highpass',155,.65),680 if mode==2 else min(1450,900+r*.066),.63)*a['pressure']
 bay=lp(apply(apply(e,'highpass',82,.65),'peaking',tone,.85,1.9),a['bayHz'],.68)*a['bay']*p['level']
 tail=y+d+press
 stereo=np.array([tail+.97*np.roll(w,int(.013*SR))+.24*.79*np.roll(w,int(.024*SR)),tail+.24*np.roll(w,int(.013*SR))+.97*.79*np.roll(w,int(.024*SR))])
 pre=(stereo+bay)*.5
 power=20*np.log10(max(1e-8,rms(pre[:,SR:])))
 reduction=max(0,power-m['threshold'])*(1-1/m['ratio'])
 result=np.array([lp(z,a['listenerHz'])*a['listener']*10**(-reduction/20) for z in pre])
 return result[:,SR:],rms(bay[SR:])/max(1e-8,rms(tail[SR:]))
def band(y,a,b):
 y=y.mean(0);P=abs(rfft(y*np.hanning(len(y))))**2;f=np.fft.rfftfreq(len(y),1/SR)
 return P[(f>=a)&(f<b)].sum()+1e-12
def db(a,b):return float(10*np.log10(a/b))

allhi=[];allbass=[];peaks=[];oldpeaks=[]
for k,bank in o.items():
 hi=[];lo=[];vol=[]
 for b in bank:
  t,e,u=[np.frombuffer(base64.b64decode(b[q]),np.float32) for q in ['tail','engine','next']]
  n=48000
  t,e,u=[np.resize(x,n) for x in (t,e,u)]
  start=len(hi)
  for build in b['builds']:
   for row in build:
    c=row[0]
    old,_=render(t,e,c['p'],c['old'],b['r'],b['tone'],0)
    fresh,_=render(u,e,c['p'],c['fresh'],b['r'],b['tone'],0)
    hi.append(db(band(fresh,700,4000),band(old,700,4000)))
    lo.append(db(band(fresh,65,420),band(old,65,420)))
    vol.append(20*np.log10(rms(fresh)/rms(old)))
    peaks.append(abs(fresh).max());oldpeaks.append(abs(old).max())
  if k=='b13':print('  rotor',b['r'],round(np.median(hi[start:]),2),round(np.median(lo[start:]),2),'worst',round(min(hi[start:]),2),round(min(lo[start:]),2))
 print(k,'700–4000Hz median',round(np.median(hi),2),'65–420Hz median',round(np.median(lo),2),'level',round(np.median(vol),2),'worst high',round(min(hi),2),'worst low',round(min(lo),2))
 if k!='b13':allhi+=hi;allbass+=lo
print('Nonrotary median',np.median(allhi),np.median(allbass),'peaks',max(peaks),max(oldpeaks))
assert np.median(allhi)>2.5
assert np.median(allbass)>-.8
