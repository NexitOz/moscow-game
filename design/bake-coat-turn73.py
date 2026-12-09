#!/usr/bin/env python3
"""Bake the original game's two coat textures into registered yaw charts.

Input: 0.72 Upper59's clean front and rear core, extracted from original art;
no generated clothing swap and no foreign art. Separate sleeves are kept in JS.
"""
from pathlib import Path
import math
import sys
import numpy as np
from PIL import Image, ImageDraw

source, dest = map(Path, sys.argv[1:3])
dest.mkdir(parents=True, exist_ok=True)
FRAMES = 37
COLUMNS = 7
GUTTER = 2
CALIBRATIONS = {
    # Contiguous areas of the worn front coat below the pocket, not a quilt tile.
    'coated': (30, 222, 63, 259),
    'bodycoat': (31, 220, 74, 261),
}

def clamp(v, lo=0.0, hi=1.0):
    return min(hi, max(lo, v))

def ease(v):
    u = clamp(v)
    return u*u*(3-2*u)

def row_bounds(p, width):
    out = []
    for row in p:
        x = np.where(row[:, 3] > 28)[0]
        out.append((int(x[0]), int(x[-1])) if len(x) > 1 else None)
    return out

def chart_back(front, old, crop):
    w, h = front.size
    f = np.array(front)
    original_back = np.array(old)
    bounds = row_bounds(f, w)
    tex = front.crop(crop).convert('RGB').resize((w, h - 44), Image.Resampling.BICUBIC)
    cloth = np.array(tex).astype(float)
    rr = np.linspace(-1., 1., w)[None, :]
    yy = np.linspace(0., 1., h-44)[:, None]
    # The curved garment is darker at the sides and becomes slightly darker
    # towards the split hem; large folds continue down the same cloth panel.
    shade = .86 + .15*np.exp(-((rr+.22)/.67)**2) - .10*abs(rr)**1.8
    fold = -.15*np.exp(-((rr-.17+.09*yy)/(.055+.12*yy))**2)*yy
    fold += -.07*np.exp(-((rr+.52-.18*yy)/.12)**2)*yy
    colour = np.clip(cloth*(shade + fold)[..., None], 0, 255).astype(np.uint8)
    back = original_back.copy()
    # Register the rear crown to the same vertical anchor as the front.
    # Without this, the nose/hair becomes a separate island above the head
    # during the short interval when the forehead is just leaving view.
    old_head = old.crop((0, 7, w, 62)).resize((w, 62), Image.Resampling.BICUBIC)
    back[:62] = np.array(old_head)
    for y in range(44, h):
        if not bounds[y]:
            continue
        lo, hi = bounds[y]
        yfade = ease((y-45)/17)
        if yfade <= 0.0:
            continue
        # The back is a continuous coat, not the opening/pocket in the front.
        c = (lo + hi)/2
        # Chest asymmetry is legitimate on the source but not at the nape/spine.
        middle = c*(1-.38*yfade) + (w-1)*.5*.38*yfade
        half = (hi-lo)*(.485+.030*ease((y-122)/76))
        x = np.arange(w)
        a = np.clip(np.minimum(x-(middle-half)+.8, middle+half-x+.8), 0, 1)
        if y < 59:
            a = (1-yfade)*original_back[y,:,3]/255 + yfade*a
        back[y,:,:3] = np.round((1-yfade)*original_back[y,:,:3]+yfade*colour[y-44])
        back[y,:,3] = np.round(255*a)
    im = Image.fromarray(back, 'RGBA')
    # One curved collar and yoke, one back seam, two long fabric folds.
    detail = Image.new('RGBA', (w*3, h*3))
    d = ImageDraw.Draw(detail)
    P = lambda points: [(int(x*w*3), int(y*h*3)) for x,y in points]
    d.polygon(P([(.32,.204),(.42,.184),(.50,.197),(.60,.187),(.68,.179),(.76,.220),(.68,.252),(.45,.247),(.34,.226)]), fill=(40,34,27,105))
    d.line(P([(.39,.202),(.46,.19),(.54,.202),(.64,.193),(.73,.215)]), fill=(157,123,83,99), width=3)
    d.line(P([(.23,.248),(.36,.272),(.49,.287),(.63,.286),(.76,.270),(.85,.244)]), fill=(27,22,18,145), width=4)
    d.line(P([(.25,.255),(.37,.278),(.50,.291),(.65,.291),(.76,.274)]), fill=(167,136,97,62), width=3)
    d.line(P([(.49,.291),(.50,.402),(.49,.565),(.495,.71),(.476,.865),(.467,.997)]), fill=(25,21,17,144), width=4)
    d.line(P([(.51,.303),(.51,.508),(.515,.667),(.498,.848),(.488,.995)]), fill=(173,140,99,69), width=2)
    d.line(P([(.36,.503),(.34,.663),(.303,.788),(.284,.963)]), fill=(39,31,24,52), width=5)
    d.line(P([(.66,.546),(.668,.714),(.702,.864),(.722,.988)]), fill=(22,19,15,67), width=5)
    detail = detail.resize((w,h),Image.Resampling.LANCZOS)
    tex = Image.alpha_composite(im, detail)
    tex.putalpha(im.getchannel('A'))
    return tex

def sample_chart(front, rear, yaw):
    fa, ra = np.array(front).astype(float), np.array(rear).astype(float)
    h,w,_ = fa.shape
    fb,rb = row_bounds(fa,w),row_bounds(ra,w)
    v=math.cos(yaw)
    # Exact original cloth cut when presenting the open front view.
    if v>=.65:
        return front
    if v<=-.975:
        return rear
    result = np.zeros_like(fa)
    qx = np.arange(w)
    for y in range(h):
        f, r = fb[y], rb[y]
        if not(f or r):
            continue
        yw = y/340
        head = 1-ease((yw-.129)/.095)
        # Exposed strip of front cloth rotates out past the silhouette as the
        # near flank turns. Face occludes a little earlier than the lapel.
        vf = ease((v+.61)/1.26)
        hv = ease((v+.42)/1.07)
        portion = (1-head)*vf + head*hv
        q = (1-portion)
        f = f or r
        r = r or f
        fl,fr=f; rl,rr=r
        origin = (fl+fr)*.5*portion+(rl+rr)*.5*q
        half = ((fr-fl)*portion+(rr-rl)*q)*.5
        profile = math.sqrt(max(0,1-v*v))*ease((.65-v)/.48)*ease((v+1.)/.60)
        # Profile intentionally retains enough shoulder width for sleeve
        # coverage. Same centre and reference height throughout.
        half = max(.5, half*(1-profile*(.07 + .13*head)))
        lo,hi = origin-half,origin+half
        u=np.clip((qx-lo)/(hi-lo),0,1)
        seam = q
        at=(u-seam)
        ufront=np.clip(at/max(.005,portion),0,1)
        urear=np.clip(u/max(.005,q),0,1)
        fx = fl+(fr-fl)*(ufront*(1-.45*q)+.45*q)
        rx = rl+(rr-rl)*(urear*(1-.29*portion))
        a=np.array([np.interp(fx,qx,fa[y,:,j]) for j in range(4)]).T
        b=np.array([np.interp(rx,qx,ra[y,:,j]) for j in range(4)]).T
        # Only the seam is antialiased; face/clothes aren't translucent.
        weight = np.clip(.5+at*max(.5,hi-lo)/2.,0,1) if 0<portion<1 else np.full(w,portion)
        am=a[:,3]*weight; bm=b[:,3]*(1-weight)
        chroma=(a[:,:3]*am[:,None]+b[:,:3]*bm[:,None])/np.maximum(1,am+bm)[:,None]
        coverage=np.clip(np.minimum(qx-lo+.7,hi-qx+.7),0,1)
        result[y,:,:3]=chroma
        result[y,:,3]=(am+bm)*coverage
    return Image.fromarray(np.uint8(np.clip(result,0,255)), 'RGBA')

for key,crop in CALIBRATIONS.items():
    front = Image.open(source/f'{key}-0.png').convert('RGBA')
    old = Image.open(source/f'{key}-1.png').convert('RGBA')
    w,h = front.size
    back = chart_back(front, old, crop)
    cell_w, cell_h = w + GUTTER*2, h + GUTTER*2
    sheet = Image.new('RGBA',(COLUMNS*cell_w,math.ceil(FRAMES/COLUMNS)*cell_h))
    for k in range(FRAMES):
        frame = sample_chart(front,back,math.pi*k/(FRAMES-1))
        # Extrude inside the transparent gutter so bilinear sampling never
        # picks up the adjacent frame's hem at the top of a head.
        border = np.pad(np.array(frame), ((GUTTER,GUTTER),(GUTTER,GUTTER),(0,0)), mode='edge')
        sheet.paste(Image.fromarray(border,'RGBA'),(k%COLUMNS*cell_w,k//COLUMNS*cell_h))
    sheet.save(dest/f'turn73-{key}.webp',lossless=True,method=4,exact=True)
