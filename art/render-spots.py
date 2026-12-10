"""Original 1× pixel paintings for the five DEEP CUT drop sites.
Run with Pillow 11+: python art/render-spots.py
"""
from math import sin, cos, pi
from pathlib import Path
from random import Random
from PIL import Image, ImageDraw

W,H=500,536
OUT=Path(__file__).resolve().parent.parent
def rgb(v): return tuple(bytes.fromhex(v.lstrip("#")))
def mix(a,b,t): return tuple(round(x+(y-x)*t) for x,y in zip(a,b))
def wave(x): return 25+round(sin(x*.056)*2 + sin(x*.016)*5)

class Painting:
    def __init__(self,key,sea,gloom,fog,seed):
        self.key=key
        self.r=Random(seed)
        self.sea,self.gloom,self.fog=map(rgb,(sea,gloom,fog))
        self.im=Image.new("RGB",(W,H)); self.d=ImageDraw.Draw(self.im)
        for y in range(H):
            t=min(y/H,1)**.78
            self.d.line((0,y,W,y),mix(self.sea,self.gloom,t))
        for layer in range(3):
            c=mix(self.sea,self.gloom,.16+layer*.09)
            for x in range(-50,W,110):
                a=x+self.r.randint(-14,38)
                self.d.polygon([(a,0),(a+22,0),(a+78,148+layer*47),(a+65,143+layer*47)],c)
        for _ in range(1060):
            x=self.r.randrange(W); y=self.r.randrange(27,H); width=self.r.randint(1,11)
            base=mix(self.sea,self.gloom,(y/H)**.78)
            self.d.rectangle((x,y,x+width-1,y+self.r.choice((0,0,1))),mix(base,self.fog,self.r.uniform(.045,.26)))
        for x in range(W):
            y=wave(x)
            h=rgb("9fdfdf")
            self.d.line((x,y,x,y+1),mix(self.sea,h,.68))
            self.d.point((x,y+3),mix(self.sea,h,.35))

    def rect(self,x,y,w,h,c):
        if w>0 and h>0: self.d.rectangle((round(x),round(y),round(x+w-1),round(y+h-1)),rgb(c) if isinstance(c,str) else c)

    def ragged(self,pts,fill):
        self.d.polygon([(round(x),round(y)) for x,y in pts], rgb(fill) if isinstance(fill,str) else fill)

    def columns(self,base,tones,dist):
        for x,w,y in base:
            cap=y
            for b in range(0,w,4):
                if b%12==0: cap+=self.r.choice((-7,-4,3,7))
                col=rgb(self.r.choice(tones))
                self.rect(x+b,cap,min(4,w-b),dist-cap,col)
                if self.r.random()<.66:self.rect(x+b,cap,4,2,mix(col,self.fog,.25))

    def coral(self,x,y,height,tones,fan=False):
        shade,mid,high=tones
        self.rect(x-4,y-height,8,height,shade)
        self.rect(x-2,y-height,4,height,mid)
        for k in range(9 if fan else 6):
            yy=y-round(height*(.18+self.r.random()*.64)); way=1 if k%2 else -1
            reach=self.r.randint(8,27) if fan else self.r.randint(4,17)
            for step in range(4):
                xx=x+way*round((step+1)*reach/4)
                st=yy-step*self.r.randint(4,8)
                self.rect(xx-3,st-4,7,9,shade)
                self.rect(min(x,xx),st,abs(x-xx)+2,4,mid)
                if step>1:self.rect(xx,st-4,3,2,high)
            self.rect(xx-2,st-7,5,4,high)
        self.rect(x-2,y-height-3,4,6,high)

    def kelp(self,x,y,height,tones,phase):
        shadow,mid,light=tones
        for j in range(height):
            yy=y-j; xx=x+round(sin(j*.046+phase)*(3+j*.063))
            self.rect(xx,yy,3,1,shadow);self.rect(xx+2,yy,1,1,mid)
            if j%12==0 and j<height-5:
                way=1 if j%24==0 else -1
                length=self.r.randint(7,22)
                for k in range(length):
                    leaf_y=yy-round(k*.34+sin(k*.31)*2)
                    self.rect(xx+k*way,leaf_y,2,2+(k%5==1),mid if k>2 else shadow)
                    if k%3==0:self.rect(xx+k*way,leaf_y,2,1,light)

    def silt(self,area,colors,n=220):
        x1,y1,x2,y2=area
        for _ in range(n):
            x=self.r.randrange(x1,x2);y=self.r.randrange(y1,y2)
            self.rect(x,y,self.r.randint(1,6),self.r.choice((1,1,2)),self.r.choice(colors))

    def save(self):
        # Fade unmoving pigment at the tail into the existing, deeper panorama.
        alpha=Image.new("L",(W,H),255); mask=ImageDraw.Draw(alpha)
        for y in range(390,H):
            v=round(255*(1-(y-390)/(H-390)))
            mask.line((0,y,W,y),v)
        self.im.putalpha(alpha)
        self.im.save(OUT/f"spot-{self.key}.webp",lossless=True,method=6)

a=Painting("coral","289cac","101e4c","acb4cb",117)
a.columns([(-6,116,172),(92,52,232),(349,55,216),(390,124,159)],
          ["24526e","2a617a","1f4966"],342)
a.columns([(-8,72,232),(428,80,219),(83,27,269),(360,53,277)],["233746","32445d","47556d"],383)
for x,y,h in [(25,249,85),(49,267,59),(86,290,51),(172,303,63),(212,318,32),(294,301,50),(346,286,67),(420,252,95),(462,242,81)]:
    a.coral(x,y,h,a.r.choice([("733954","bd6276","ec9384"),("655375","9b77a4","d39ab0"),("87574f","c68e73","e5b68f")]),True)
a.silt((40,287,460,340),["46526b","3a5570","677585"],123)
a.save()

a=Painting("kelp","4fa586","102b42","b6d2a4",67)
a.columns([(-6,136,221),(380,128,191),(148,91,251),(257,81,250)],
          ["34655e","3f7664","306567"],376)
for x,y,h in [(24,309,212),(53,297,224),(77,335,187),(119,309,197),(153,346,146),(184,331,111),(257,360,122),(289,348,99),(315,326,173),(349,331,190),(403,323,241),(436,297,216),(475,308,236)]:
    a.kelp(x,y,h,a.r.choice([("1d4b52","3c7c53","63a66b"),("2c5050","567e54","91a364"),("30594d","4b9865","80b36c")]),x*.42)
a.silt((0,302,500,394),["2c5a57","234748","5a7a5e"],123)
a.save()

a=Painting("wreck","327c99","111e37","abc6c5",306)
a.columns([(-8,163,227),(347,166,251),(152,203,288)],["284d65","34596b","315469"],410)
# Deck and hull silhouette for an old coastal freighter. Edge and outline are stepped.
a.ragged([(48,171),(84,171),(84,177),(130,177),(130,184),(365,184),(365,176),(421,176),(421,162),
          (471,162),(471,171),(454,171),(454,193),(439,193),(439,208),(416,208),(416,221),(376,221),
          (376,234),(120,234),(120,226),(96,226),(96,218),(77,218),(77,204),(60,204),(60,188),(48,188)],
         "203443")
a.ragged([(65,177),(154,188),(384,188),(437,169),(456,169),(424,213),(374,226),(117,228),(85,209)],"456371")
a.ragged([(84,204),(424,203),(402,216),(374,226),(117,228)],"765451")
a.rect(89,199,337,3,"a88063")
a.rect(123,185,249,2,"8b9090")
a.rect(191,147,84,38,"294858");a.rect(194,145,78,3,"91a9a2")
a.rect(209,132,48,15,"46616a");a.rect(206,130,54,3,"8ba5a0")
for x in [198,218,238,258]:
    a.rect(x,153,13,12,"172c43");a.rect(x+2,153,9,2,"79b0af")
for x in range(130,386,34):
    a.rect(x,190,7,6,"21394d");a.rect(x,190,7,1,"8ab0b3")
for x in range(109,390,19):
    a.rect(x,178,1,9,"a6ad94")
a.rect(109,178,270,1,"759493")
a.rect(237,84,4,48,"728c91");a.rect(216,104,43,2,"769798");a.rect(240,81,9,2,"9db4b1")
a.rect(169,152,8,33,"4e6067");a.rect(165,152,16,3,"a18166");a.rect(165,161,13,2,"79635e")
a.silt((67,202,427,224),["6f685c","8a7160","536b6b"],65)
for x,y,h in [(35,265,54),(85,263,66),(134,283,48),(376,269,68),(429,278,85),(466,266,77)]:
    a.kelp(x,y,h,("233c46","435f5a","668174"),x*.5)
a.save()

a=Painting("basalt","547caa","202344","c5b7df",71)
a.columns([(-12,135,105),(114,42,158),(342,54,149),(379,75,118),(437,78,78)],
          ["394669","424b70","333e5e"],370)
for x,y,w,h in [(160,127,33,210),(302,103,34,245),(-16,61,97,286),(66,105,73,230),(114,152,47,193),(353,138,53,188),(398,84,70,230),(461,49,60,283)]:
    a.ragged([(x,y+20),(x+18,y),(x+w-15,y),(x+w,y+15),(x+w,y+h),(x,y+h)],"242e53")
    a.ragged([(x+7,y+24),(x+20,y+6),(x+w-17,y+6),(x+w-4,y+17),(x+w-4,y+h),(x+7,y+h)],"343f64")
    for c in range(x+12,x+w-5,10):
        a.rect(c,y+25+a.r.randint(-8,10),2,h-27,a.r.choice(["59647f","4b5778","404b73"]))
    for _ in range(42):
        yy=a.r.randint(y+23,y+h-4)
        a.rect(a.r.randint(x+6,x+w-8),yy,a.r.randint(2,7),1,a.r.choice(["637089","293658","4b5574"]))
for x,y,w,h in [(70,290,20,40),(145,267,38,47),(208,325,42,55),(258,307,28,66),(308,301,27,54),(377,287,43,54)]:
    a.ragged([(x,y+17),(x+12,y),(x+w-9,y),(x+w,y+18),(x+w,y+h),(x,y+h)],"34395c")
    a.rect(x+11,y+4,10,3,"c78f6c");a.rect(x+16,y+7,3,10,"d5a881")
    for k in range(7):
        a.rect(x+round(sin(k*1.46)*7)+14,y-10-k*6,7-k,3,"8ba1b7")
a.silt((60,322,430,409),["414e6d","5b6681","6b5871"],189)
a.save()

a=Painting("ice","459fbe","183954","b2eff7",53)
for layer,(colors,lo) in enumerate([(["497c9e","5187a5","6194b0"],58),(["7facbd","8fc0cb","9cd0d7"],40),(["a0d4db","b5e3dd","d1efe5"],26)]):
    for x in range(-10,W,24-layer*3):
        length=a.r.randint(9,43); d=a.r.randint(-14,16)+lo
        a.ragged([(x,0),(x+30,0),(x+30,d),(x+length//2,d+9),(x+length//3,d+14),(x,d+3)],a.r.choice(colors))
for x,y,w,h in [(18,53,94,83),(143,52,108,58),(248,54,74,89),(337,48,77,70),(430,49,95,108)]:
    a.ragged([(x,y),(x+w,y),(x+w-8,y+12),(x+w-29,y+32),(x+w//2,y+h),(x+w//2-10,y+h-6),(x+9,y+29)],"78b3c8")
    a.ragged([(x+6,y),(x+w-12,y),(x+w-39,y+36),(x+w//2-5,y+h-6),(x+w//3,y+42)],"a4d5dc")
    a.rect(x+14,y+3,w-32,3,"cbebe8")
    a.rect(x+w//2-3,y+19,3,15,"c2e6e5")
a.columns([(-9,92,230),(375,124,213),(126,43,274),(296,57,286)],["294f6b","335c77","3c6b7b"],411)
a.silt((0,270,499,381),["416b84","5e8294","537f99"],155)
a.save()
