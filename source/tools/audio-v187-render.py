import os,json,subprocess,base64,hashlib
from pathlib import Path
import numpy as np
from scipy import signal,ndimage
from scipy.fft import rfft,irfft
import sys;D=Path(sys.argv[1]);A=json.loads((D/'analysis.json').read_text())
SR=16000;anchor=[1000,2500,4500,6500]
# firing pulses per two revolutions, bank imbalance, exhaust body, roughness,
# sub-order level, low formant, high formant, source measurement groups.
C={
 'sr20':(4,[1,.92,.99,.87],1.04,.23,.22,170,690,['sr20demo']),
 'jz1':(6,[1,.94,.87,1,.92,.89],1.27,.20,.25,130,560,['jz1demo','jz1']),
 'jz2':(6,[1,.81,.94,.87,1,.88],1.42,.19,.30,115,530,['jz2dyno','jz2tuned','jz2']),
 'jz3':(6,[1,.79,.96,.85,1,.85],1.53,.22,.33,108,500,['jz2tuned','jz2dyno']),
 'rb26':(6,[1,.95,.77,1,.88,.95],1.11,.22,.22,155,790,['rb26r34','rb26hks']),
 'b13':(4,[1,.97,.99,.96],.78,.31,.17,200,1250,['b13']),
 'flat930':(6,[1,.73,1,.84,.97,.82],1.32,.24,.31,125,640,['flat6tuned','flat6']),
 'vq35':(6,[1,.80,.95,.76,1,.86],1.19,.25,.26,155,900,['vq35']),
 'a4ge16':(4,[1,.89,.97,.88],.86,.24,.17,170,1020,['a4ge']),
 'a4ge':(4,[1,.96,.92,.96],.80,.25,.15,185,1180,['a4ge']),
 'f20c':(4,[1,.97,.99,.95],.73,.27,.12,195,1370,['f20c','f20cexh']),
 'ls3':(8,[1,.55,.88,.58,.96,.70,.85,.66],1.68,.22,.55,105,465,['ls7stock','ls7'])
}
# Only author-published/CC0 sources supply actual audio waveforms.
rawsources={'f20c':'f20c','jz2':'jz2dyno','a4ge16':'a4ge','a4ge':'a4ge'}
cache={}
def loadsource(key):
 if key not in cache:
  p=next(x for x in D.glob(key+'.*') if x.suffix in ('.mp3','.opus','.ogg'))
  y=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-ac','1','-ar','24000','-f','f32le','-']),np.float32)
  cache[key]=signal.sosfiltfilt(signal.butter(2,[32,6000],fs=24000,btype='bandpass',output='sos'),y)
 return cache[key]
def recording_cycle(key,k,count,main_phase):
 a=A[key][k];y=loadsource(key);rate=24000;f=a['fundamental'];n=int(rate*.24);i=int(rate*a['time']);i=np.clip(i,n//2,len(y)-n//2-1);x=y[i-n//2:i+n//2]
 # At an idle with a dominant harmonic, recover the actual firing period.
 if a['actual']>a['rpm']*1.65:f/=2
 try:
  fband=signal.sosfiltfilt(signal.butter(2,[max(15,f*.66),min(f*1.34,rate*.45)],fs=rate,btype='bandpass',output='sos'),x)
  ph=np.unwrap(np.angle(signal.hilbert(fband)));t=np.arange(len(x))
  # slope (actual combustion pulse frequency), robust local phase-lock
  fhat=np.polyfit(t[n//8:-n//8]/rate,ph[n//8:-n//8],1)[0]/(2*np.pi)
  if not .65*f<fhat<1.4*f:return None
  cycle=rate*count/fhat
  if cycle>n*.65:return None
  # Phase aligned averaged cycles, keeping actual exhaust waveform.
  center=n//2
  begin=center-cycle*.5;waves=[]
  for j in range(-4,5):
   u=begin+j*cycle+np.arange(1024)*cycle/1024
   if u[0]>=100 and u[-1]<len(x)-100:waves.append(np.interp(u,t,x))
  if not waves:return None
  ref=waves[len(waves)//2]
  # correlate each 720-degree grain with central grain before averaging.
  aligned=[]
  for q in waves:
   corr=np.fft.irfft(np.fft.rfft(q)*np.conj(np.fft.rfft(ref)),n=1024)
   aligned.append(np.roll(q,-int(corr.argmax())))
  z=np.median(aligned,axis=0);z-=z.mean()
  F=rfft(z);m=abs(F[count]);total=np.linalg.norm(F)
  if m<.08*total or np.std(z)<1e-4:return None
  shift=(main_phase-np.angle(F[count]))/(2*np.pi*count)
  F*=np.exp(2j*np.pi*np.arange(len(F))*shift)
  z=irfft(F,1024);z/=np.std(z)+1e-8
  return z
 except Exception:return None

def synth(key,k,data):
 count,pattern,body,rough,sub,lo,hi,refs=data;rpm=anchor[k];firing=rpm*count/120
 rng=np.random.default_rng(int(hashlib.sha256((key+str(k)).encode()).hexdigest()[:8],16))
 # Multiple genuine recordings yield averaged exhaust order magnitude and
 # broadband spectral data. Those not cleared for reuse contribute numeric
 # parameters only, not phase or original sound.
 order=np.sqrt(np.mean([np.array(A[r][k]['orders'])**2 for r in refs],axis=0))
 band=np.mean([A[r][k]['bands'] for r in refs],axis=0)
 # Avoid an artificially pure tone when one source microphone accentuates
 # the dominant firing order. Preserve the measured shape with a real pulse
 # pressure floor and model-specific resonances.
 h=np.arange(1,13);floor=np.array([1,.56,.42,.29,.21,.17,.13,.10,.08,.065,.052,.04])
 floor*=((1+(h*firing/hi)**2)**-.27)*(1+.20*np.exp(-((h*firing-hi)/max(250,hi*.66))**2))
 amp=np.sqrt(.56*(order/(order.max()+1e-8))**2+.44*floor**2)
 amp[0]=max(.82,amp[0])
 if key=='b13':amp[2:]*=1.18
 if key=='vq35':amp[1:4]*=1.12
 if key=='f20c' and k>=2:amp[2:]*=1.25
 if key=='ls3':amp[1:]*=.90
 if key=='jz3':amp[1:]*=.91
 # Whole 720-degree bank. Firing-spacing and resonant pressure response
 # are independent of any copyrighted/commercial waveform.
 t=np.arange(1024)/1024
 o=np.arange(1,min(175,int(7600/(rpm/120)))+1)
 angle=2*np.pi*o[:,None]*np.arange(count)[None,:]/count
 if key=='ls3':angle+=np.pi*o[:,None]*np.array([0,.017,-.008,.014,0,.017,-.008,.014])[None,:]
 F=(np.exp(-1j*angle)*np.array(pattern)[None,:]).sum(1)
 hz=o*rpm/120
 response=(1/(1+1j*2*np.pi*hz*.0045*body)-1/(1+1j*2*np.pi*hz*.00038))
 # Align the fundamental so all anchor loops crossfade with common phase.
 raw=F*response
 phase=np.angle(raw)-o*np.angle(raw[count-1])/count
 coeff=np.zeros(len(o),complex)
 for i,n in enumerate(o):
  if n%count==0 and n//count<=len(amp):
   coeff[i]=amp[n//count-1]*np.exp(1j*phase[i])
  elif n<count:
   # bank pulsing and uneven cycle pressure: audible low-mid rumble.
   level=sub*(abs(F[i])/max(1e-7,abs(F[count-1]))+.31)*(1 if n==count//2 else .55)
   coeff[i]=level*np.exp(1j*phase[i])
  else:
   level=.18*sub*abs(F[i])/max(1e-7,abs(F[count-1]))*(count/n)**.4
   coeff[i]=level*np.exp(1j*phase[i])
 # Add low firing half-order for envelope character; no separate fake pitch.
 if count%2==0:
  idx=count//2-1
  coeff[idx]+=sub*(1.12 if key=='ls3' else .74)*np.exp(1j*.48)
 base=np.real(np.exp(2j*np.pi*t[:,None]*o[None,:])@coeff)
 base/=np.std(base)+1e-8
 real=rawsources.get(key);used=False
 if real:
  z=recording_cycle(real,k,count,0)
  if z is not None:
   a=A[real][k];proximity=min(a['actual']/rpm,rpm/max(1,a['actual']))
   blend=.68 if proximity>.72 else .42
   if key in ['a4ge16','a4ge'] and k>1:blend*=.69
   if key=='jz2' and k==0:blend*=.7
   base=base*(1-blend)+z*blend;base/=np.std(base)+1e-8;used=True
 # Loops are phase-synchronous to real engine RPM and have slightly
 # different pressure / turbulent exhaust on every cycle, not a pure tone.
 cycles=max(6,round(.54*rpm/120))
 N=round(SR*cycles*120/rpm);phase=np.arange(N)/N*cycles
 cyc=np.arange(cycles);slow=ndimage.gaussian_filter1d(rng.standard_normal(cycles),1.2,mode='wrap')
 slow/=np.std(slow)+1e-8
 mod=np.interp(phase,np.r_[cyc,cycles],np.r_[slow,slow[0]])
 jit=np.sin(2*np.pi*phase/cycles)*.004+np.sin(2*np.pi*phase/cycles*2+.4)*.003
 wave=np.interp(((phase+jit*rough)%1)*1024,np.arange(1025),np.r_[base,base[0]])
 wave*=1+mod*(.052+.035*rough)
 # Turbulence from exhaust gas and engine casing: broad, low-frequency
 # noise sculpted by recorded band energies and a throttle pulse envelope.
 noise=rng.standard_normal(N);nf=np.fft.rfftfreq(N,1/SR);X=rfft(noise)
 centers=np.array([45,125,260,510,1010,2050,4300])
 env=np.interp(np.log(np.maximum(nf,30)),np.log(centers),np.sqrt(np.maximum(.018,band)),left=.13,right=.012)
 env*=nf/(nf+80)*(1+(nf/(hi*1.6+firing*.6))**4)**-.5/(1+(nf/4300)**3)
 X*=env;nu=irfft(X,N);nu/=np.std(nu)+1e-8
 # In-phase low roar, not tire hiss or turbo sine.
 gate=.72+.28*np.maximum(0,np.cos(2*np.pi*phase*count+.6))
 wave+=nu*rough*1.24*gate
 # Give the rumble a physical fixed-frequency cabin/exhaust formant.
 F2=rfft(wave)
 emph=1+.38*np.exp(-((nf-lo)/max(65,lo*.65))**2)+.18*np.exp(-((nf-hi)/max(220,hi*.5))**2)
 emph*=nf/(nf+25)*(1+(nf/6500)**8)**-.5
 wave=irfft(F2*emph,N);wave-=wave.mean();wave/=np.std(wave)+1e-8
 # Smooth saturation, enough headroom for phone-speaker bass equalisation.
 wave=np.tanh(wave*.40)*.78
 comp=np.sign(wave)*np.log1p(255*np.abs(wave))/np.log(256)
 b=np.uint8(np.clip(np.round(comp*127)+128,1,255))
 p=np.abs(rfft(wave*np.hanning(N)))**2
 ratio=float(p[(nf>=50)&(nf<=350)].sum()/max(1e-8,p[(nf>700)&(nf<=6000)].sum()))
 return base64.b64encode(b.tobytes()).decode(),{'r':rpm,'cycles':cycles,'n':N,'bassRatio':round(ratio,2),'realWave':used,'rms':round(float(np.std(wave)),3),'peak':round(float(np.max(np.abs(wave))),3)}
bank={};meta={}
for key,data in C.items():
 bank[key]=[];meta[key]=[]
 for k,r in enumerate(anchor):
  b,m=synth(key,k,data);bank[key].append([r,m['cycles'],b]);meta[key].append(m)
 print(key,[(x['r'],x['bassRatio'],x['realWave']) for x in meta[key]])
dist=Path(sys.argv[2])
(dist/'engine187-bank.js').write_text('/* Drift King V187 Original exhaust loop bank. Reference/sampling credits: engine187-credits.html. */\nconst ENGINE_BANK187='+json.dumps(bank,separators=(',',':'))+';\n')
(D/'bankmeta.json').write_text(json.dumps(meta,indent=2));print('bank bytes',(dist/'engine187-bank.js').stat().st_size)
