from pathlib import Path
import numpy as np
from PIL import Image
p=Path(__file__).parent
im=Image.open(p/'du-longfei-profile.png').convert('RGBA')
a=np.array(im); h,w=a.shape[:2]; pad=300
out=np.zeros((h,w+pad*2,4),dtype=np.uint8)
out[:,pad:pad+w]=a
# Extend only the clipped outer suit with reflected fabric samples.
# Keep all original pixels (including face, hair and lapels) untouched.
for side in [0,1]:
 edge=a[:,0 if side==0 else -1,3]
 rows=np.where(edge>240)[0]
 if not len(rows): continue
 start=int(rows[0])
 for y in range(start,h):
  extent=min(pad-24, int((y-start)*0.48))
  for d in range(1,extent+1):
   src=min(d,200) if side==0 else w-1-min(d,200)
   x=pad-d if side==0 else pad+w-1+d
   out[y,x]=a[y,src]
   out[y,x,3]=int(out[y,x,3]*min(1,(extent-d)/4))
Image.fromarray(out).save(p/'du-longfei-shoulders.png',optimize=True)
Image.fromarray(out).save(p.parent/'assets/du-longfei-shoulders.png',optimize=True)
assert np.array_equal(out[:,pad:pad+w],a)
print('Shoulder fabric extended; original portrait pixels unchanged:',out.shape)
