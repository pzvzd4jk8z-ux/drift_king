"""Pack only CC0 real exhaust afterfire transients into a compact 24-kHz bank.
Source clips are the author's public HQ previews (licensed CC0), no music.
Run with directory containing source names .mp3 or decoded .npy.
"""
from pathlib import Path
import numpy as np,subprocess,sys,json,base64,struct
from scipy import signal
D=Path(sys.argv[1]);out=Path(sys.argv[2]);sr=24000
# Peak positions manually selected following numerical transient-onset review.
# (source, approximate peak seconds, duration seconds, intended selection class)
spec=[
 ('antilag',1.095,.125,'soft'),('driveby',6.760,.088,'soft'),
 ('antilag',1.420,.142,'crack'),('antilag',1.580,.162,'hard'),
 ('antilag',1.780,.172,'deep'),('antilag',1.980,.175,'crack'),
 ('antilag',5.285,.198,'hard'),('driveby',6.865,.086,'crack'),
 ('driveby',6.965,.140,'hard'),('rally',.245,.205,'deep'),
 ('supercar',6.665,.112,'deep')
]
links={
'antilag':('modusmogulus','Car Antilag (No cleanup, 32float)','https://freesound.org/people/modusmogulus/sounds/797835/'),
'driveby':('EwanPenman11','Car driving past 12 (with revs)','https://freesound.org/people/EwanPenman11/sounds/659548/'),
'rally':('Pól','S012_Engine_Backfire_Mono.wav','https://freesound.org/people/P%C3%B3l/sounds/385935/'),
'supercar':('richwise','Supercar rev','https://freesound.org/people/richwise/sounds/478756/')}
steps=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
adjust=[-1,-1,-1,-1,2,4,6,8]
def encode(x):
 pcm=np.round(x*32767).astype(np.int32);pred=int(pcm[0]);index=min(88,max(0,int(np.searchsorted(steps,max(7,np.percentile(np.abs(np.diff(pcm[:180])),75)/2)))))
 head=struct.pack('<hB',pred,index);rec=[pred];nibbles=[]
 for z in pcm[1:]:
  d=int(z)-pred;step=steps[index];c=8 if d<0 else 0;d=abs(d);q=step>>3
  for bit,div in [(4,1),(2,2),(1,4)]:
   v=step//div
   if d>=v:c|=bit;d-=v;q+=v
  pred=max(-32768,min(32767,pred-q if c&8 else pred+q));index=max(0,min(88,index+adjust[c&7]));rec.append(pred);nibbles.append(c)
 if len(nibbles)%2:nibbles.append(0)
 raw=head+bytes(nibbles[i]|nibbles[i+1]<<4 for i in range(0,len(nibbles),2));rec=np.array(rec)/32767
 return raw,10*np.log10(np.sum(x*x)/max(1e-10,np.sum((x-rec)**2)))
bank=[];metadata=[];loaded={}
for src,t,dur,kind in spec:
 if src not in loaded:
  p=D/(src+'.npy');a=np.load(p) if p.exists() else np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(D/(src+'.mp3')),'-f','f32le','-ac','1','-ar',str(sr),'-']),np.float32)
  loaded[src]=(signal.sosfiltfilt(signal.butter(2,[40,10800],btype='bandpass',fs=sr,output='sos'),a),signal.sosfilt(signal.butter(2,[900,9500],btype='bandpass',fs=sr,output='sos'),a))
 a,hi=loaded[src];i=int(t*sr)
 near=abs(hi[max(0,i-int(.016*sr)):i+int(.012*sr)]);pk=max(1e-5,near.max())
 hits=np.flatnonzero(near>pk*.23);on=max(0,i-int(.016*sr)+int(hits[0])-int(.0035*sr));N=min(len(a)-on,round(dur*sr))
 x=a[on:on+N].copy()
 # True recording retained: only bandlimiting, brief fades and level safety.
 x[:36]*=np.linspace(0,1,36);fade=min(N//3,round(sr*.016));x[-fade:]*=.5+.5*np.cos(np.linspace(0,np.pi,fade))
 x*=.90/max(.001,np.max(abs(x)));raw,snr=encode(x);assert snr>13,(src,t,snr)
 bank.append([kind,len(x),base64.b64encode(raw).decode()]);freq=np.fft.rfftfreq(len(x),1/sr);specx=abs(np.fft.rfft(x*np.hanning(len(x))))**2
 ratio=10*np.log10((specx[(freq>=70)&(freq<420)].sum()+1e-8)/(specx[(freq>=1000)&(freq<7000)].sum()+1e-8))
 metadata.append({'source':src,'time':round(on/sr,4),'duration':round(N/sr,4),'kind':kind,'snr':round(snr,1),'low_to_high_db':round(ratio,1),'author':links[src][0],'title':links[src][1],'url':links[src][2],'license':'CC0'})
 print(len(bank)-1,src,round(on/sr,3),N/sr,kind,'SNR',round(snr,1),'low/high',round(ratio,1),'bytes',len(raw))
(out/'engine192-pops.js').write_text('/* CC0 genuine exhaust afterfires; 24kHz IMA-ADPCM. Sources: engine187-credits.html. */\nconst POP_BANK192='+json.dumps(bank,separators=(',',':'))+';\n')
(Path('tools')/'audio-v192-pop-sources.json').write_text(json.dumps(metadata,indent=2,ensure_ascii=False)+'\n')
print('bank bytes',(out/'engine192-pops.js').stat().st_size)
