"""Generate compact UV facade and shipping container textures with actual CC0
Poly Haven concrete/corrugated steel surfaces, modelled window frames and
separate room emission. No city photograph is stretched across buildings."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np, pathlib,random,sys
src=pathlib.Path(sys.argv[1]);out=pathlib.Path(__file__).resolve().parents[1]/'dist/realism65';out.mkdir(exist_ok=True)
W,H=512,1024
styles=[
 ('concrete_tile_facade',(75,79,80),16,30,.38,'office'),
 ('rectangular_facade_tiles_02',(117,115,107),12,28,.25,'residential'),
 ('corrugated_iron_02',(91,101,103),8,12,.12,'warehouse'),
 ('exterior_wall_cladding_03',(83,88,92),13,32,.35,'hotel'),
]
def material(name,size,tint):
 im=Image.open(src/(name+'.jpg')).convert('RGB').resize(size,Image.Resampling.LANCZOS)
 ar=np.array(im,dtype=float);g=ar.mean(2);g=(g-np.mean(g))/max(12,g.std())
 a=np.clip(np.array(tint)[None,None,:]+g[:,:,None]*13,0,255).astype('uint8')
 return Image.fromarray(a)
for k,(name,base,cols,rows,occupancy,kind) in enumerate(styles):
 r=random.Random(651701+k*913);d=material(name,(W,H),base);e=Image.new('RGB',(W,H),(0,0,0));g=ImageDraw.Draw(d);l=ImageDraw.Draw(e)
 cw=W/cols;rh=H/rows
 for yy in range(rows):
  floor_occ=occupancy*(.35+1.4*r.random())
  if kind=='warehouse':
   # Corrugated steel wall with periodic reinforced clerestory bays.
   if yy%3!=1:continue
  for xx in range(cols):
   x0=int(xx*cw);x1=int((xx+1)*cw);y0=int(yy*rh);y1=int((yy+1)*rh)
   if kind=='office':
    a,b,c,f=x0+2,y0+3,x1-2,y1-5
   elif kind=='residential':
    a,b,c,f=x0+5,y0+5,x1-5,y1-10
   elif kind=='warehouse':
    a,b,c,f=x0+7,y0+17,x1-7,y0+34
   else:a,b,c,f=x0+4,y0+3,x1-4,y1-6
   if c<=a+3 or f<=b+3:continue
   g.rectangle((a-1,b-1,c+1,f+1),fill=(43,47,49))
   g.line((a-1,f+1,c+1,f+1),fill=(132,133,126),width=1)
   occupied=r.random()<floor_occ
   frost=r.randint(0,13);glass=(24+frost,36+frost,44+frost)
   g.rectangle((a,b,c,f),fill=glass)
   # Glass changes subtly at the top and lower reflection, not a featureless luminous square.
   for sy in range(b,f+1):
    ar=(sy-b)/max(1,f-b);v=int(5*(1-ar)+3*np.sin(ar*4))
    g.line((a,sy,c,sy),fill=tuple(min(255,max(0,q+v)) for q in glass))
   if occupied:
    tint=r.choice([(218,202,165),(196,206,214),(195,179,149),(225,215,193),(174,189,191),(212,190,154)])
    scale=r.uniform(.48,.92);em=tuple(int(v*scale) for v in tint)
    g.rectangle((a+1,b+1,c-1,f-1),fill=tuple(int(v*.48) for v in tint))
    l.rectangle((a+1,b+1,c-1,f-1),fill=em)
    # Roller blinds, curtains, interior floor/table silhouettes.
    if r.random()<.48:
     h=int((f-b)*r.uniform(.18,.67));g.rectangle((a+1,b+1,c-1,b+h),fill=(83,82,72));l.rectangle((a+1,b+1,c-1,b+h),fill=tuple(int(v*.22) for v in em))
     for q in range(b+2,b+h,3):g.line((a+1,q,c-1,q),fill=(70,71,66))
    if r.random()<.68:
     sx=r.randint(a+2,max(a+2,c-4));w=r.randint(3,max(3,(c-a)//3));h=r.randint(2,max(2,(f-b)//3));l.rectangle((sx,f-h,min(c-1,sx+w),f-1),fill=tuple(int(v*.22) for v in em));g.rectangle((sx,f-h,min(c-1,sx+w),f-1),fill=(52,49,43))
   mid=(a+c)//2;g.line((mid,b,mid,f),fill=(64,67,67),width=1);l.line((mid,b,mid,f),fill=(0,0,0),width=1)
   if kind=='residential':
    # Recessed balcony shadow, concrete slab and railing in the atlas; near geometry adds actual balcony volume.
    g.rectangle((x0+2,f+2,x1-2,min(y1-2,f+7)),fill=(54,56,53));g.line((x0+1,y1-3,x1-1,y1-3),fill=(144,143,134),width=2)
    for sx in range(x0+3,x1-1,5):g.line((sx,f+2,sx,y1-4),fill=(95,98,93))
   elif kind=='office':
    g.line((x0,y1-2,x1,y1-2),fill=(102,106,108),width=1)
   elif kind=='hotel':
    g.rectangle((x0,y1-4,x1,y1-2),fill=(118,120,119))
 d.save(out/f'facade-{k}.jpg',quality=92,optimize=True,subsampling=0);e.save(out/f'facade-{k}-lights.png',optimize=True)
 print(kind,d.size)
# Two UV islands: long corrugated steel wall and doors/end with actual steel source.
im=material('corrugated_iron_02',(512,256),(163,166,165));g=ImageDraw.Draw(im)
g.rectangle((5,10,330,244),outline=(99,103,103),width=4);g.line((6,12,329,12),fill=(205,208,204),width=3)
for y in [12,242]:
 for x in range(13,328,18):g.ellipse((x,y-1,x+2,y+1),fill=(68,71,73))
for x in [343,423,502]:g.line((x,8,x,247),fill=(72,77,80),width=3)
g.rectangle((341,8,505,248),outline=(79,84,86),width=3)
for x in [355,404,439,488]:
 g.line((x,13,x,243),fill=(72,76,78),width=5);g.line((x+1,13,x+1,243),fill=(204,205,202),width=1)
 for yy in [29,116,226]:g.rectangle((x-4,yy,x+5,yy+7),fill=(89,91,92))
g.rectangle((445,66,489,98),fill=(186,184,168));g.text((448,72),'22G1',fill=(73,75,72));g.text((448,82),'MAX GR',fill=(73,75,72))
im.save(out/'container.jpg',quality=93,optimize=True)
# Real weathered cast concrete for Wangan tunnel/barrier and parking deck.
material('concrete',(512,512),(133,133,126)).save(out/'concrete.jpg',quality=91,optimize=True)
# Flat cast deck: remove the photographed board seams at broad scales while retaining genuine pitting.
raw=Image.open(src/'concrete.jpg').convert('L').resize((512,512));ar=np.asarray(raw,dtype=float);smooth=np.asarray(raw.filter(ImageFilter.GaussianBlur(12)),dtype=float);hp=ar-smooth;v=np.clip(128+hp*.73+(smooth-np.mean(smooth))*.23,70,166);deck=np.uint8(np.stack([v*1.02,v,v*.97],-1));im=Image.fromarray(deck);g=ImageDraw.Draw(im);g.line((2,0,2,511),fill=(110,109,106),width=1);g.line((0,2,511,2),fill=(113,112,108),width=1);im.save(out/'parking-slab.jpg',quality=91,optimize=True)
