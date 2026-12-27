"""Generate original paper grain and stylised land washes in Natural Earth I coordinates."""
import numpy as np
from scipy.ndimage import zoom, gaussian_filter
from PIL import Image
rng=np.random.default_rng(21)
h,w=1380,2700
y,x=np.mgrid[:h,:w]/1.5
def noise(n):
    a=rng.standard_normal((n,n*2))
    return zoom(a,(h/n,w/(2*n)),order=1)
paper=noise(12)*.35+noise(36)*.32+noise(90)*.26+noise(220)*.22+noise(600)*.16+noise(1380)*.20
def wash(colors,t,grain):
    a=np.stack([np.interp(t,np.linspace(0,1,len(colors)),c) for c in zip(*colors)],axis=2)
    return np.clip(a+(grain*paper)[:,:,None],0,255)
sea=wash([(62,153,158),(105,187,190),(159,213,206)],.56+.21*paper+.13*np.sin(x/170+y/130),10)
Image.fromarray(sea.astype('uint8')).save('assets/sea21.webp',quality=84)
p=np.linspace(-np.pi/2,np.pi/2,1200)
lat=np.interp((460-y)/320,p*(1.007226+p**2*(.015085+p**4*(-.044475+.028874*p**2-.005916*p**4))),p)
lon=np.rad2deg((x-900)/320/(.8707-.131979*lat**2+lat**4*(-.013791+lat**4*(.003971*lat**2-.001529*lat**4))))
lat=np.rad2deg(lat)
def patch(a,b,c,d):
    return np.exp(-((lon-a)/c)**2-((lat-b)/d)**2)
dry=sum(patch(*region) for region in [(12,23,34,11),(46,24,16,12),(104,42,26,10),(134,-26,20,13),(-111,34,12,9),(20,-23,10,9),(-66,-43,9,13)])
t=.28+.13*paper+.10*np.sin(lat/6)+.60*dry+.12*np.cos(lon/12)
land=wash([(73,126,91),(135,164,103),(197,188,121),(230,181,104),(247,218,156)],t,12)
snow=np.clip((abs(lat)+3*paper-61)/13+patch(-43,72,17,14),0,1)[:,:,None]
land=land*(1-snow)+snow*(231+14*paper[:,:,None])
# Decorative ridges near major mountain belts, not measured elevations.
ridge=sum(patch(*r) for r in [(-120,53,6,13),(-110,40,5,11),(-75,-8,3,14),(-70,-31,3,25),(11,46,6,2),(83,31,16,4),(99,32,8,7),(39,7,5,10),(48,35,6,5),(147,-32,3,8)])
relief=abs(noise(56)+.6*noise(112)+.3*noise(245)+.15*noise(420))
light=gaussian_filter(relief,1,order=(1,0))+gaussian_filter(relief,1,order=(0,1))
land+=np.clip(240*light-10,-50,60)[:,:,None]*ridge[:,:,None]
Image.fromarray(np.clip(land,0,255).astype('uint8')).save('assets/land21.webp',quality=87)
