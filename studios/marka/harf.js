const I=(w,h,r=9)=>`M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`;
// High Notch harflerinin devamı: aynı blok, aynı yuvarlak uçlu çentik
const f=n=>+n.toFixed(2);
const B0=(w,h,c,R,r=9)=>{const m=h*.48;return `M${r} 0H${w-R}A${R} ${R} 0 0 1 ${w} ${R}Q${w} ${f(m-8)} ${f(w-12)} ${f(m)}Q${w} ${f(m+8)} ${w} ${f(m+22)}V${h-R}A${R} ${R} 0 0 1 ${w-R} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`+pill(w*.51,h*.285,w*.32,h*.165)+pill(w*.51,h*.695,w*.32,h*.165)};
const E=(w,h,c,xi,r=9,q=4)=>{const t=(h-2*c)/3,cut=y=>`V${f(y-q)}Q${w} ${f(y)} ${w-q} ${f(y)}H${f(xi+c/2)}A${f(c/2)} ${f(c/2)} 0 0 0 ${f(xi+c/2)} ${f(y+c)}H${w-q}Q${w} ${f(y+c)} ${w} ${f(y+c+q)}`;
 return `M${r} 0H${w-r}Q${w} 0 ${w} ${r}${cut(t)}${cut(2*t+c)}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`};
const Lh=(w,h,s,t,r=9,q=14)=>`M${r} 0H${s-r}Q${s} 0 ${s} ${r}V${h-t-q}Q${s} ${h-t} ${s+q} ${h-t}H${w-r}Q${w} ${h-t} ${w} ${h-t+r}V${h-r}Q${w} ${h} ${w-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`;
const U=(w,h,c,b,R=44,r=9,q=4)=>{const x1=(w-c)/2,x2=(w+c)/2;return `M${r} 0H${f(x1-q)}Q${f(x1)} 0 ${f(x1)} ${q}V${f(b-c/2)}A${c/2} ${c/2} 0 0 0 ${f(x2)} ${f(b-c/2)}V${q}Q${f(x2)} 0 ${f(x2+q)} 0H${w-r}Q${w} 0 ${w} ${r}V${h-R}A${R} ${R} 0 0 1 ${w-R} ${h}H${R}A${R} ${R} 0 0 1 0 ${h-R}V${r}Q0 0 ${r} 0Z`};
const arch=(w,h,c2,b,r,q=4)=>{const u1=(w-c2)/2,u2=(w+c2)/2;return `H${f(u2+q)}Q${f(u2)} ${h} ${f(u2)} ${h-q}V${f(b+c2/2)}A${c2/2} ${c2/2} 0 0 0 ${f(u1)} ${f(b+c2/2)}V${h-q}Q${f(u1)} ${h} ${f(u1-q)} ${h}H${r}Q0 ${h} 0 ${h-r}`};
const pill=(x,y,w,h)=>{const a=Math.min(w,h)/2;return `M${f(x-w/2+a)} ${f(y-h/2)}H${f(x+w/2-a)}A${a} ${a} 0 0 1 ${f(x+w/2)} ${f(y-h/2+a)}V${f(y+h/2-a)}A${a} ${a} 0 0 1 ${f(x+w/2-a)} ${f(y+h/2)}H${f(x-w/2+a)}A${a} ${a} 0 0 1 ${f(x-w/2)} ${f(y+h/2-a)}V${f(y-h/2+a)}A${a} ${a} 0 0 1 ${f(x-w/2+a)} ${f(y-h/2)}Z`};
const A=(w,h,c,b,R,hy,hd,r=9)=>`M${R} 0H${w-R}A${R} ${R} 0 0 1 ${w} ${R}V${h-r}Q${w} ${h} ${w-r} ${h}${arch(w,h,c,b,r)}V${R}A${R} ${R} 0 0 1 ${R} 0Z`+pill(w/2,hy,hd,hd);
const Rr=(w,h,c,b,R,wy,hy,hw,hh,r=9)=>`M${r} 0H${w-R}A${R} ${R} 0 0 1 ${w} ${R}V${f(wy-22)}Q${w} ${f(wy-7)} ${f(w-11)} ${wy}Q${w} ${f(wy+7)} ${w} ${f(wy+20)}V${h-r}Q${w} ${h} ${w-r} ${h}${arch(w,h,c,b,r)}V${r}Q0 0 ${r} 0Z`+pill(w*.52,hy,hw,hh);
const D=(w,h,R,hw,hh,r=9)=>`M${r} 0H${w-R}A${R} ${R} 0 0 1 ${w} ${R}V${h-R}A${R} ${R} 0 0 1 ${w-R} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`+pill(w*.5,h/2,hw,hh);
const Pp=(w,h,s,hp,hw,hh,r=9)=>{const R=hp/2;return `M${r} 0H${w-R}A${R} ${R} 0 0 1 ${w-R} ${hp}H${s+8}Q${s} ${hp} ${s} ${hp+8}V${h-r}Q${s} ${h} ${s-r} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`+pill(w*.52,hp/2,hw,hh)};
const S=(w,h,c,R,xi)=>{const y1=h*.36-c/2,y2=h*.64-c/2,ex=y=>f(w-R+Math.sqrt(Math.max(0,R*R-(R-y)**2))),e1=ex(y1),q=4,e2=f(w-ex(h-y2-c));
 return `M${R} 0H${w-R}A${R} ${R} 0 0 1 ${e1} ${f(y1)}H${f(xi+c/2)}A${c/2} ${c/2} 0 0 0 ${f(xi+c/2)} ${f(y1+c)}H${w-R}A${f(R)} ${f(R)} 0 0 1 ${w} ${f(Math.min(h-R,y1+c+R))}V${h-R}A${R} ${R} 0 0 1 ${w-R} ${h}H${R}A${R} ${R} 0 0 1 ${e2} ${f(y2+c)}H${f(w-xi-c/2)}A${c/2} ${c/2} 0 0 0 ${f(w-xi-c/2)} ${f(y2)}H${R}A${R} ${R} 0 0 1 0 ${f(Math.max(R,y2-R))}V${R}A${R} ${R} 0 0 1 ${R} 0Z`};
const Kk=(w,h,s,g,d,v,r=9)=>`M${r} 0H${s-4}Q${s} 0 ${s} 4V${d}L${s+g} 0H${w-r}Q${w} 0 ${w} ${r}V${r+4}L${v} ${h/2}L${w} ${h-r-4}V${h-r}Q${w} ${h} ${w-r} ${h}H${s+g}L${s} ${h-d}V${h-4}Q${s} ${h} ${s-4} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`;
const T=(w,h,t,s,r=9)=>{const a=(w-s)/2,b=(w+s)/2;return `M${r} 0H${w-r}Q${w} 0 ${w} ${r}V${t-r}Q${w} ${t} ${w-r} ${t}H${b+4}Q${b} ${t} ${b} ${t+4}V${h-r}Q${b} ${h} ${b-r} ${h}H${a+r}Q${a} ${h} ${a} ${h-r}V${t+4}Q${a} ${t} ${a-4} ${t}H${r}Q0 ${t} 0 ${t-r}V${r}Q0 0 ${r} 0Z`};
const Oo=(w,h,R)=>`M${R} 0H${w-R}A${R} ${R} 0 0 1 ${w} ${R}V${h-R}A${R} ${R} 0 0 1 ${w-R} ${h}H${R}A${R} ${R} 0 0 1 0 ${h-R}V${R}A${R} ${R} 0 0 1 ${R} 0Z`;
// yonca: üç top, O'nun içinde
const yon=(cx,cy,r,k)=>[[cx,cy-k],[cx-k*.93,cy+k*.62],[cx+k*.93,cy+k*.62]].map(([x,y])=>[f(x),f(y),r]);
const row=(arr,y,g=9)=>{let x=0;return arr.map(([c,w,d,h])=>{const o={c,x,y,w,d,h};x+=w+g;return o})};
const h=150,h2=104;
const h3=122,mk=(ws)=>row([['T',ws[0],T(ws[0],h,52,ws[0]*.41),h],...(ws[3]?[['I',ws[3],I(ws[3],h),h]]:[]),['R',ws[1],Rr(ws[1],h,36,100,56,81,46,ws[1]*.35,28),h],['E',ws[2],E(ws[2],h,24,ws[2]*.46),h]],0);
const TRE=mk([156,164,132]),wT=TRE[2].x+132,TIRE=mk([128,136,108,wT-128-136-108-27]);
const bw=[112,132,86];const BOLU=row([['B',bw[0],B0(bw[0],h3,34,34),h3],['O',bw[1],Oo(bw[1],h3,56),h3],['L',bw[2],Lh(bw[2],h3,46,44),h3],['U',wT-bw[0]-bw[1]-bw[2]-27,U(wT-bw[0]-bw[1]-bw[2]-27,h3,42,80,42),h3]],h+9);
const O_=BOLU[1],YC=[O_.x+O_.w/2,O_.y+h3/2+3],YK=21,TOP=yon(YC[0],YC[1],16.5,YK),YUVA=[...yon(YC[0],YC[1],22,YK),[YC[0],YC[1]+2,9]];
if(typeof window==='undefined')module.exports={TRE,TIRE,BOLU,TOP,YUVA,wT,h,h3,L,b,ana,yonca};
function L(ls,c){return ls.map(l=>`<path transform="translate(${l.x} ${l.y})" d="${l.d}" fill="${c}" fill-rule="evenodd"/>`).join('')}
function b(ps,c){return ps.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')}
function ana(c,r,bg){return L([...TRE,...BOLU],c)+b(YUVA,bg)+b(TOP,r)}
function yonca(c,r,bg){return `<g transform="translate(${-O_.x} ${-O_.y})">`+L([O_],c)+b(YUVA,bg)+b(TOP,r)+'</g>'}
if(typeof window==='undefined'&&require.main===module){const fs=require('fs');const Y='#ffc72c',K='#1b1738',RD='#ff4b2e',C='#fff4e2';
 const ker=row([['K',112,Kk(112,124,40,40,40,66),124],['E',88,E(88,124,20,42),124],['R',112,Rr(112,124,30,84,46,68,39,40,23),124],['A',116,A(116,124,34,86,48,48,30),124],['S',98,S(98,124,19,38,42),124],['U',124,U(124,124,50,78,44),124],['S',98,S(98,124,19,38,42),124]],0),u=ker[5];
 const kW=ker[6].x+98,kerS=(c,r)=>L(ker,c)+`<path d="M${u.x+62} 32C${u.x+62} 4 ${u.x+72} -18 ${u.x+92} -34" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${u.x+90} -34c10 -20 34 -26 54 -18c-8 20 -34 30 -54 18z" fill="${c}"/>`+b([[u.x+62,47,20]],r);
 const sp=row([['S',98,S(98,h2,17,34,42),h2],['P',98,Pp(98,h2,40,72,36,20),h2],['E',80,E(80,h2,16,38),h2],['A',106,A(106,h2,30,74,42,42,26),h2],['K',104,Kk(104,h2,38,36,34,60),h2]],h+9),sW=sp[4].x+104;
 const q=(sW-60-27)/3,bi=row([['B',q,B0(q,h,42,40),h],['I',60,I(60,92),h],['R',q,Rr(q,h,38,102,56,82,47,54,28),h],['D',q,D(q,h,62,36,72),h]],0);bi[1].y=58;const ix=bi[1].x+26;
 const bird=(c,r)=>L([...bi,...sp],c)+b([[ix,24,23]],r)+`<path d="M${ix+21} 14L${ix+35} 22L${ix+21} 30Z" fill="${c}"/><circle cx="${ix+6}" cy="17" r="4.5" fill="${c}"/>`;
 const pane=(y,H,bg,W0,s,yy,x)=>`<rect y="${y}" width="1080" height="${H}" fill="${bg}"/><g transform="translate(${(1080-W0*s)/2} ${y+yy}) scale(${s})">${x}</g>`;
 fs.writeFileSync('out/ad.html',`<body style="margin:0"><svg width="1080" height="1920">${pane(0,900,Y,wT,1.72,150,ana(K,RD,Y))+`<g transform="translate(470 690) scale(1.06)">${yonca(K,RD,Y)}</g>`}${pane(900,440,RD,kW,1.13,190,kerS(C,K))}${pane(1340,580,K,sW,1.35,115,bird(C,Y))}</svg>`)}
