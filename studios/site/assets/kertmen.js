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

window.YZ=[[200,0,0,0,"M9 0H75Q84 0 84 9V25.33Q84 29.33 80 29.33H50A10 10 0 0 0 50 49.33H80Q84 49.33 84 53.33V74.67Q84 78.67 80 78.67H50A10 10 0 0 0 50 98.67H80Q84 98.67 84 102.67V119Q84 128 75 128H9Q0 128 0 119V9Q0 0 9 0Z"],[292,0,0,1,"M9 0H60A46 46 0 0 1 106 46V48Q106 63 95 70Q106 77 106 90V119Q106 128 97 128H71.5Q67.5 128 67.5 124V102.5A14.5 14.5 0 0 0 38.5 102.5V124Q38.5 128 34.5 128H9Q0 128 0 119V9Q0 0 9 0ZM48.62 27.5H61.62A12.5 12.5 0 0 1 74.12 40V40A12.5 12.5 0 0 1 61.62 52.5H48.62A12.5 12.5 0 0 1 36.12 40V40A12.5 12.5 0 0 1 48.62 27.5Z"],[406,0,0,2,"M9 0H93Q102 0 102 9V35Q102 44 93 44H76.5Q72.5 44 72.5 48V119Q72.5 128 63.5 128H38.5Q29.5 128 29.5 119V48Q29.5 44 25.5 44H9Q0 44 0 35V9Q0 0 9 0Z"],[200,136,1,0,"M9 0H41L63 44L85 0H117Q126 0 126 9V119Q126 128 117 128H99Q95 128 95 124V78.5A8.5 8.5 0 0 0 78 78.5V124Q78 128 74 128H52Q48 128 48 124V78.5A8.5 8.5 0 0 0 31 78.5V124Q31 128 27 128H9Q0 128 0 119V9Q0 0 9 0Z"],[334,136,1,1,"M9 0H67Q76 0 76 9V25.33Q76 29.33 72 29.33H47A10 10 0 0 0 47 49.33H72Q76 49.33 76 53.33V74.67Q76 78.67 72 78.67H47A10 10 0 0 0 47 98.67H72Q76 98.67 76 102.67V119Q76 128 67 128H9Q0 128 0 119V9Q0 0 9 0Z"],[418,136,1,2,"M9 0H38L61 80V4Q61 0 65 0H81Q90 0 90 9V119Q90 128 81 128H52L29 48V124Q29 128 25 128H9Q0 128 0 119V9Q0 0 9 0Z"],[200,272,2,0,"M9 0H299A9 9 0 0 1 308 9V41A9 9 0 0 1 299 50H9A9 9 0 0 1 0 41V9A9 9 0 0 1 9 0Z"],[221.56,282.38,3,0,"M10.32 0H15.48A10.32 10.32 0 0 1 25.52 7.95H13.76A2.58 2.58 0 0 0 13.76 13.11H15.48A10.32 10.32 0 0 1 25.8 18.92V18.92A10.32 10.32 0 0 1 15.48 29.24H10.32A10.32 10.32 0 0 1 0.28 21.29H12.04A2.58 2.58 0 0 0 12.04 16.13H10.32A10.32 10.32 0 0 1 0 10.32V10.32A10.32 10.32 0 0 1 10.32 0Z"],[263.41,282.38,3,1,"M2.58 0H22.36Q24.94 0 24.94 2.58V7.31Q24.94 9.89 22.36 9.89H21.29Q17.84 9.89 17.84 13.33V26.66Q17.84 29.24 15.27 29.24H9.68Q7.09 29.24 7.09 26.66V13.33Q7.09 9.89 3.65 9.89H2.58Q0 9.89 0 7.31V2.58Q0 0 2.58 0Z"],[304.41,282.38,3,2,"M2.58 0H7.74Q9.03 0 9.03 1.29V14.62A4.3 4.3 0 0 0 17.63 14.62V1.29Q17.63 0 18.92 0H24.08Q26.66 0 26.66 2.58V18.92A10.32 10.32 0 0 1 16.34 29.24H10.32A10.32 10.32 0 0 1 0 18.92V2.58Q0 0 2.58 0Z"],[347.12,282.38,3,3,"M2.58 0H14.62A12.04 12.04 0 0 1 26.66 12.04V17.2A12.04 12.04 0 0 1 14.62 29.24H2.58Q0 29.24 0 26.66V2.58Q0 0 2.58 0ZM13.33 9.03H13.33A3.44 3.44 0 0 1 16.77 12.47V16.77A3.44 3.44 0 0 1 13.33 20.21H13.33A3.44 3.44 0 0 1 9.89 16.77V12.47A3.44 3.44 0 0 1 13.33 9.03Z"],[389.83,282.38,3,4,"M2.58 0H7.74Q10.32 0 10.32 2.58V26.66Q10.32 29.24 7.74 29.24H2.58Q0 29.24 0 26.66V2.58Q0 0 2.58 0Z"],[416.21,282.38,3,5,"M12.9 0H15.48A12.9 12.9 0 0 1 28.38 12.9V16.34A12.9 12.9 0 0 1 15.48 29.24H12.9A12.9 12.9 0 0 1 0 16.34V12.9A12.9 12.9 0 0 1 12.9 0ZM14.19 10.54H14.19A4.08 4.08 0 0 1 18.27 14.62V14.62A4.08 4.08 0 0 1 14.19 18.7H14.19A4.08 4.08 0 0 1 10.11 14.62V14.62A4.08 4.08 0 0 1 14.19 10.54Z"],[460.64,282.38,3,6,"M10.32 0H15.48A10.32 10.32 0 0 1 25.52 7.95H13.76A2.58 2.58 0 0 0 13.76 13.11H15.48A10.32 10.32 0 0 1 25.8 18.92V18.92A10.32 10.32 0 0 1 15.48 29.24H10.32A10.32 10.32 0 0 1 0.28 21.29H12.04A2.58 2.58 0 0 0 12.04 16.13H10.32A10.32 10.32 0 0 1 0 10.32V10.32A10.32 10.32 0 0 1 10.32 0Z"]];
// Ana sayfadaki logo: harfler kertenkelenin yanından açılır, sonra kuyruk sallanır, göz kırpar ve imleci izler.
(function(){
var box=document.querySelector('.canli');if(!box)return;
var C=document.createElement('canvas'),X=C.getContext('2d'),R=[];C.setAttribute('aria-hidden','true');
var gek=GEK.gek,TOP=GEK.TOP,D=SIMIT.D,INK='#2a2440',KREM='#fff6e6',BORDO='#841b38',GR='#a5d85a',P=236,X0=64;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,t=still?9:0,son=0,on=true,kirp=2.6,goz=[0,0],hedef=null,K,dpr;
var wob=function(t0,A,k,w){return t<t0?0:A*Math.exp(-k*(t-t0))*Math.sin(w*(t-t0))},spring=function(d,k,w){return d<=0?0:1-Math.exp(-k*d)*Math.cos(w*d)};
var L=YZ.map(function(l){return{x:l[0],y:l[1],k:l[2],i:l[3],p:new Path2D(l[4])}});
// tuval logodan her yana 40 birim taşar, yaylanırken kesilmez
function boyut(){dpr=Math.min(3,window.devicePixelRatio||1);var w=box.clientWidth;K=w/530;C.width=Math.round(w*610/530*dpr);C.height=Math.round(w*452/530*dpr);ciz()}
function T(a,d,e,f){X.setTransform(K*a*dpr,0,0,K*d*dpr,K*(e+56)*dpr,K*(f+84)*dpr)}
function disk(x,y,r,c,ry){X.fillStyle=c;X.beginPath();X.ellipse(x,y,r,ry===undefined?r:ry,0,0,7);X.fill()}
function simit(x,y,r){T(r,r,x,y);disk(0,0,1,INK);disk(0,0,.9,'#8a4a1c');disk(0,-.05,.85,'#d08033');X.strokeStyle='#b3642a';X.lineWidth=.09;X.lineCap='round';
 for(var i=0;i<6;i++){X.save();X.rotate(i*Math.PI/3);X.beginPath();X.moveTo(.4,-.12);X.quadraticCurveTo(.62,-.2,.74,-.42);X.stroke();X.restore()}
 for(i=0;i<D.length;i++)disk(D[i][0],D[i][1],.055,'#ffe3a8');disk(0,0,.33,INK)}
function ciz(){X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,C.width,C.height);
 L.forEach(function(l){var d=l.k<2?.12+l.i*.055+l.k*.03:l.k===2?.36:.44+l.i*.026,p=spring(t-d,13,21);if(p<=0)return;
  T(1,p,l.x,l.k===0?128*(1-p):l.k===3?l.y+15*(1-p):l.y);X.fillStyle=l.k===2?BORDO:KREM;X.fill(l.p,'evenodd')});
 var sy=1-wob(0,.14,9,24),sx=1+(1-sy)*.6,G=gek({sal:wob(0,30,5,15)+(t>1.5?Math.sin((t-1.5)*1.6)*5:0)});
 T(sx,sy,X0-X0*sx,P-P*sy);X.fillStyle=GR;G.d.forEach(function(d){X.fill(new Path2D(d))});
 var bl=t>kirp&&t<kirp+.16?Math.abs(Math.cos((t-kirp)/.16*Math.PI)):1;
 G.goz.forEach(function(g){disk(g.x,g.y,17,GR);disk(g.x,g.y,11.3,KREM,11.3*Math.max(.12,bl));if(bl>.3)disk(g.x+goz[0]*4,g.y+goz[1]*3,3.7,INK,8.3*bl*(1-Math.abs(goz[1])*.14))});
 simit(X0+0,P-(P-TOP.y)*sy,22)}
function dongu(n){requestAnimationFrame(dongu);var d=Math.min(.04,(n-son)/1000);son=n;if(!on||still||document.hidden)return;t+=d;if(t>kirp+.2)kirp=t+2.5+Math.random()*3.5;
 if(hedef){var r=box.getBoundingClientRect(),dx=hedef[0]-(r.left+80*K),dy=hedef[1]-(r.top+48*K),m=Math.hypot(dx,dy)||1,g=Math.min(1,m/90);goz[0]+=(dx/m*g-goz[0])*Math.min(1,d*9);goz[1]+=(dy/m*g-goz[1])*Math.min(1,d*9)}ciz()}
addEventListener('pointermove',function(e){hedef=[e.clientX,e.clientY]});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(box);
box.classList.add('hazir');box.appendChild(C);addEventListener('resize',boyut);boyut();requestAnimationFrame(function(n){son=n;dongu(n)});
})();
