"""Losslessly encode only newly rewritten V157 streams. Never double-encode
an existing V156 delta, shuffle or xor stream. All float bits unchanged."""
from pathlib import Path
import runpy,gzip,json,sys
C=runpy.run_path(str(Path(__file__).with_name('pack-midnight154-codec.py')))
enc,dec,cand,idxcand=C['enc'],C['dec'],C['cand'],C['idxcand']
def repack(p):
 raw=p.read_bytes();m=json.loads(gzip.decompress(raw))
 assert m.get('codec154'),p
 count=0
 for lod in ['near','far']:
  for q in m[lod]:
   # The arch repair resets the existing index codec only on rewritten rows.
   if not q.get('arch157'):continue
   if q.get('i') is not None and not q.get('ic'):
    k,v=idxcand(dec(q['i']),q.get('wide',False));q['i']=enc(v)
    if k:q['ic']=k;count+=1
   for a in q.get('a',{}).values():
    if len(a)>3 or not a[2]:continue
    k,v,n=cand(dec(a[2]),a[0],'<i2' if a[1] else '<f4')
    a[2]=enc(v)
    if k:a.extend([None,k,int(n)]);count+=1
 out=gzip.compress(json.dumps(m,separators=(',',':')).encode(),compresslevel=9,mtime=0)
 p.write_bytes(out);print(p.name,count,'new streams losslessly encoded',len(raw),'→',len(out),flush=True)
if __name__=='__main__':
 for p in map(Path,sys.argv[1:]):repack(p)
