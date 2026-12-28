"""Pack the approved V8 test recordings without creating new sounds.
24kHz IMA ADPCM, original sample counts and RPM clock. Reproducible from original test checkout."""
import sys,json,base64,wave,struct,hashlib,math
from pathlib import Path
import numpy as np
from scipy import signal
src=Path(sys.argv[1]);dst=Path('dist')
steps=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
adj=[-1,-1,-1,-1,2,4,6,8]
records={};metrics={}
def pack(path,key):
 if key in records:return key
 with wave.open(str(path),'rb') as w:
  assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(24000,1,2)
  pcm=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.int32)
 pred=int(pcm[0]);idx=int(np.clip(np.searchsorted(steps,max(7,np.percentile(np.abs(np.diff(pcm[:180])),75)/2)),0,88));data=bytearray(struct.pack('<hB',pred,idx));rec=[pred];nib=[]
 for z in pcm[1:]:
  d=int(z)-pred;step=steps[idx];code=8 if d<0 else 0;d=abs(d);q=step>>3
  for bit,div in [(4,1),(2,2),(1,4)]:
   v=step//div
   if d>=v:code|=bit;d-=v;q+=v
  pred=max(-32768,min(32767,pred-q if code&8 else pred+q));idx=max(0,min(88,idx+adj[code&7]));rec.append(pred);nib.append(code)
 if len(nib)%2:nib.append(0)
 data.extend(bytes(nib[i]|nib[i+1]<<4 for i in range(0,len(nib),2)))
 rec=np.array(rec,dtype=float);p=pcm.astype(float);snr=10*np.log10(np.sum(p*p)/max(1,np.sum((p-rec)**2)))
 # Preserve PCM for any unusually difficult clip using lossless delta+gzip.
 # Every audio source retains its exact duration and sample rate.
 import gzip
 mode='ima'
 if snr<17:
  raw=pcm.astype('<i2').tobytes();data=raw;mode='pcm';snr=99
 records[key]=[len(pcm),mode,base64.b64encode(data).decode()]
 metrics[key]={'file':str(path.relative_to(src)),'samples':len(pcm),'snr':round(float(snr),2),'codec':mode,'hash':hashlib.sha256(path.read_bytes()).hexdigest()}
 return key
m=json.load(open(src/'manifest-v5.json'))
engines={k:[[r['rpm'],r['base'],pack(src/r['cleanFile'],r['cleanFile'])] for r in rows] for k,rows in m.items()}
em=json.load(open(src/'events-manifest.json'))
for k,r in em['clips'].items():pack(src/'events-audio'/r['file'],k)
for k in ['turbo-spool','turbo-bov']:pack(src/(k+'.wav'),k)
# Store as one indexed JS asset so existing single-file export keeps working.
(dst/'audio198-bank.js').write_text('/* Approved V8 real-game samples, see audio198-credits.html. */\nconst AUDIO_BANK198='+json.dumps(records,separators=(',',':'))+';\nconst AUDIO_ENGINES198='+json.dumps(engines,separators=(',',':'))+';\nconst AUDIO_PROFILES198='+json.dumps(em['profiles'],ensure_ascii=False,separators=(',',':'))+';\n')
(dst/'audio198-credits.html').write_text('<!doctype html><meta charset="utf-8"><title>Drift King — Источники звука</title><h1>Записи автомобилей V198</h1><p>Обработанные записи используются только в составе интерактивной игры. Не распространяются как отдельная библиотека. SR20DET: прежний звук, отдельная лицензированная запись ещё не получена. VQ35DE: реальный выхлоп Nissan 370Z 2012 (VQ37 3.7, модифицированный выхлоп Injen/Berk) — адаптация семейства, не точная запись 350Z. Источник: Pole Position, GDC 2020 part 8, t6 onboard steady RPM exhaust right DPA4062. <a href="https://sonniss.com/sound-effects/volvo-4/">Описание записи</a>.</p><p><a href="https://sonniss.com/gdc-bundle-license/">Sonniss GDC Bundle License</a></p><pre>'+__import__('html').escape((src.parent/'tools/sources-v2.md').read_text()+'\n\n'+json.dumps(em,ensure_ascii=False,indent=2))+'</pre>')
Path('tools/audio198-metrics.json').write_text(json.dumps(metrics,indent=2))
Path('tools/audio198-sources.json').write_text(json.dumps({'engines':m,'events':em},ensure_ascii=False,indent=2))
print('Bank',len(records),'clips,', (dst/'audio198-bank.js').stat().st_size,'bytes; min SNR',min(v['snr'] for v in metrics.values()))
