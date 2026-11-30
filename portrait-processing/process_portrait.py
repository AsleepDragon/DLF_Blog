from pathlib import Path
import shutil
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT=Path(__file__).parent
SRC=Path('C:/Users/lenovo/.dsh/attachments/v1/objects/82/8274727ca2550f9186954b0be1edf9f45611cb8320047db6f80f77f2717f52c1')
shutil.copyfile(SRC,OUT/'portrait-original.jpg')
im=Image.open(OUT/'portrait-original.jpg').convert('RGB')
a=np.asarray(im,dtype=np.float32)
h,w=a.shape[:2]
# Background color is sampled from unobstructed side strips, above shoulders.
bgrows=np.median(np.concatenate([a[:1500,:50],a[:1500,-50:]],axis=1),axis=1)
bgrows=np.vstack([bgrows,np.repeat(bgrows[-1:],h-1500,axis=0)])
bg=bgrows[:,None,:]
d=np.linalg.norm(a-bg,axis=2)
# Only key colors connected to the outside, preserving enclosed clothing detail.
candidate=Image.fromarray(np.where(d<65,255,0).astype('uint8')).copy()
ImageDraw.floodfill(candidate,(0,0),128,thresh=0)
connected=np.asarray(candidate)==128
t=np.clip((d-7)/38,0,1)
alpha=np.where(connected,t,1).astype(np.float32)
# Remove original blue contribution from partially transparent boundary pixels.
rgb=(a-(1-alpha[:,:,None])*bg)/np.maximum(alpha[:,:,None],0.06)
rgb=np.clip(rgb,0,255).astype('uint8')
rgb[alpha==0]=0
rgba=np.dstack([rgb,np.round(alpha*255).astype('uint8')])
result=Image.fromarray(rgba)
result.save(OUT/'du-longfei-transparent.png',optimize=True)
# Remove unused headroom; retain the shoulders and original facial proportions.
ys,xs=np.where(alpha>0.1)
top=max(0,int(ys.min())-45)
card=result.crop((0,top,w,h))
card.save(OUT/'du-longfei-profile.png',optimize=True)
thumb=card.copy(); thumb.thumbnail((560,800),Image.Resampling.LANCZOS)
pw,ph=thumb.size
preview=Image.new('RGB',(pw*2,ph))
check=Image.new('RGB',(pw,ph),'#eeeeee'); draw=ImageDraw.Draw(check)
for y in range(0,ph,20):
 for x in range(0,pw,20):
  if (x//20+y//20)%2: draw.rectangle((x,y,x+19,y+19),fill='#d4d4d4')
check.paste(thumb,(0,0),thumb); preview.paste(check,(0,0))
yy,xx=np.mgrid[:ph,:pw]; glow=np.exp(-(((xx-pw*.5)/(pw*.65))**2+((yy-ph*.4)/(ph*.48))**2)*2)
base=np.array([16,19,32]); pink=np.array([115,30,91]); canvas=Image.fromarray(np.uint8(base+(pink-base)*glow[:,:,None]))
canvas.paste(thumb,(0,0),thumb); preview.paste(canvas,(pw,0))
preview.save(OUT/'portrait-preview.jpg',quality=94)
print({'original':im.size,'profile':card.size,'top_crop':top,'transparent_fraction':float((alpha==0).mean())})
