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
