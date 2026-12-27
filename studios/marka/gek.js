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
