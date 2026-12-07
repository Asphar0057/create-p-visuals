"""Print-treats portraits, renders the dimensional props, torn edges, textures and the vector wordmark."""
import numpy as np, math, json
from PIL import Image, ImageFilter, ImageDraw, ImageEnhance
from scipy import ndimage as nd
rng=np.random.default_rng(7)
RED=(242,43,61);BLU=(37,34,201);YEL=(248,221,36);CRM=(240,235,221);INK=(21,19,25);PNK=(243,58,158)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def screen(h,w,c,ang):
    y,x=np.mgrid[0:h,0:w]; a=math.radians(ang); u=x*math.cos(a)+y*math.sin(a); v=-x*math.sin(a)+y*math.cos(a)
    return (np.cos(2*np.pi*u/c)+np.cos(2*np.pi*v/c))/4+.5
def ht(dark,c,ang,soft=.09): return ss(-soft,soft,dark-screen(*dark.shape,c,ang))
def load(i,H,box=None):
    im=Image.open(f"source-media/cut{i}.png"); b=im.getbbox(); im=im.crop(box or b); im=im.resize((round(im.width*H/im.height),H),Image.LANCZOS)
    P=24; o=Image.new("RGBA",(im.width+2*P,im.height+P),0); o.paste(im,(P,P)); return o
def arr(im): a=np.asarray(im).astype(float)/255; return a[...,:3],a[...,3]
def save(rgb,al,p,q=84):
    Image.fromarray((np.dstack([np.clip(rgb,0,1),np.clip(al,0,1)])*255).astype("uint8"),"RGBA").save(p,quality=q,method=6,alpha_quality=90)
def lum(r): return r@np.array([.3,.59,.11])
def wob(h,w,s,a): return nd.gaussian_filter(rng.normal(size=(h//8+1,w//8+1)),s/8).repeat(8,0).repeat(8,1)[:h,:w]*a
def dilate(al,px): return ss(px+.8,px-.8,nd.distance_transform_edt(al<.5))
# ---- full-colour comic print: keeps the photographed face, adds plates
def comic(i,H,out,box=None,line=3.2,border=0,bcol=CRM,cell=9):
    rgb,al=arr(load(i,H,box)); h,w=al.shape
    L=lum(rgb); L=nd.gaussian_filter(L,1.2)
    lo,hi=np.percentile(L[al>.9],[2,98]); Ln=np.clip((L-lo)/(hi-lo),0,1)
    c=np.clip((rgb-.5)*1.16+.53,0,1); g=lum(c)[...,None]; c=np.clip(g+(c-g)*1.28,0,1)
    post=np.round(Ln*5)/5; c=c*(1-.22)+c*(post/np.maximum(Ln,.08))[...,None].clip(.6,1.5)*.22
    skin=(rgb[...,0]>rgb[...,2]*1.28)&(Ln>.3)
    m=nd.gaussian_filter(nd.binary_opening(skin,iterations=4).astype(float),5)
    c=c*(1-m[...,None]*.6)+np.clip(g+(np.clip((rgb-.5)*1.1+.52,0,1)-g)*1.0,0,1)*m[...,None]*.6
    d=ht(np.clip((.66-Ln)*1.25,0,.72)*(1-m*.75),cell,18)   # blue plate in cloth shadows
    blu=np.array(BLU)/255; a=d*(.62*(1-m)+.1*m)*(.42+.58*ss(.05,.2,Ln)); c=c*(1-a[...,None])+blu*a[...,None]
    r=ht(np.clip((.62-Ln)*.9,0,.5)*m,cell*.8,64); a=r*.34; c=c*(1-a[...,None])+np.array([.75,.05,.1])*a[...,None]
    hi_=ht(np.clip((Ln-.86)*3,0,.6),cell,18)*.5; c=c*(1-hi_[...,None])+hi_[...,None]
    ed=nd.gaussian_filter(L,1)-nd.gaussian_filter(L,3.6); ed=ss(.018,.06,-ed)*.7; c*=1-ed[...,None]
    W=wob(h,w,30,14); D=nd.distance_transform_edt(al<.5)
    ol=ss(line+1.6,line,D+W*.4); A=ol; col=np.where(al[...,None]>.5,c,np.array(INK)/255); edge=np.clip(al,0,1)[...,None]; col=c*edge+np.array(INK)/255*(1-edge)
    if border:
        B=ss(border+line+1.5,border+line,D+W); col=col*ol[...,None]+np.array(bcol)/255*(1-ol[...,None]); A=B
    save(col,A,out); print(out,w,h)
def plate(i,H,color,out,cell=11,ang=20,box=None,gain=1.1):
    rgb,al=arr(load(i,H,box)); L=nd.gaussian_filter(lum(rgb),1.4); lo,hi=np.percentile(L[al>.9],[3,97]); Ln=np.clip((L-lo)/(hi-lo),0,1)
    d=ht(np.clip((1-Ln)**.85*gain,.12,.97),cell,ang); save(np.ones((*d.shape,3))*np.array(color)/255,d*(al>.5),out,70)
def photos():
    comic(4,1560,"public/photo/hero.webp")
    plate(4,1100,RED,"public/photo/hero-red.webp",9); plate(4,1100,BLU,"public/photo/hero-blue.webp",9,70)
    for n,w,q in(("hero",600,80),):
        im=Image.open(f"public/photo/{n}.webp"); im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(f"public/photo/{n}-sm.webp",quality=q,method=6)
    comic(3,1250,"public/photo/jacket.webp",border=11)
    comic(1,1100,"public/photo/vest.webp",border=12,bcol=(255,255,255),box=(285,345,700,915))
    plate(3,1000,BLU,"public/photo/jacket-blue.webp",8)
    plate(2,900,INK,"public/photo/suit-ink.webp",7,45,box=(44,88,872,900)); plate(2,900,RED,"public/photo/suit-red.webp",9,15,box=(44,88,872,900))
    plate(1,900,PNK,"public/photo/vest-pink.webp",9,30,box=(285,345,700,915))
    for n,b,o in((3,(240,330,1100,1190),"pola-jacket"),(4,(150,120,1010,980),"pola-smile"),(1,(170,330,790,950),"pola-vest")):
        im=Image.open(f"pranav photo {n}.jpeg").convert("RGB").crop(b).resize((620,620),Image.LANCZOS); im=ImageEnhance.Contrast(im).enhance(1.12); im=ImageEnhance.Color(im).enhance(1.1)
        a=np.asarray(im).astype(float)+rng.normal(0,7,(620,620,1)); Image.fromarray(a.clip(0,255).astype("uint8")).save(f"public/photo/{o}.webp",quality=80)
# ---- dimensional props
def grid(N): y,x=np.mgrid[0:N,0:N]; c=(N-1)/2; x=(x-c)/c; y=(y-c)/c; return x,y,np.hypot(x,y),np.arctan2(y,x)
def metal(t,n=3,ph=.6,k=.5): return .5+k*(.6*np.cos(n*(t-ph))+.4*np.cos((n+2)*(t+ph*1.7)))*.5
def lens():
    N=900;x,y,r,t=grid(N); c=np.zeros((N,N,3)); 
    def ring(a,b,v): 
        m=ss(a-.003,a+.003,r)*ss(b+.003,b-.003,r); c[:]=c*(1-m[...,None])+(v if v.ndim==3 else v[...,None]*np.ones(3))*m[...,None]
    kn=(np.sin(t*150)>.1)*1.
    ring(0,.985,.13+.16*metal(t)); ring(.875,.975,(.1+.3*metal(t,3,.4,1))*(.45+.55*kn))
    ring(.80,.868,.2+.5*metal(t,2,.9,.9)); ring(.79,.80,np.zeros_like(r)+.03)
    ring(.60,.79,.07+.1*metal(t,3,.2,.8)+.025*np.sin(r*330))
    for q in(.765,.735,.70,.665,.63): ring(q,q+.006,.28+.35*metal(t,2,.5,1))
    ring(.585,.6,np.ones_like(r)[...,None]*np.array(RED)/255*(.65+.5*metal(t,2,.4,1))[...,None])
    d=np.clip(r/.585,0,1); base=np.stack([.03+.1*d**3,.02+.05*d,.1+.35*(1-d)**1.1+.1*d**4],-1); ring(0,.585,base)
    def glow(cx,cy,rx,ry,col,s,p=2,rot=0):
        a=math.cos(rot);b=math.sin(rot);X=((x-cx)*a+(y-cy)*b)/rx;Y=(-(x-cx)*b+(y-cy)*a)/ry;g=np.exp(-(X**2+Y**2)**p)*s*ss(.585,.57,r);c[:]=1-(1-c)*(1-np.clip(g[...,None]*np.array(col),0,1))
    glow(.0,.06,.36,.34,(.12,.1,.95),.8,1); glow(.14,.18,.2,.17,(.95,.12,.5),.75,1.4); glow(-.1,.24,.1,.08,(1,.8,.1),.65,2)
    glow(-.2,-.24,.2,.1,(.85,.92,1),.95,4,-.75); glow(-.1,-.06,.05,.04,(.7,.8,1),.5,2); glow(.25,-.2,.06,.16,(.2,.5,1),.5,3,.6)
    for q in(.2,.33,.47): m=np.exp(-((r-q)/.006)**2)*.35*(.4+.6*metal(t,2,.7,1)); c[:]=1-(1-c)*(1-m[...,None]*np.array([.6,.7,1]))
    L=lum(c); dk=ht(np.clip((.42-L)*1.1,0,.4)*ss(.6,.62,r),9,20); c*=1-.5*dk[...,None]
    c+=rng.normal(0,.035,(N,N,1)); save(c,ss(.99,.982,r),"public/art/lens.webp",82)
def wheel():
    N=760;x,y,r,t=grid(N);import colorsys
    h=(t/(2*np.pi)+.06)%1; k=lambda n:(n+h*6)%6; hsv=np.stack([1-np.clip(np.minimum(k(n),4-k(n)),0,1) for n in(5,3,1)],-1)
    c=np.ones((N,N,3))*(.1+.12*metal(t,2,.6,1))[...,None]
    m=ss(.80,.805,r)*ss(.9,.895,r); c=c*(1-m[...,None])+hsv*m[...,None]*.96
    m=ss(.795,.79,r)[...,None]; inn=.17+hsv*(np.clip(r/.79,0,1)**1.7)[...,None]*.42; c=c*(1-m)+inn*m
    cr=((abs(x)<.003)|(abs(y)<.003))&(r<.79); c[cr]=.6
    for q in(.26,.52): c=c*(1-(.35*np.exp(-((r-q)/.004)**2))[...,None])+(.3*np.exp(-((r-q)/.004)**2))[...,None]
    c+=rng.normal(0,.03,(N,N,1)); save(c,ss(.985,.977,r),"public/art/wheel.webp",82)
def reel():
    N=900;x,y,r,t=grid(N); c=np.ones((N,N,3))*(.42+.5*metal(t,2,.5,.9))[...,None]*np.array([.97,.98,1]); c*=(1-.1*(np.sin(r*260)>.6))[...,None]
    al=ss(.985,.977,r); hole=np.zeros_like(r)
    for k in range(5):
        a=k*2*math.pi/5-math.pi/2; d=np.hypot(x-.53*math.cos(a),y-.53*math.sin(a)); hole=np.maximum(hole,ss(.252,.244,d)); c*=(1-.75*np.exp(-((d-.262)/.012)**2))[...,None]; c+=(.3*np.exp(-((d-.285)/.01)**2))[...,None]
    film=(.07+.06*(np.sin(r*420)>0)+.16*np.clip(metal(t,2,1.1,1),0,1)**3); m=hole*ss(.3,.31,r); c=c*(1-m[...,None])+film[...,None]*np.array([1,.8,.85])*m[...,None]
    m=ss(.2,.195,r)[...,None]; c=c*(1-m)+np.array(RED)/255*(.6+.6*metal(t,2,.5,1))[...,None]*m
    for k in range(3): a=k*2*math.pi/3; d=np.hypot(x-.12*math.cos(a),y-.12*math.sin(a)); c*=(1-.9*ss(.03,.02,d))[...,None]
    c*=(1-.94*ss(.066,.058,r))[...,None]; c*=(1-.8*np.exp(-((r-.2)/.006)**2))[...,None]; c*=(1-.6*ss(.955,.97,r))[...,None]
    L=lum(c); dk=ht(np.clip((.6-L)*.8,0,.45)*(1-hole),10,25); c=c*(1-.55*dk[...,None])+np.array(BLU)/255*.5*dk[...,None]
    c+=rng.normal(0,.03,(N,N,1)); save(c,al,"public/art/reel.webp",82)
def textures():
    N=420; n=sum(nd.gaussian_filter(rng.normal(size=(N,N)),s,mode="wrap")*s*w for s,w in((.6,1),(1.6,.7),(9,.9))); n=(n-n.mean())/n.std()
    a=np.clip(.034+.022*n,0,.2); fib=Image.new("L",(N,N),0);dr=ImageDraw.Draw(fib)
    for _ in range(70): X,Y=rng.integers(10,N-30,2);th=rng.uniform(0,6.28);l=rng.uniform(5,18);dr.line([(X,Y),(X+l*math.cos(th),Y+l*math.sin(th)*.8),(X+l*1.6*math.cos(th+.5),Y+l*1.6*math.sin(th+.5)*.8)],fill=50)
    a=np.clip(a+np.asarray(fib)/255*.4,0,.3); save(np.ones((N,N,3))*np.array([90,70,50])/255,a,"public/art/paper.webp",40)
    g=rng.random((256,256)); save(np.ones((256,256,3)),np.where(g>.86,.5,0),"public/art/speck.webp",40)
    w,h=720,360; y=np.linspace(0,1,h)[:,None]*np.ones((1,w)); d=ht(y*1.04,15,45,.06); 
    Image.fromarray((np.dstack([np.zeros((h,w,3)),d])*255).astype("uint8"),"RGBA").save("public/art/ht-fade.webp",lossless=True)
    N=640;x,y,r,t=grid(N); d=ht(np.clip(1.05-r*1.12,0,1),17,30,.06); Image.fromarray((np.dstack([np.zeros((N,N,3)),d])*255).astype("uint8"),"RGBA").save("public/art/ht-dot.webp",lossless=True)
    # ink splatter
    N=700; im=Image.new("L",(N*2,N*2),0); dr=ImageDraw.Draw(im); c=N
    pts=[(c+(230+60*rng.normal())*math.cos(a),c+(210+60*rng.normal())*math.sin(a)) for a in np.linspace(0,6.28,40)]; dr.polygon(pts,fill=255)
    for _ in range(170):
        a=rng.uniform(0,6.28); q=230+rng.exponential(150); s=max(3,34*math.exp(-(q-230)/190)*rng.uniform(.3,1.2)); X=c+q*math.cos(a);Y=c+q*math.sin(a); dr.ellipse([X-s,Y-s,X+s,Y+s],fill=255)
        if rng.random()<.3: dr.line([(c,c),(X,Y)],fill=255,width=int(s*.5)+1)
    im=im.filter(ImageFilter.GaussianBlur(9)).point(lambda v:255 if v>118 else 0).resize((N,N),Image.LANCZOS); Image.merge("RGBA",[Image.new("L",(N,N),0)]*3+[im]).save("public/art/splat.webp",lossless=True)
# ---- vector paths
def torn(seed,n=90,amp=10,W=1440,H=40):
    g=np.random.default_rng(seed); b=nd.gaussian_filter1d(g.normal(size=n+1),5)*amp*3+g.normal(size=n+1)*amp*.22; b-=b.mean()
    b2=b+6+np.abs(nd.gaussian_filter1d(g.normal(size=n+1),1.2))*9
    f=lambda a,o:" ".join(f"L{i*W/n:.0f} {o+v:.1f}" for i,v in enumerate(a)); H0=22
    return [f"M0 70{f(b,H0)}L{W} 70Z".replace("M0 70L","M0 70L"),f"M0 70{f(b2,H0)}L{W} 70Z"]
def wordmark():
    from fontTools.ttLib import TTFont; from fontTools.varLib import instancer; from fontTools.pens.svgPathPen import SVGPathPen; from fontTools.pens.transformPen import TransformPen; from fontTools.pens.boundsPen import BoundsPen
    cache={}
    def F(w,g=900):
        if (w,g) not in cache: cache[w,g]=instancer.instantiateVariableFont(TTFont("public/fonts/anybody-latin-standard-normal.woff2"),{"wdth":w,"wght":g})
        return cache[w,g]
    f=TTFont("public/fonts/anybody-latin-standard-normal.woff2"); print([(a.axisTag,a.minValue,a.maxValue) for a in f["fvar"].axes])
    def word(s,ws,x,H,y,skew=0):
        out=[]
        for ch,wd in zip(s,ws):
            f=F(wd); gs=f.getGlyphSet(); g=f.getBestCmap()[ord(ch)]; bp=BoundsPen(gs); gs[g].draw(bp); x0,y0,x1,y1=bp.bounds; k=H/(y1-y0)
            p=SVGPathPen(gs,lambda v:f"{v:.1f}"); gs[g].draw(TransformPen(p,(k,0,-skew*k,-k,x-x0*k,y+y0*k+H))); out.append(p.getCommands()); x+=(x1-x0)*k+H*.07
        return "".join(out),x-H*.07
    # CREATE accelerates wide→narrow, the P is a play button, VISUALS decelerates narrow→wide
    a,x1=word("CREATE",[150,128,108,90,74,60],0,46,27)
    px=x1+13; b,x2=word("VISUALS",[55,62,74,90,108,128,150],px+88,46,27)
    P=f"M{px:.1f} 0H{px+44:.1f}C{px+70:.1f} 0 {px+80:.1f} 15 {px+80:.1f} 34C{px+80:.1f} 54 {px+69:.1f} 68 {px+44:.1f} 68H{px+26:.1f}V100H{px:.1f}ZM{px+25:.1f} 14V54L{px+58:.1f} 34Z"
    return dict(create=a,visuals=b,p=P,w=round(x2,1),h=100,mono="M0 0H44C70 0 80 15 80 34C80 54 69 68 44 68H26V100H0ZM25 14V54L58 34Z")
def shrink():
    for f,w,q in(("lens",620,74),("reel",520,74),("wheel",560,76)):
        p=f"public/art/{f}.webp"; im=Image.open(p); im.resize((w,w),Image.LANCZOS).save(p,quality=q,method=6)
if __name__=="__main__":
    import sys
    photos()
    if 'photos' in sys.argv: sys.exit()
    lens(); wheel(); reel(); textures(); shrink()
    json.dump(dict(wordmark=wordmark(),torn=[torn(i) for i in range(4)]),open("src/art/paths.json","w"))
