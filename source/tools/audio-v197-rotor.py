"""Pack actual Pole Position Mazda RX-7 1990 GDC2019 neutral steady engine takes.
Input: authorized exterior recording converted mono 24k float32. No training.
"""
import numpy as np, json,base64,sys,struct
from scipy import signal,ndimage
from pathlib import Path
src=Path(sys.argv[1]); sr=24000; out=Path('dist')
x=np.fromfile(src,np.float32)
# Use original V187 clock sizes, with continuous phase tracking from measured harmonics.
# The ported FC's accelerated idle is pitch-adapted to the game; other RPMs drawn
# from three distinct steady regions rather than pitching one recording across all.
spec=[(1000,6,11520,9.0,73.4,4),
      (2500,11,8448,45.0,110.3,1),
      (4500,20,8533,59.0,184.0,1),
      (6500,29,8566,75.2,224.3,3)]
# reuse exact IMA ADPCM from the approved pop pack, without running its CLI.
ns={'np':np,'struct':struct}
code=Path('tools/audio-v192-pack.py').read_text()
exec(code[code.index('steps='):code.index('bank=[]')],ns)
encode=ns['encode']
# zero-phase exterior cleanup. Actual pressure waveform retained; remove handling rumble.
x=signal.sosfiltfilt(signal.butter(2,[23,7200],btype='bandpass',fs=sr,output='sos'),x)
bank=[]; meta=[]
for nom,cy,n,t,fire,h in spec:
  a=x[int((t-1)*sr):int((t+1.65)*sr)]; f=fire*h
  ref=signal.sosfiltfilt(signal.butter(3,[f*.94,f*1.06],btype='bandpass',fs=sr,output='sos'),a)
  ph=np.unwrap(np.angle(signal.hilbert(ref)))/h
  phase=ndimage.gaussian_filter1d(ph, sr*.009)
  phase=np.maximum.accumulate(phase)
  i=sr; start=phase[i]
  # preserve multiple individual engine revolutions. Circular seam overlaps a
  # continuation of the same crank phase (one 720-degree cycle), not a silent fade.
  phase_len=2*np.pi*4*cy
  k=round(n/cy)
  sampleph=start+np.arange(-k,n+k)*phase_len/n
  y=np.interp(sampleph,phase,a)
  measured=(phase[i+sr//2]-phase[i-sr//2])/(2*np.pi)
  z=y[k:k+n].copy()
  w=.5-.5*np.cos(np.linspace(0,np.pi,k))
  z[-k:]=z[-k:]*(1-w)+y[:k]*w
  # Restore body and tip clarity after pitch conversion. Source still entirely
  # the recorded pressure wave, no oscillator or generic buzz synthesis.
  fs=16000
  def lp(c):return signal.sosfiltfilt(signal.butter(2,c,fs=fs,output='sos'),z,padlen=100)
  b0=lp(155); b1=lp(550); b2=lp(3400)
  z=.92*z+.20*b0+.20*(b1-b0)+.76*(b2-b1)+.26*(z-b2)
  z-=z.mean()
  # round to nearest firing phase; this does not change rotation frequency
  # and makes adjacent anchors crossfade on same dominant pressure phase.
  phi=np.angle(np.fft.rfft(z)[4*cy]); shift=round((-.45-phi)*n/(2*np.pi*4*cy))
  z=np.roll(z,-shift)
  rawr=np.sqrt(np.mean(z*z));peak=np.max(np.abs(z))
  z*=min(.285/rawr,.92/peak)
  raw,snr=encode(z)
  assert snr>12,(nom,snr)
  bank.append([nom,cy,n,base64.b64encode(raw).decode()])
  meta.append(dict(nominal=nom,measured_fire_hz=round(measured,3),estimated_source_rpm=round(measured*30),source_start=t,source_duration=round((np.interp(start+phase_len,phase,np.arange(len(a)))-i)/sr,3),samples=n,cycles=cy,codec_snr_db=round(snr,2),peak=float(max(abs(z))),rms=float(np.sqrt(np.mean(z*z)))))
  print(meta[-1])
(out/'engine197-rotor.js').write_text('/* Pole Position Production / Sonniss GDC2019: actual Mazda RX-7 1990 exterior steadies; phase-adapted loops, IMA ADPCM, 16kHz. License and credit: engine187-credits.html. */\nconst ROTOR_BANK197='+json.dumps(bank,separators=(',',':'))+';\n')
Path('tools/audio-v197-rotor.json').write_text(json.dumps({'source':'Pole Position - Mazda RX-7 1990/Mazda_RX7_t7_Ext_Idle_Blips_Steadies_in_Neutral_Off_Wide_AB_CMC6.wav','crc32':1719789594,'archive':'Sonniss GDC2019 Part 4 of 8','license':'https://sonniss.com/gdc-bundle-license/','recording':'1990 RX-7 (FC), ported 13B, exterior no-load; pitch-adapted for FD, not FD recording','anchors':meta},indent=2)+'\n')
