"""Reproject authentic V62 scanned rock into a periodic, continuous relief strip.
Rasterizes actual source triangle geometry, selects the outermost surface, fills
unobserved samples from nearest rock, then overlaps the separate scans in depth
and color. No image-derived fake displacement.
"""
import json,pathlib,numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, map_coordinates, gaussian_filter
root=pathlib.Path(__file__).resolve().parents[1]
s=(root/'dist/index.html').read_text()
data=json.loads(s.split('const ROCK_SCAN62=',1)[1].split(';\nfunction scanRock62',1)[0])
color=np.array(Image.open(root/'dist/realism62/cliff-scan-color.jpg').convert('RGB')).astype(np.float32)
W,H=560,512
pan=[]
for patch in data['panels']:
    p=np.asarray(patch['p']).reshape(-1,3).astype(float);p[:,:2]/=4096;p[:,2]/=1000
    uv=np.asarray(patch['uv']).reshape(-1,2)/65535
    faces=np.asarray(patch['i']).reshape(-1,3)
    p[:,:2]*=[W-1,H-1]
    z=np.full((H,W),np.inf); coords=np.zeros((H,W,2))
    for f in faces:
        a,b,c=p[f]; uvv=uv[f]
        x0,y0=np.maximum(0,np.floor(np.min([a[:2],b[:2],c[:2]],axis=0)).astype(int))
        x1,y1=np.minimum([W-1,H-1],np.ceil(np.max([a[:2],b[:2],c[:2]],axis=0)).astype(int))
        if x1<x0 or y1<y0:continue
        X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1))
        b1=b-a;c1=c-a;det=b1[0]*c1[1]-b1[1]*c1[0]
        if abs(det)<1e-8:continue
        u=((X-a[0])*c1[1]-(Y-a[1])*c1[0])/det;v=(b1[0]*(Y-a[1])-b1[1]*(X-a[0]))/det
        depth=a[2]+u*b1[2]+v*c1[2]; zz=z[y0:y1+1,x0:x1+1];cc=coords[y0:y1+1,x0:x1+1]
        on=(u>=-1e-5)&(v>=-1e-5)&(u+v<=1.00001)&(depth<zz)
        zz[on]=depth[on];cc[on]=(uvv[0]+u[...,None]*(uvv[1]-uvv[0])+v[...,None]*(uvv[2]-uvv[0]))[on]
    holes=~np.isfinite(z); nearest=distance_transform_edt(holes,return_distances=False,return_indices=True)
    z[holes]=z[tuple(nearest[:,holes])];coords[holes]=coords[tuple(nearest[:,holes])]
    rgb=np.stack([map_coordinates(color[:,:,k],[coords[:,:,1]*(color.shape[0]-1),coords[:,:,0]*(color.shape[1]-1)],order=1,mode='nearest') for k in range(3)],axis=-1)
    # Moderate depth outliers at crop boundaries, retain actual ledge structure.
    z=np.clip(z,np.percentile(z,2),np.percentile(z,98));z-=np.median(z)
    # Crop off cut borders where rasterization needed nearest infill.
    z=z[12:-12,14:-14];rgb=rgb[12:-12,14:-14]
    def resize(a,size):
        if a.ndim==2:return np.asarray(Image.fromarray(a.astype('float32')).resize(size,Image.Resampling.BILINEAR))
        return np.stack([resize(a[:,:,k],size) for k in range(3)],-1)
    z=resize(z,(W,H));rgb=resize(rgb,(W,H))
    pan.append((z,rgb));print('scan coverage',round(100*(1-holes.mean()),2),'depth range',z.min(),z.max())
# Five different original regions, with periodic transitions in both relief and albedo.
# 2048 pixels / ~31 metres, comparable to original in-game texture density.
size=2048;step=size/5; overlap=W-step
outz=np.zeros((H,size));outc=np.zeros((H,size,3));weights=np.zeros(size)
for j,(z,c) in enumerate(pan):
    if j%2:z=z[:,::-1];c=c[:,::-1]
    offset=round(j*step-(W-step)/2)
    for k in range(W):
        w=min(1.,(k+.5)/overlap,(W-k-.5)/overlap);w=w*w*(3-2*w)
        ix=(offset+k)%size;weights[ix]+=w;outz[:,ix]+=z[:,k]*w;outc[:,ix]+=c[:,k]*w
outz/=weights;outc/=weights[None,:,None]
# Small photographed relief is kept in color through a mild fixed cavity term.
coarse=gaussian_filter(outz,(3.0,4.0),mode=('nearest','wrap'))
fine=outz-coarse; dy,dx=np.gradient(fine,6/511,32/2048)
# Bake only fine scanned cavities/directional relief, not broad lighting. This replaces
# the second texture lookup on phones; the macro surface still shades with real normals.
shade=np.clip(1-fine*.92+.075*np.tanh(-dx*.65+dy*.57),.76,1.13)
outc*=shade[...,None]
soft=gaussian_filter(outc,(.85,.85,0),mode=('nearest','wrap','nearest'));outc+=.42*(outc-soft)
outz=gaussian_filter(outz,(1.6,2.1),mode=('nearest','wrap'))
dest=root/'dist/realism63';dest.mkdir(exist_ok=True)
Image.fromarray(np.uint8(np.clip(outc,0,255))).save(dest/'continuous-cliff.jpg',quality=92,subsampling=0,optimize=True)
# Fine relief normal in the same unwrapped tangent space. Desktop optional.
dy,dx=np.gradient(outz,6/511,32/2048)
vec=np.stack([dx,dy,np.ones_like(dx)],axis=-1);vec/=np.linalg.norm(vec,axis=-1,keepdims=True)
Image.fromarray(np.uint8(np.clip(vec*.5+.5,0,1)*255)).save(dest/'continuous-cliff-normal.jpg',quality=91,subsampling=0,optimize=True)
# Compact regular heightfield; runtime interpolates it to form one uninterrupted mesh.
NX,NY=192,40
ys=np.linspace(0,H-1,NY);xs=np.arange(NX)*size/NX
grid=map_coordinates(outz,np.meshgrid(ys,xs,indexing='ij'),order=1,mode='wrap')
grid=np.round(grid*1000).astype(int)
pathlib.Path('/tmp/rock63-field.json').write_text(json.dumps({'w':NX,'h':NY,'z':grid.ravel().tolist()},separators=(',',':')))
print('periodic scan depth range:',grid.min(),grid.max(),'texture',size,H)
