# harfler.js -> Kertmen.woff / Kertmen.otf
import json,subprocess,sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.reverseContourPen import ReverseContourPen
from fontTools.svgLib.path import parse_path
g=json.loads(subprocess.check_output(['node','harfler.js'])); K=700/128; SB=4*K
names={c:'u%04X'%ord(c) for c in g}; cs={}; mt={}; cmap={}
def dr(pen,o,rev=False):
    d,w=(o['d'],o['ters']) if isinstance(o,dict) else (o,None)
    t=(K,0,0,-K,SB,700) if w is None else (-K,0,0,K,SB+w*K,0)
    p=TransformPen(pen,t); parse_path(d,ReverseContourPen(p) if rev else p)
for c,v in g.items():
    w=round(v['w']*K+2*SB); pen=T2CharStringPen(w,None)
    for o in v['out']: dr(pen,o)
    for o in v['hole']: dr(pen,o,True)
    cs[names[c]]=pen.getCharString(); mt[names[c]]=(w,round(SB)); cmap[ord(c)]=names[c]
for a,b in (('i','I'),('ı','I')): cmap[ord(a)]=names[b]
for c in 'abcdefghjklmnopqrstuvwxyzçğöşüâ':
    U=c.upper()
    if U in names: cmap[ord(c)]=names[U]
for n,w in (('.notdef',300),('space',190)):
    p=T2CharStringPen(w,None); cs[n]=p.getCharString(); mt[n]=(w,0)
cmap[32]='space'; cmap[0xa0]='space'
order=['.notdef','space']+[names[c] for c in g]
order=list(dict.fromkeys(order))
fb=FontBuilder(1000,isTTF=False); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap)
fb.setupCFF('Kertmen-Black',{'FullName':'Kertmen Black'},{n:cs[n] for n in order},{})
fb.setupHorizontalMetrics({n:mt[n] for n in order}); fb.setupHorizontalHeader(ascent=900,descent=-220)
fb.setupNameTable({'familyName':'Kertmen','styleName':'Black','uniqueFontIdentifier':'Kertmen-Black','fullName':'Kertmen Black','psName':'Kertmen-Black','version':'Version 1.0'})
fb.setupOS2(sTypoAscender=900,sTypoDescender=-220,usWinAscent=940,usWinDescent=230,sCapHeight=700,usWeightClass=900); fb.setupPost()
fb.save('Kertmen.otf'); fb.font.flavor='woff'; fb.font.save('../site/assets/kertmen.woff')
