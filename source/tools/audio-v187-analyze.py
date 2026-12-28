import os,json,subprocess, numpy as np
from pathlib import Path
from scipy import signal,ndimage
from scipy.fft import rfft
import sys;ROOT=Path(sys.argv[1]);sr=24000;N=8192;hop=2048
# Source family, cylinders per 720, (usable actual audio license for inclusion or not)
sources={
 'sr20demo':4,'jz1demo':6,'jz1':6,'jz2':6,'jz2dyno':6,'jz2tuned':6,
 'rb26hks':6,'rb26r34':6,'b13':4,'f20c':4,'f20cexh':4,'a4ge':4,
 'flat6':6,'flat6tuned':6,'ls7':8,'ls7stock':8,'vq35':6
}
result={}
for key,count in sources.items():
 fs=[x for x in ROOT.glob(key+'.*') if x.suffix in ['.mp3','.opus','.ogg']]
 if not fs:continue
 f=fs[0]
 y=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar',str(sr),'-f','f32le','-']),np.float32)
 # Exclude non-engine silence, preserve low frequencies down to 25 Hz.
 y=signal.sosfilt(signal.butter(2,23,'highpass',fs=sr,output='sos'),y).astype(np.float32)
 frames=np.lib.stride_tricks.sliding_window_view(y,N)[::hop]
 w=np.hanning(N).astype(np.float32);freq=np.fft.rfftfreq(N,1/sr)
 candidates=np.arange(max(20,count*625/120),count*9500/120,1.0)
 harm=np.arange(1,13);idx=np.round(candidates[:,None]*harm[None,:]/(sr/N)).astype(int)
 scores=[];pows=[];pitches=[];rms=[];bps=[];tops=[];pwidth=[]
 for off in range(0,len(frames),256):
  fr=frames[off:off+256];p=np.abs(rfft(fr*w,axis=1))**2
  r=np.sqrt(np.mean(fr**2,axis=1))
  # Max within ±1 bins for stable exhaust-order energy.
  maxp=ndimage.maximum_filter1d(p[:,:int(10000*N/sr)],3,axis=1)
  band=maxp[:,idx]
  total=p[:,int(27*N/sr):int(3800*N/sr)].sum(1)+1e-8
  # Encourage the actual firing order: fundamental must be present
  # while upper harmonics may be stronger for intake-heavy engines.
  weight=np.array([1.30,1.0,.76,.62,.48,.38,.3,.25,.20,.17,.13,.10])
  sc=np.sum(band*weight,axis=2)/total[:,None]
  # Disfavor subharmonics whose first two orders have no energy.
  sc*=.55+.45*np.sqrt(np.minimum(1,band[:,:,0]/(band.max(2)+1e-7)*3))
  pitchind=sc.argmax(1);fp=candidates[pitchind]
  score=sc[np.arange(len(fr)),pitchind]
  amps=np.sqrt(np.maximum(0,band[np.arange(len(fr)),pitchind]))
  amps/=np.sqrt((amps**2).sum(1,keepdims=True)+1e-8)
  # crank-cycle subharmonics: mass/combustion modulation at f0/2, f0/3
  subs=np.stack([np.sqrt(maxp[np.arange(len(fr)),np.round(fp/k/(sr/N)).astype(int)])/np.sqrt(np.sum(band[np.arange(len(fr)),pitchind],axis=1)+1e-8) for k in [2,3,4]],axis=1)
  bp=np.stack([p[:,int(a*N/sr):int(b*N/sr)].sum(1) for a,b in [(27,80),(80,180),(180,360),(360,700),(700,1400),(1400,3000),(3000,6500)]],axis=1);bp/=bp.sum(1,keepdims=True)+1e-9
  scores.append(score);pitches.append(fp);pows.append(amps);rms.append(r);bps.append(bp);tops.append(subs)
 scores=np.concatenate(scores);pitches=np.concatenate(pitches);pows=np.concatenate(pows);rms=np.concatenate(rms);bps=np.concatenate(bps);tops=np.concatenate(tops)
 rr=pitches*120/count
 data=[];percentile=np.percentile(rms,45)
 for target in [1000,2500,4500,6500]:
  # Strong, periodic, energetic windows near anchor. Rank by harmonicity
  # and proximity; no single sharp peak is used as an entire voice.
  near=(rr>target*.73)&(rr<target*1.35)&(rms>max(.004,percentile*.60))&(scores>.09)
  ids=np.flatnonzero(near)
  if len(ids)<3:
   ids=np.argsort(np.abs(np.log(np.maximum(rr,100)/target))+.25/(scores+.05)+.10*np.maximum(0,np.log((percentile+.001)/(rms+.001))))[:16]
  else:
   rank=scores[ids]*(.65+.35*np.minimum(1,rms[ids]/max(.005,np.percentile(rms,75))))/(1+2*np.abs(np.log(rr[ids]/target)))
   ids=ids[np.argsort(rank)[-min(24,len(ids)):]]
  # Select across multiple times, not one loud transient
  amp=np.sqrt(np.median(pows[ids]**2,axis=0));amp/=np.linalg.norm(amp)+1e-8
  sub=np.median(tops[ids],axis=0);bp=np.median(bps[ids],axis=0);bp/=bp.sum()+1e-8
  best=ids[np.argmax(scores[ids]/(1+2*np.abs(np.log(rr[ids]/target))))]
  v={'rpm':target,'actual':round(float(np.median(rr[ids]))),'count':len(ids),'orders':amp.round(4).tolist(),'sub':sub.round(3).tolist(),'bands':bp.round(4).tolist(),'time':round(float((best*hop+N/2)/sr),2),'score':round(float(scores[best]),3),'fundamental':round(float(pitches[best]),2)}
  data.append(v)
 result[key]=data
 print(key,round(len(y)/sr,1),[(z['rpm'],z['actual'],z['time'],z['score'],z['orders'][:3]) for z in data],flush=True)
 np.savez_compressed(ROOT/(key+'-frames.npz'),rms=rms,pitch=pitches,score=scores,orders=pows,subs=tops,bands=bps)
(ROOT/'analysis.json').write_text(json.dumps(result,indent=2))
