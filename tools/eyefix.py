import numpy as np, sys
from PIL import Image
from scipy.ndimage import gaussian_filter
src=sys.argv[1]; out=sys.argv[2]
im=np.array(Image.open(src).convert('RGBA')).astype(np.float32)
FW,FH,cols=384,576,7
def sl(i): c,r=i%cols,i//cols; return (slice(r*FH,(r+1)*FH), slice(c*FW,(c+1)*FW))
A=im[sl(8)].copy(); B=im[sl(9)].copy()
cx,cy,rx,ry=int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6])
yy,xx=np.mgrid[0:FH,0:FW]
ell=((xx-cx)/rx)**2+((yy-cy)/ry)**2
ring=(ell>1.3)&(ell<3)
best=None
for dy in range(-8,9):
  for dx in range(-8,9):
    Bs=np.roll(np.roll(B,dy,0),dx,1)
    e=np.abs(Bs[...,:3]-A[...,:3])[ring].mean()
    if best is None or e<best[0]: best=(e,dx,dy)
print('offset',best)
Bs=np.roll(np.roll(B,best[2],0),best[1],1)
m=gaussian_filter((ell<1).astype(np.float32),2.0)[...,None]
C=A*(1-m)+Bs*m
im[sl(9)]=C
Image.fromarray(np.clip(im,0,255).astype(np.uint8)).save(out, lossless=False, quality=92)
im2=Image.fromarray(np.clip(im,0,255).astype(np.uint8))
def crop(i): c,r=i%cols,i//cols; return im2.crop((c*FW+cx-60,r*FH+cy-50,c*FW+cx+60,r*FH+cy+60)).resize((360,330))
o=Image.new('RGBA',(720,330),'white'); o.paste(crop(8),(0,0),crop(8)); o.paste(crop(9),(360,0),crop(9)); o.save('/home/user/qa/blink2.png')
