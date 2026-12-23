import cv2,numpy as np,subprocess,sys,os
from PIL import Image,ImageDraw,ImageFont
W,H,F=1280,720,30; DUR=63.6; N=int(DUR*F)
FN='/root/clay/fonts/Anton-Regular.ttf'
BLUE=(2,44,220); INK=(10,11,18); WH=(255,255,255)
font=lambda s:ImageFont.truetype(FN,s)
C=lambda n:f'dl/coverr-{n}.720p.mp4'
S=dict(rust=C('a-rusty-truck-2819'),junk=C('a-broken-car-fan-spinning-in-the-wind-9802'),wheel=C('hand-on-a-steering-wheel-51'),wheel2=C('hands-on-a-land-rover-steering-wheel-371'),
 key=C('unlocking-a-car-with-a-key-8893'),man=C('unlocking-a-car-and-getting-in-it-7702'),gas=C('pressing-the-gas-pedal-7608'),mir=C('looking-in-the-side-mirror-6394'),
 drv=C('man-looking-at-nature-as-he-drives-7057'),suv=C('black-suv-on-the-road-4297'),lady=C('woman-approaching-parked-car'),eng=C('checking-the-oil-level-of-a-car-6558'),
 lake=C('view-of-a-highway-12'),fall=C('kancamagus-highway-1749'),elc=C('sun-shining-on-an-old-car-6951'))
LOT=cv2.imread('/root/hat/media/lot.jpg')
# start, source, in-point, zoom0, zoom1, cx, cy   (lot: crop width px, centre)
SH=[(0,'lot',0,1199,1080,600,420),(1.90,'lot',0,820,640,400,350),(4.38,'gas',1,1.05,1.15,.45,.55),(5.76,'mir',16,1.45,1.55,.60,.62),
(7.64,'fall',2,1,1.1,.5,.5),(9.47,'suv',3.55,1.12,1.12,.5,.62),(11.40,'drv',.3,1,1.08,.6,.5),(13.33,'wheel2',0,1,1.06,.5,.5),
(15.23,'rust',1,1.12,1.24,.28,.5),(19.0,'junk',2,1.06,1.18,.45,.5),(23.0,'wheel',2,1,1.08,.5,.5),(26.75,'lot',0,1160,820,520,400),
(30.88,'card',0,1,1,.5,.5),(32.88,'wheel2',12.6,1.02,1.1,.5,.5),(35.15,'lot',0,760,640,380,360),(36.95,'lady',1.0,1.12,1.18,.62,.42),
(39.1,'lot',0,860,700,800,470),(42.72,'eng',.6,1,1.08,.5,.5),(44.55,'lake',9,1,1.08,.6,.5),(46.6,'elc',5,1,1.08,.4,.6),(48.35,'lady',7.2,1.08,1.14,.55,.42),
(50.0,'lot',0,640,560,850,480),(51.2,'man',9.5,1.3,1.4,.30,.6),(53.5,'fall',14,1.1,1.0,.5,.5),(55.2,'key',1.2,1,1.08,.5,.5),(56.95,'end',0,1,1,.5,.5)]
WIPE={7.64,15.23,30.88,46.6,56.95}
L=[ # rows of (word,time)
(15.23,18.95,"OLD:15.28 TRUCK'S:15.68 SMOKIN':16.08","ON:16.8 THE:16.96 SIDE:17.12 OF:17.52 THE:17.68 ROAD:17.92"),
(19.05,22.95,"BANK:19.12 SAID:19.68 NO:20.0","AND:20.4 THE:20.62 WRECKER:20.88 MAN:21.45 TOWED:21.92"),
(23.05,26.7,"DON'T:23.12 YOU:23.44 SWEAT:23.6 IT:24.08","GOT:24.32 AN:24.5 ACE:24.7 IN:25.2 YOUR:25.36 HAND:25.6"),
(26.8,30.85,"ROLL:26.88 ON:27.28 UP:27.68","AND:27.92 LET'S:28.16 HATCH:28.64 A:29.2 PLAN:29.36"),
(32.9,35.12,"GET:32.96 BEHIND:33.28","THE:33.84 WHEEL:34.08"),
(35.2,39.05,"HATCHER'S:35.28 AUTO:35.92 SALES:36.24","COME:36.8 AND:37.04 GET:37.28 YOU:37.6 A:37.76 DEAL!:38.0"),
(39.12,42.68,"NO:39.2 CREDIT:39.52 CHECK:40.08","WE:40.8 FINANCE:41.12 RIGHT:41.76 HERE:42.16"),
(42.78,46.55,"CHECKED:42.94 EVERY:43.4 WIRE:43.95","SO:44.38 THE:44.78 ROAD'S:44.94 ALL:45.5 CLEAR:45.82"),
(46.65,49.95,"BRING:46.72 IN:47.12 YOUR:47.28 TRADE:47.52","CLIMB:48.48 IN:49.12 AND:49.28 SEE:49.44"),
(50.02,53.45,"PICK:50.08 OUT:50.32 YOUR:50.48 RIDE:50.8","AND:51.2 WE'LL:51.44 TOSS:51.68 YOU:51.92 THE:52.08 KEY:52.24"),
(53.55,56.9,"OUT:53.6 ON:53.84 NEW:54.08 LEBANON:54.32","KEYS:55.28 IN:55.84 YOUR:56.0 HAND:56.24")]
CALL=[(1.95,4.32,"CAMPBELLSVILLE, KENTUCKY"),(7.72,9.42,"IN-HOUSE FINANCING"),(9.55,11.35,"NO CREDIT CHECK NEEDED"),(11.48,13.28,"WARRANTIES AVAILABLE"),(13.41,15.15,"GOT A TRADE? BRING IT")]
def tile(t,sz,bg,fg):
    f=font(sz); x0,y0,x1,y1=f.getbbox(t); px=int(sz*.16); h=int(sz*1.18)
    im=Image.new('RGBA',(x1-x0+2*px,h),bg+(255,)); ImageDraw.Draw(im).text((px-x0,h/2),t,font=f,fill=fg,anchor='lm'); return im
def layer(im,x,y,rot,pivot=(W/2,H/2)):
    c=Image.new('RGBA',(W,H)); c.paste(im,(int(x),int(y)))
    if rot: c=c.rotate(rot,Image.BICUBIC,center=pivot)
    b=c.getbbox(); a=np.array(c.crop(b)); return a[:,:,[2,1,0]].copy(),a[:,:,3].copy(),b[0],b[1]
def rowtiles(row,y,mx,bg,fg,rot,x0=64,mw=1130):
    w=[p.rsplit(':',1) for p in row.split()]; sz=mx
    while True:
        T=[tile(a,sz,bg,fg) for a,_ in w]; g=int(sz*.0)
        if sum(t.width for t in T)<=mw: break
        sz-=2
    x=x0; o=[]
    for t,(a,s) in zip(T,w): o.append((layer(t,x,y,rot),float(s))); x+=t.width-1
    return o,T[0].height
LN=[]
for a,b,r1,r2 in L:
    t2,h2=rowtiles(r2,0,86,WH,INK,2.2); t1,h1=rowtiles(r1,0,104,BLUE,WH,2.2)
    y2=H-52-h2; y1=y2-h1+2
    LN.append((a,b,rowtiles(r1,y1,104,BLUE,WH,2.2)[0]+rowtiles(r2,y2,86,WH,INK,2.2)[0]))
CL=[]
for a,b,t in CALL:
    im=tile(t,92,BLUE,WH); CL.append((a,b,layer(im,(W-im.width)/2,H-190,2.2)))
def put(fr,ly,s=1.0,al=1.0):
    rgb,a,x,y=ly; h,w=a.shape
    if s!=1:
        nw,nh=max(2,int(w*s)),max(2,int(h*s)); rgb=cv2.resize(rgb,(nw,nh)); a=cv2.resize(a,(nw,nh)); x=int(x+(w-nw)/2); y=int(y+(h-nh)/2); h,w=nh,nw
    X0,Y0,X1,Y1=max(0,x),max(0,y),min(W,x+w),min(H,y+h)
    if X1<=X0 or Y1<=Y0: return
    r=rgb[Y0-y:Y1-y,X0-x:X1-x]; m=cv2.merge([a[Y0-y:Y1-y,X0-x:X1-x]]*3)
    if al<1: m=cv2.convertScaleAbs(m,alpha=al)
    d=fr[Y0:Y1,X0:X1]; fr[Y0:Y1,X0:X1]=cv2.add(cv2.multiply(r,m,scale=1/255),cv2.multiply(d,255-m,scale=1/255))
def back(p): p=min(1,max(0,p)); c=1.9; return 1+(c+1)*(p-1)**3+c*(p-1)**2
def plate(w):
    lg=Image.open('/root/hat/media/logo.png').convert('RGBA'); lg=lg.resize((w,int(lg.height*w/lg.width)),Image.LANCZOS)
    p=Image.new('RGBA',(w+90,lg.height+64)); d=ImageDraw.Draw(p); d.rounded_rectangle((0,0,p.width-1,p.height-1),24,fill=WH+(255,),outline=INK+(255,),width=7); p.alpha_composite(lg,(45,32)); return p
P0=plate(600); LOGO=layer(P0,(W-P0.width)/2,(H-P0.height)/2-20,2.2)
def chk(h,sz,rows): 
    b=np.zeros((sz*rows,W,3),np.uint8); b[:]=INK[::-1]
    for r in range(rows):
        for c in range(0,W//sz+1):
            if (r+c)%2: b[r*sz:(r+1)*sz,c*sz:(c+1)*sz]=255
    return b
def bluebg():
    im=Image.new('RGB',(W,H),BLUE); d=ImageDraw.Draw(im)
    for x in range(-H,W+H,150): d.polygon([(x,H),(x+75,H),(x+75+H*.55,0),(x+H*.55,0)],fill=(8,56,236))
    a=np.array(im)[:,:,::-1].copy(); a[0:48]=chk(0,24,2); a[H-48:]=chk(0,24,2); return a
BG=bluebg()
def ctext(t,sz,fill,y,cx=W/2,rot=0,stroke=0):
    c=Image.new('RGBA',(W,H)); ImageDraw.Draw(c).text((cx,y),t,font=font(sz),fill=fill+(255,),anchor='mm',stroke_width=stroke,stroke_fill=INK+(255,))
    if rot: c=c.rotate(rot,Image.BICUBIC)
    b=c.getbbox(); a=np.array(c.crop(b)); return a[:,:,[2,1,0]].copy(),a[:,:,3].copy(),b[0],b[1]
BIG=[(30.96,ctext('HATCH A',250,WH,235,rot=2.2,stroke=10)),(31.44,ctext('PLAN',290,WH,500,rot=2.2,stroke=10))]
# end card
qr=Image.open('qrn.png')
QR=layer(qr,W-qr.width-62,(H-qr.height)/2,0)
P1=plate(520); EL=layer(P1,68,78,0)
E1=tile("LET'S HATCH A PLAN!",86,INK,WH); E2=tile('(270) 469-6357',96,WH,BLUE)
ET=[(57.25,EL),(58.7,layer(E1,68+(P1.width-E1.width)/2,352,0)),(57.6,layer(E2,68+(P1.width-E2.width)/2,466,0)),
(57.9,ctext('5911 NEW LEBANON RD, CAMPBELLSVILLE',38,WH,612,cx=68+P1.width/2)),(57.45,QR)]
caps={}
def grab(k,t):
    if k not in caps: caps[k]=[cv2.VideoCapture(S[k]),-1,None]
    c=caps[k]; fps=c[0].get(5); n=min(int(t*fps),int(c[0].get(7))-2)
    if c[2] is None or n<c[1] or n-c[1]>40: c[0].set(1,n); ok,c[2]=c[0].read(); c[1]=n
    while c[1]<n: ok,x=c[0].read(); c[1]+=1; c[2]=x if ok else c[2]
    return c[2]
lut=np.array([np.clip(255*(1/(1+np.exp(-7.2*(i/255-.47)))-.033)/.945,0,255)*.55+i*.45 for i in range(256)])
LUT=np.stack([np.clip(lut*1.0+5,0,255),lut,np.clip(lut*1.03-1,0,255)],1).astype(np.uint8).reshape(256,1,3)
yy,xx=np.mgrid[0:H,0:W]; v=1-.42*np.clip((((xx-W/2)/(W*.62))**2+((yy-H/2)/(H*.72))**2)-.25,0,1); low=1-.30*np.clip((yy-H*.55)/(H*.45),0,1)
VIG=cv2.merge([(v*low*255).astype(np.uint8)]*3)
rng=np.random.default_rng(3); GR=[cv2.merge([cv2.resize(np.clip(rng.normal(128,30,(H//2,W//2)),0,255).astype(np.uint8),(W,H))]*3) for _ in range(6)]
def scene(i,t):
    t0,k,ip,z0,z1,cx,cy=SH[i]; t1=SH[i+1][0] if i+1<len(SH) else DUR; p=(t-t0)/(t1-t0); e=max(0,1-(t-t0)/.22); 
    if k in('card','end'): return BG.copy()
    if k=='lot':
        w=z0+(z1-z0)*p; w*=1-.04*e*e; s=W/w; M=np.float32([[s,0,W/2-cx*s],[0,s,H/2-cy*s]])
        hh,ww=LOT.shape[:2]; M[0,2]=min(0,max(W-ww*s,M[0,2])); M[1,2]=min(0,max(H-hh*s,M[1,2])); x=cv2.warpAffine(LOT,M,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
        x=cv2.convertScaleAbs(x,alpha=1.04)
    else:
        x=grab(k,max(0,ip+t-t0)); h,w=x.shape[:2]; b=max(W/w,H/h); s=b*(z0+(z1-z0)*p)*(1+.05*e*e)
        tx=min(0,max(W-w*s,W/2-cx*w*s)); ty=min(0,max(H-h*s,H/2-cy*h*s)); x=cv2.warpAffine(x,np.float32([[s,0,tx],[0,s,ty]]),(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        g=cv2.cvtColor(cv2.cvtColor(x,cv2.COLOR_BGR2GRAY),cv2.COLOR_GRAY2BGR); x=cv2.addWeighted(x,.86,g,.14,0)
        if k in('drv','gas','junk','elc','wheel2'): x=cv2.convertScaleAbs(x,alpha=1.18,beta=10)
        if k=='lady': x=cv2.convertScaleAbs(x,alpha=1.25,beta=8)
    x=cv2.LUT(x,LUT); return cv2.multiply(x,VIG,scale=1/255)
band=np.rot90(chk(0,40,4)[:, :]).copy(); BW=band.shape[1]
def frame(n):
    t=n/F; i=max(j for j,s in enumerate(SH) if s[0]<=t+1e-6); x=scene(i,t); k=SH[i][1]
    if k not in('card','end'): x=cv2.addWeighted(x,1,GR[n%6],.09,-11.5)
    if t<1.9: put(x,LOGO,.6+.4*back(t/.26)) if t<1.82 else None
    if k=='card':
        q=(t-30.88); 
        for s,ly in BIG:
            if t>=s: 
                pu=1+.07*max(0,1-abs(t-32.0)/.12)+.07*max(0,1-abs(t-32.4)/.12); put(x,ly,(.55+.45*back((t-s)/.2))*pu)
    for a,b,ly in CL:
        if a<=t<b: put(x,ly,.6+.4*back((t-a)/.2),min(1,(b-t)/.07))
    for a,b,T in LN:
        if a<=t<b:
            for ly,s in T:
                if t>=s-.04: put(x,ly,.6+.4*back((t-s+.04)/.16),min(1,(b-t)/.07))
    if k=='end':
        for s,ly in ET:
            if t>=s: put(x,ly,.7+.3*back((t-s)/.24))
    fl=t-SH[i][0]
    if i and SH[i][0] not in WIPE and fl<3/F: x=cv2.addWeighted(x,1,np.full_like(x,255),(.45,.25,.1)[min(2,int(fl*F+.01))],0)
    for w in WIPE:
        d=t-w
        if 0<=d<.34:
            j=[q for q,s in enumerate(SH) if s[0]==w][0]-1; old=OLD.get(w); 
            if old is None: continue
            X=int(W+260-(W+BW+520)*(d/.34)); y=old.copy(); sk=.32
            poly=np.int32([[X+BW//2+sk*H/2,0],[W+900,0],[W+900,H],[X+BW//2-sk*H/2,H]]); m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[poly],255); y[m>0]=x[m>0]
            M=np.float32([[1,-sk,X+sk*H/2],[0,1,0]]); src=np.vstack([band,band])[:H+80]; bb=cv2.warpAffine(src,M,(W,H)); mm=cv2.warpAffine(np.full(src.shape[:2],255,np.uint8),M,(W,H)); y[mm>0]=bb[mm>0]; x=y
    return x
OLD={}
if __name__=='__main__':
    if sys.argv[1]=='s':
        for w in WIPE: OLD[w]=frame(int(np.ceil(w*F))-1)
        ts=[float(a) for a in sys.argv[2].split(',')]; R=[cv2.resize(frame(int(a*F)),(640,360),interpolation=cv2.INTER_AREA) for a in ts]
        while len(R)%3: R.append(np.zeros((360,640,3),np.uint8))
        cv2.imwrite(sys.argv[3],np.vstack([np.hstack(R[q:q+3]) for q in range(0,len(R),3)]),[1,88])
    else:
        o=sys.argv[2]; a,b=(int(sys.argv[3]),int(sys.argv[4]))
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
        nx={int(np.ceil(w*F)):w for w in WIPE}
        for n in range(a,b):
            x=frame(n)
            if n+1 in nx: OLD[nx[n+1]]=x
            ff.stdin.write(x.tobytes())
        ff.stdin.close(); sys.exit(ff.wait())
