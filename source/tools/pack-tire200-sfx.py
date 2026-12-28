"""Small licensed non-music workshop and damage effects for V200."""
from pathlib import Path
import numpy as np,sys,json,base64,struct
from scipy import signal
P=Path(sys.argv[1]);sr=24000
def cut(k,a,b):
 x=np.fromfile(P/(k+'.f32'),np.float32)[round(a*sr):round(b*sr)].astype(float)
 return signal.sosfiltfilt(signal.butter(2,[35,10500],fs=sr,btype='bandpass',output='sos'),x)
def fade(x,start=.012,end=.10):
 x=x.copy();a=min(len(x)//3,round(start*sr));b=min(len(x)//3,round(end*sr))
 if a:x[:a]*=.5-.5*np.cos(np.linspace(0,np.pi,a))
 if b:x[-b:]*=.5+.5*np.cos(np.linspace(0,np.pi,b))
 return x
def normalize(x,p):return x*p/max(.001,np.max(abs(x)))
pop=normalize(fade(cut('tirepop200',3.92,4.52),.004,.095),.96)
air=normalize(fade(cut('puncture200',.12,2.1),.012,.38),.53)
tire=np.zeros(len(air)+int(.11*sr));tire[:len(pop)]+=pop;tire[int(.11*sr):]+=air;tire=normalize(tire,.93)
fire=cut('fire200',4.0,9.0)
# Overlap the last .32 s with an identical-length lead-in for a stable
# continuous seam. No footsteps, road or engine layers added.
cross=round(.32*sr);w=.5-.5*np.cos(np.linspace(0,np.pi,cross))
fire[-cross:]=fire[-cross:]*(1-w)+fire[:cross]*w;fire=normalize(fire[cross:],.72)
clips={
 'tirepop200':tire,
 'fire200':fire,
 'ignition200':normalize(fade(cut('ignition200',0,2.15),.012,.33),.88),
 'explosion200':normalize(fade(cut('explosion200',0,.737),.002,.08),.96),
 'wrench200':normalize(fade(cut('wrench200',0,1.42),.006,.14),.80),
 'lift200':normalize(fade(cut('lift200',.65,2.35),.06,.22),.64)
}
steps=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
adj=[-1,-1,-1,-1,2,4,6,8]
records={};metrics={}
for k,x in clips.items():
 p=np.round(x*32767).astype(np.int32);pred=int(p[0]);idx=int(np.clip(np.searchsorted(steps,max(7,np.percentile(np.abs(np.diff(p[:180])),75)/2)),0,88));data=bytearray(struct.pack('<hB',pred,idx));rec=[pred];nib=[]
 for z in p[1:]:
  d=int(z)-pred;step=steps[idx];code=8 if d<0 else 0;d=abs(d);q=step>>3
  for bit,div in [(4,1),(2,2),(1,4)]:
   v=step//div
   if d>=v:code|=bit;d-=v;q+=v
  pred=max(-32768,min(32767,pred-q if code&8 else pred+q));idx=max(0,min(88,idx+adj[code&7]));rec.append(pred);nib.append(code)
 if len(nib)%2:nib.append(0)
 data.extend(bytes(nib[i]|nib[i+1]<<4 for i in range(0,len(nib),2)));d=np.array(rec,dtype=float);snr=10*np.log10(np.sum(p.astype(float)**2)/max(1,np.sum((p-d)**2)));codec='ima'
 if snr<16:
  data=p.astype('<i2').tobytes();codec='pcm';snr=99
 records[k]=[len(p),codec,base64.b64encode(data).decode()]
 metrics[k]={'samples':len(p),'snr':round(float(snr),2),'codec':codec,'peak':float(np.max(abs(x))),'duration':len(x)/sr}
 print(k,metrics[k])
Path('dist/tire200-sfx.js').write_text('/* Recorded/licensed SFX. See tire200-credits.html. */\nObject.assign(AUDIO_BANK198,'+json.dumps(records,separators=(',',':'))+');\n')
Path('tools/tire200-sfx-metrics.json').write_text(json.dumps(metrics,indent=2))
