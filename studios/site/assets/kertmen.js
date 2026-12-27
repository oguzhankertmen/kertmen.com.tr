// KERTMEN: kertenkele K'nin kendisidir. Aynı kod hem duran logoyu hem animasyonu çizer.
(function(g){
const f=n=>+n.toFixed(2),lerp=(a,b,t)=>a+(b-a)*t,rad=d=>d*Math.PI/180;
// orta çizgisi ve kalınlığı verilen şerit, uçları yuvarlak
function serit(P){const n=P.length,L=[],R=[];
 for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;const[x,y,r]=P[i];L.push([x+dy*r,y-dx*r]);R.push([x-dy*r,y+dx*r])}
 const cap=(p,q,s)=>{const an=Math.atan2(q[1]-p[1],q[0]-p[0])+(s?0:Math.PI),o=[];for(let k=0;k<=14;k++){const t=an-Math.PI/2+Math.PI*k/14*1;o.push([p[0]+Math.cos(t)*p[2],p[1]+Math.sin(t)*p[2]])}return o};
 const pts=[...L,...cap(P[n-1],P[n-2],false),...R.reverse(),...cap(P[0],P[1],false)];
 return'M'+pts.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z'}
// Catmull-Rom ile yumuşatma
function yumusat(K,n=10){const o=[];for(let i=0;i<K.length-1;i++){const p0=K[Math.max(0,i-1)],p1=K[i],p2=K[i+1],p3=K[Math.min(K.length-1,i+2)];
 for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push([0,1,2].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t3)))}}
 o.push(K[K.length-1]);return o}
const X0=64;
/* poz 0: koşu, 1: K. faz: koşu dalgası. yut: -1 yok, 0..1 topun gövdedeki yolu */
function gek({poz=1,faz=0,yut=-1,sal=0}={}){
 const w=y=>Math.sin(y/300*Math.PI*2.2-faz)*15*(1-poz),sx=y=>X0+w(y);
 const sis=(y)=>yut<0||yut>1?0:13*Math.exp(-Math.pow((y-lerp(0,TOP.y,yut))/22,2));
 const kuyruk=poz>=1?[[63,240,21.5],[63,270,16.5+0],[77,298+sal*.2,13.5],[106,311+sal*.5,10.8],[138,306+sal*.85,8],[160,291+sal,5.2]]:[[sx(236),236,21],[sx(268)+lerp(0,-2,poz),268,16.5],[lerp(sx(300),74,poz),298,13],[lerp(sx(330),104,poz),lerp(328,311,poz),10.5],[lerp(sx(356),138,poz),lerp(354,306,poz),8],[lerp(sx(380),160,poz),lerp(378,292,poz),5]];
 const om=[[sx(40),40,22],[sx(62),62,27],[sx(90),90,31],[sx(134),134,30],[sx(178),178,30],[sx(210),210,26.5]].map(p=>[p[0],p[1],p[2]+sis(p[1])]);
 const parts=[serit(yumusat([...om,...kuyruk]))];
 {const x=sx(8),b=sis(10)*.5,p=(a,c)=>f(x+a)+' '+c;parts.push(`M${p(0,-38)}C${p(17,-38)} ${p(25+b,-22)} ${p(31+b,-2)}C${p(37+b,20)} ${p(29,46)} ${p(20,58)}L${p(-20,58)}C${p(-29,46)} ${p(-37-b,20)} ${p(-31-b,-2)}C${p(-25-b,-22)} ${p(-17,-38)} ${p(0,-38)}Z`)}
 const s=Math.sin(faz*1);
 const bacak=(A,B,C,r1,r2,pr,tr,tl)=>{const a=Math.atan2(C[1]-B[1],C[0]-B[0]);parts.push(serit(yumusat([[...A,r1],[...B,(r1+r2)/2],[...C,r2]],12)));
  parts.push(serit([[C[0]-.01,C[1],pr],[C[0],C[1],pr]]));
  for(const d of[-78,-27,27,78]){const u=a+rad(d),e=[C[0]+Math.cos(u)*tl,C[1]+Math.sin(u)*tl],m=[C[0]+Math.cos(u)*tl*.55,C[1]+Math.sin(u)*tl*.55];parts.push(serit([[C[0],C[1],tr*.8],[m[0],m[1],tr*.72],[e[0],e[1],tr]]))}};
 const P=(a,b)=>[lerp(a[0],b[0],poz),lerp(a[1],b[1],poz)];
 bacak(P([sx(84),84],[72,126]),P([sx(84)+44,72+s*16],[112,86]),P([sx(84)+58,40+s*34],[156,42]),21,17,18,8.6,27);
 bacak(P([sx(190),190],[72,140]),P([sx(190)+42,204-s*16],[112,180]),P([sx(190)+58,236-s*34],[156,224]),21,17,18,8.6,27);
 bacak(P([sx(84),84],[52,88]),P([sx(84)-44,72-s*16],[22,80]),P([sx(84)-58,40-s*34],[9,60]),17,12.5,13,6.6,20);
 bacak(P([sx(190),190],[52,184]),P([sx(190)-42,204+s*16],[22,194]),P([sx(190)-58,236+s*34],[9,214]),17,12.5,13,6.6,20);
 return{d:parts,goz:[-1,1].map(k=>({x:sx(8)+k*27,y:4})),bas:[sx(8),-34],sx}}
const TOP={x:X0,y:134,r:15,yuva:20.5};
g.GEK={gek,TOP,X0,serit,yumusat};
})(typeof window==='undefined'?module.exports:window);

(function(g){ // oyundaki simidin vektörü, merkez 0,0 yarıçap 1
const D=[[-.62,-.35],[-.3,-.66],[.12,-.72],[.5,-.5],[.7,-.08],[.6,.36],[.28,.62],[-.16,.66],[-.52,.42],[-.72,.02],[-.38,-.3],[.3,-.36],[.44,.14],[-.02,.46],[-.42,.12]];
g.SIMIT={D,svg:(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})"><circle r="1" fill="#2a2440"/><circle r=".9" fill="#8a4a1c"/><circle cy="-.05" r=".85" fill="#d08033"/><g fill="none" stroke="#b3642a" stroke-width=".09" stroke-linecap="round">${[0,1,2,3,4,5].map(i=>`<path transform="rotate(${i*60})" d="M.4 -.12Q.62 -.2 .74 -.42"/>`).join('')}</g><circle r=".36" fill="#2a2440"/>${D.map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".055" fill="#ffe3a8"/>`).join('')}</g>`};
})(typeof window==='undefined'?module.exports:window);

window.YZ=[[200,0,0,0,"M9 0H75Q84 0 84 9V25.33Q84 29.33 80 29.33H50A10 10 0 0 0 50 49.33H80Q84 49.33 84 53.33V74.67Q84 78.67 80 78.67H50A10 10 0 0 0 50 98.67H80Q84 98.67 84 102.67V119Q84 128 75 128H9Q0 128 0 119V9Q0 0 9 0Z"],[292,0,0,1,"M9 0H60A46 46 0 0 1 106 46V48Q106 63 95 70Q106 77 106 90V119Q106 128 97 128H71.5Q67.5 128 67.5 124V102.5A14.5 14.5 0 0 0 38.5 102.5V124Q38.5 128 34.5 128H9Q0 128 0 119V9Q0 0 9 0ZM48.62 27.5H61.62A12.5 12.5 0 0 1 74.12 40V40A12.5 12.5 0 0 1 61.62 52.5H48.62A12.5 12.5 0 0 1 36.12 40V40A12.5 12.5 0 0 1 48.62 27.5Z"],[406,0,0,2,"M9 0H93Q102 0 102 9V35Q102 44 93 44H76.5Q72.5 44 72.5 48V119Q72.5 128 63.5 128H38.5Q29.5 128 29.5 119V48Q29.5 44 25.5 44H9Q0 44 0 35V9Q0 0 9 0Z"],[200,136,1,0,"M9 0H41L63 44L85 0H117Q126 0 126 9V119Q126 128 117 128H99Q95 128 95 124V78.5A8.5 8.5 0 0 0 78 78.5V124Q78 128 74 128H52Q48 128 48 124V78.5A8.5 8.5 0 0 0 31 78.5V124Q31 128 27 128H9Q0 128 0 119V9Q0 0 9 0Z"],[334,136,1,1,"M9 0H67Q76 0 76 9V25.33Q76 29.33 72 29.33H47A10 10 0 0 0 47 49.33H72Q76 49.33 76 53.33V74.67Q76 78.67 72 78.67H47A10 10 0 0 0 47 98.67H72Q76 98.67 76 102.67V119Q76 128 67 128H9Q0 128 0 119V9Q0 0 9 0Z"],[418,136,1,2,"M9 0H38L61 80V4Q61 0 65 0H81Q90 0 90 9V119Q90 128 81 128H52L29 48V124Q29 128 25 128H9Q0 128 0 119V9Q0 0 9 0Z"],[200,280,2,0,"M12 0H18A12 12 0 0 1 29.68 9.24H16A3 3 0 0 0 16 15.24H18A12 12 0 0 1 30 22V22A12 12 0 0 1 18 34H12A12 12 0 0 1 0.32 24.76H14A3 3 0 0 0 14 18.76H12A12 12 0 0 1 0 12V12A12 12 0 0 1 12 0Z"],[248.67,280,2,1,"M3 0H26Q29 0 29 3V8.5Q29 11.5 26 11.5H24.75Q20.75 11.5 20.75 15.5V31Q20.75 34 17.75 34H11.25Q8.25 34 8.25 31V15.5Q8.25 11.5 4.25 11.5H3Q0 11.5 0 8.5V3Q0 0 3 0Z"],[296.33,280,2,2,"M3 0H9Q10.5 0 10.5 1.5V17A5 5 0 0 0 20.5 17V1.5Q20.5 0 22 0H28Q31 0 31 3V22A12 12 0 0 1 19 34H12A12 12 0 0 1 0 22V3Q0 0 3 0Z"],[346,280,2,3,"M3 0H17A14 14 0 0 1 31 14V20A14 14 0 0 1 17 34H3Q0 34 0 31V3Q0 0 3 0ZM15.5 10.5H15.5A4 4 0 0 1 19.5 14.5V19.5A4 4 0 0 1 15.5 23.5H15.5A4 4 0 0 1 11.5 19.5V14.5A4 4 0 0 1 15.5 10.5Z"],[395.67,280,2,4,"M3 0H9Q12 0 12 3V31Q12 34 9 34H3Q0 34 0 31V3Q0 0 3 0Z"],[426.33,280,2,5,"M15 0H18A15 15 0 0 1 33 15V19A15 15 0 0 1 18 34H15A15 15 0 0 1 0 19V15A15 15 0 0 1 15 0ZM16.5 12.25H16.5A4.75 4.75 0 0 1 21.25 17V17A4.75 4.75 0 0 1 16.5 21.75H16.5A4.75 4.75 0 0 1 11.75 17V17A4.75 4.75 0 0 1 16.5 12.25Z"],[478,280,2,6,"M12 0H18A12 12 0 0 1 29.68 9.24H16A3 3 0 0 0 16 15.24H18A12 12 0 0 1 30 22V22A12 12 0 0 1 18 34H12A12 12 0 0 1 0.32 24.76H14A3 3 0 0 0 14 18.76H12A12 12 0 0 1 0 12V12A12 12 0 0 1 12 0Z"]];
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
