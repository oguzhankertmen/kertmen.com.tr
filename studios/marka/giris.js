// Giriş: kertenkele tırmanır, simidi yutar, KERTMEN STUDIOS açılır. Sonra dokunulan yerden simit atılır.
(function(){
var box=document.querySelector('.kapi');if(!box)return;
var C=document.createElement('canvas'),X=C.getContext('2d');C.setAttribute('aria-hidden','true');box.insertBefore(C,box.firstChild);
var gek=GEK.gek,TOP=GEK.TOP,X0=GEK.X0,D=SIMIT.D,INK='#2a2440',KREM='#fff6e6',BORDO='#7a1a35',GR='#a5d85a';
var cl=function(t){return Math.min(1,Math.max(0,t))},io=function(t){t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},out=function(t){return 1-Math.pow(1-cl(t),3)};
var wob=function(t,t0,A,k,w){return t<t0?0:A*Math.exp(-k*(t-t0))*Math.sin(w*(t-t0))},spring=function(d,k,w){return d<=0?0:1-Math.exp(-k*d)*Math.cos(w*d)};
var RUN=.50,TONG=.80,CATCH=.88,BACK=.99,BELLY=1.24,CR=1.30,LEAP=1.38,LAND=1.70,PV=236,seam=128;
var L=YZ.map(function(l){return{x:l[0],y:l[1],k:l[2],i:l[3],p:new Path2D(l[4])}});
var W,H,K,S0,x0,y0,GX,GY,cx,cy,dpr,still=matchMedia('(prefers-reduced-motion:reduce)').matches,t=still?9:0,son=0,on=true,sayi=0,atis=[],ye=null,goz=[0,0],hedef=[0,0],kirp=3.2,tok=0;
var count=box.querySelector('.count');
function boyut(){var r=box.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;C.width=W*dpr;C.height=H*dpr;C.style.width=W+'px';C.style.height=H+'px';
 K=Math.min((W-36)/524,H*.46/372);S0=Math.min(K*1.55,H*.62/352);cx=W/2;cy=H*.47;x0=cx-248*K;y0=cy-141*K;GX=cx;GY=cy+60*K+95*S0;ciz()}
function T(a,b,c,d,e,f){X.setTransform(a*dpr,b*dpr,c*dpr,d*dpr,e*dpr,f*dpr)}
function disk(x,y,r,c,ry){X.fillStyle=c;X.beginPath();X.ellipse(x,y,r,ry===undefined?r:ry,0,0,7);X.fill()}
function simit(x,y,r,a,sx,sy){T(r*(sx||1),0,0,r*(sy||1),x,y);disk(0,0,1,INK);disk(0,0,.9,'#8a4a1c');disk(0,-.05,.85,'#d08033');X.save();X.rotate(a||0);X.strokeStyle='#b3642a';X.lineWidth=.09;X.lineCap='round';
 for(var i=0;i<6;i++){X.save();X.rotate(i*Math.PI/3);X.beginPath();X.moveTo(.4,-.12);X.quadraticCurveTo(.62,-.2,.74,-.42);X.stroke();X.restore()}
 for(i=0;i<D.length;i++)disk(D[i][0],D[i][1],.055,'#ffe3a8');X.restore();disk(0,0,.33,INK)}
function ciz(){if(!W)return;T(1,0,0,1,0,0);X.clearRect(0,0,W,H);
 L.forEach(function(l){var p,d;if(l.k<2){d=.02+l.i*.055+(l.k?.03:0);p=spring(t-LAND-d,13,21)}else p=spring(t-LAND-.24-l.i*.026,15,22);if(p<=0)return;
  T(K,0,0,K*p,x0+l.x*K,y0+(l.k===0?seam*(1-p):l.y)*K);X.fillStyle=l.k<2?KREM:BORDO;X.fill(l.p,'evenodd')});
 var u=cl((t-LEAP)/(LAND-LEAP)),e=io(u),q=cl(t/RUN),bx=GX+(x0+X0*K-GX)*e,s=S0+(K-S0)*e,by=GY+(y0+PV*K-GY)*e-Math.sin(u*Math.PI)*150*K+(1-q)*H*1.05;
 var poz=t<RUN?0:Math.min(1,spring(t-RUN,20,14)),faz=-Math.min(t,RUN)*34,f=ye?ye.t:-1;
 var sy=1-wob(t,RUN,.12,12,26)-wob(t,BACK,.10,13,28)+wob(t,BELLY,.05,14,30)-wob(t,LAND,.2,11,26);
 sy-=.12*Math.sin(cl((t-CR)/(LEAP-CR))*Math.PI/2)*(t<LEAP?1:0);if(u>0&&u<1)sy+=.12*Math.sin(cl(u*1.4)*Math.PI)-.12*(1-cl(u/.14));
 if(f>=0)sy+=-wob(f,.19,.08,13,28)+wob(f,.44,.05,14,30);
 var sx=1+(1-sy)*.6,yut=t>BACK&&t<BELLY?(t-BACK)/(BELLY-BACK):f>.19&&f<.44?(f-.19)/.25:-1;
 var sal=wob(t,RUN+.05,26,6,17)+wob(t,LAND,34,5,15)+(t>3?Math.sin(t*1.7)*5:0)+(f>=0?wob(f,.44,20,6,16):0),G=gek({poz:poz,faz:faz,yut:yut,sal:sal});
 var ay=function(a,b){return[bx+(a-X0)*s*sx,by+(b-PV)*s*sy]},Lg=ye?ye.L:70,uz=t<TONG?0:t<CATCH?out((t-TONG)/(CATCH-TONG)):t<BACK?1-Math.pow(cl((t-CATCH-.02)/(BACK-CATCH-.02)),1.6):0;
 if(f>=0)uz=f<.07?out(f/.07):f<.19?1-Math.pow(cl((f-.08)/.11),1.6):0;
 var SR=43*K,ag=ay(G.bas[0],G.bas[1]+8),uc=ay(G.bas[0],G.bas[1]-Lg*uz);
 atis.forEach(function(a){simit(a.x,a.y,a.r,a.a)});
 if(uz>.01){T(1,0,0,1,0,0);X.strokeStyle='#e8604c';X.lineWidth=11*s;X.lineCap='round';X.beginPath();X.moveTo(ag[0],ag[1]);X.lineTo(uc[0],uc[1]);X.stroke()}
 if(t<CATCH){var yb=ay(G.bas[0],G.bas[1]-70)[1]-SR*.7,y=cy,a=0,ax=1,b=1;if(t<.2){b=1-.22*Math.sin(cl((t-.08)/.12)*Math.PI/2);ax=1+(1-b)*.7;y=cy+SR*(1-b)}else{var v=(t-.2)/(CATCH-.2);y=cy+(yb-cy)*v-4*Math.min(300*K,cy*.55)*v*(1-v);a=v*7}simit(GX,y,SR,a,ax,b)}
 else if(uz>.01&&(t<BACK||(f>=.07&&f<.19))){var r0=ye?ye.r:SR;simit(uc[0],uc[1]-r0*.7*uz,r0*(1-.42*(1-uz)),7+2*(1-uz))}
 T(s*sx,0,0,s*sy,bx-X0*s*sx,by-PV*s*sy);X.fillStyle=GR;G.d.forEach(function(d){X.fill(new Path2D(d))});
 var kir=function(a,b,z){return z>a&&z<b?Math.abs(Math.cos((z-a)/(b-a)*Math.PI)):1},bl=Math.min(kir(BACK-.02,BACK+.16,t),kir(kirp,kirp+.15,t),f>=0?kir(.17,.34,f):1),bak=t<CATCH&&t>.3,buy=bak||atis.length?1.4:1;
 G.goz.forEach(function(g){disk(g.x,g.y,17,GR);disk(g.x,g.y,11.3,KREM,11.3*Math.max(.12,bl));if(bl>.3)disk(g.x+(bak?0:goz[0]*4),g.y+(bak?-3.2:goz[1]*3.2),3.7*buy,INK,8.3*bl*(1-Math.abs(goz[1])*.14))});
 var n=spring(t-BELLY,14,20);if(n>.01){var z=ay(X0,TOP.y);simit(z[0],z[1],(22+Math.min(tok,8)*.7)*s*n*(1+(f>=0?wob(f,.44,.3,12,24):0)),e*Math.PI*2)}}
function at(px,py){if(t<2.1)return;if(atis.length>4)return;var hx=x0+X0*K,hy=y0+(-34-64)*K,r=30*K;atis.push({x:px,y:py,px:px,py:py,hx:hx,hy:Math.max(r+4,hy-r*.7),r:r,a:0,t:0});box.classList.add('oynandi')}
function adim(d){t+=d;if(t>kirp+.2)kirp=t+2+Math.random()*3;
 if(ye){ye.t+=d;if(ye.t>.9)ye=null}
 atis=atis.filter(function(a){a.t+=d/.5;var v=cl(a.t);a.x=a.px+(a.hx-a.px)*v;a.y=a.py+(a.hy-a.py)*v-4*Math.min(90*K,Math.max(20,a.hy*.8))*v*(1-v);a.a=v*8;
  if(v>=1&&(!ye||ye.t>.5)){ye={t:0,r:a.r,L:(y0-34*K-a.hy-a.r*.7)/K>10?(y0-34*K-a.hy-a.r*.7)/K:10};sayi++;tok++;if(count)count.textContent=sayi;return false}return true});
 var h=atis.length?[atis[0].x,atis[0].y]:hedef;if(h[0]||h[1]){var dx=h[0]-(x0+X0*K),dy=h[1]-y0,m=Math.hypot(dx,dy)||1,g=Math.min(1,m/(80*K));goz[0]+=(dx/m*g-goz[0])*Math.min(1,d*14);goz[1]+=(dy/m*g-goz[1])*Math.min(1,d*14)}}
function dongu(n){requestAnimationFrame(dongu);var d=Math.min(.04,(n-son)/1000);son=n;if(!on||document.hidden)return;if(still&&!atis.length&&!ye)return;adim(d);ciz()}
box.addEventListener('pointermove',function(e){var r=box.getBoundingClientRect();hedef=[e.clientX-r.left,e.clientY-r.top]});
box.addEventListener('click',function(e){if(e.target.closest('a,.lang'))return;var r=box.getBoundingClientRect(),b=e.target.closest('.at');at(b&&!e.clientX?W/2:e.clientX-r.left,b&&!e.clientX?H*.9:e.clientY-r.top)});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(box);
addEventListener('resize',boyut);boyut();window.KERTMEN={t:function(v){t=v;ciz()}};requestAnimationFrame(function(n){son=n;dongu(n)});
})();
