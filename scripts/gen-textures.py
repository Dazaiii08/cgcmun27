import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(7)
def noise(w,h,scale):
    small=rng.random((h//scale+2,w//scale+2))
    im=Image.fromarray((small*255).astype('uint8')).resize((w,h),Image.BICUBIC)
    return np.asarray(im)/255.0
def parchment(w,h,base,var,name):
    n=sum(noise(w,h,s)*a for s,a in [(256,.5),(64,.3),(16,.15),(2,.2)])
    n=(n-n.min())/(n.max()-n.min())
    img=np.zeros((h,w,3))
    for i in range(3): img[...,i]=base[i]+(n-.5)*var
    # vignette
    yy,xx=np.mgrid[0:h,0:w]; d=np.sqrt(((xx-w/2)/(w/2))**2+((yy-h/2)/(h/2))**2)
    img*= (1-0.10*np.clip(d-.5,0,1))[...,None]
    Image.fromarray(np.clip(img,0,255).astype('uint8')).save(name,quality=82,optimize=True)
parchment(1600,1600,(222,208,176),46,'public/images/textures/parchment.jpg')
parchment(1600,1600,(196,168,140),60,'public/images/textures/antique-texture.jpg')
# tileable grain, transparent PNG
w=h=400
g=rng.random((h,w)); a=(np.abs(g-.5)*2*60).astype('uint8')
rgba=np.zeros((h,w,4),'uint8'); rgba[...,:3]=60; rgba[...,3]=a
Image.fromarray(rgba).save('public/images/textures/paper-grain.png',optimize=True)
