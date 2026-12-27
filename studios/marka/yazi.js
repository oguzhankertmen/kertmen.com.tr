const N_=typeof window==='undefined';
const HR=N_?(()=>{const s=require('fs').readFileSync(__dirname+'/harf.js','utf8');return new Function('window',s.replace(/if\(typeof window==='undefined'&&require[\s\S]*$/,'')+';return {I,E,U,Rr,S,T,D,Oo,pill,row}')({})})():{I,E,U,Rr,S,T,D,Oo,pill,row};
(function(g){const f=n=>+n.toFixed(2),{E,Rr,T,S,U,D,I,Oo,pill,row}=HR;
const N=(w,h,s,g,d,r=9)=>`M${r} 0H${w-s-g}L${w-s} ${d}V4Q${w-s} 0 ${w-s+4} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}H${s+g}L${s} ${h-d}V${h-4}Q${s} ${h} ${s-4} ${h}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`;
const M=(w,h,s,v,c,b,r=9,q=4)=>{const m=w/2,x1=s,x2=s+c,x3=w-s-c,x4=w-s,ar=(a,z)=>`H${f(z+q)}Q${f(z)} ${h} ${f(z)} ${h-q}V${f(b+c/2)}A${c/2} ${c/2} 0 0 0 ${f(a)} ${f(b+c/2)}V${h-q}Q${f(a)} ${h} ${f(a-q)} ${h}`;
 return `M${r} 0H${f(m-22)}L${m} ${v}L${f(m+22)} 0H${w-r}Q${w} 0 ${w} ${r}V${h-r}Q${w} ${h} ${w-r} ${h}${ar(x3,x4)}${ar(x1,x2)}H${r}Q0 ${h} 0 ${h-r}V${r}Q0 0 ${r} 0Z`};
const h=128,x=200,G=8;
const ERT=row([['E',84,E(84,h,20,40),h],['R',106,Rr(106,h,29,88,46,70,40,38,25),h],['T',102,T(102,h,44,43),h]],0,G);
const MEN=row([['M',126,M(126,h,31,44,17,70),h],['E',76,E(76,h,20,37),h],['N',90,N(90,h,29,23,80),h]],h+G,G);
const sh=34;const st=[['S',30,S(30,sh,6,12,13),sh],['T',29,T(29,sh,11.5,12.5,3),sh],['U',31,U(31,sh,10,22,12,3,1.5),sh],['D',31,D(31,sh,14,8,13,3),sh],['I',12,I(12,sh,3),sh],['O',33,Oo(33,sh,15)+pill(16.5,17,9.5,9.5),sh],['S',30,S(30,sh,6,12,13),sh]];
const top=st.reduce((a,b)=>a+b[1],0),ST=row(st,2*h+G+16,(308-top)/6);
const at=l=>l.map(o=>({...o,x:o.x+x}));
// STUDIOS bordo bir şeridin üstünde durur: harfler küçülüp şeridin içine ortalanır
const olc=(d,k)=>d.replace(/([A-Za-z])([^A-Za-z]*)/g,(m,c,a)=>{const n=(a.match(/-?[\d.]+/g)||[]).map(Number);return c+n.map((v,i)=>c==='A'&&i%7>1&&i%7<5?v:f(v*k)).join(' ')});
const LEV={x,y:2*h+2*G,w:308,h:50},KS=.86,yy=LEV.y+(LEV.h-sh*KS)/2;
const lev=`M9 0H${LEV.w-9}A9 9 0 0 1 ${LEV.w} 9V${LEV.h-9}A9 9 0 0 1 ${LEV.w-9} ${LEV.h}H9A9 9 0 0 1 0 ${LEV.h-9}V9A9 9 0 0 1 9 0Z`;
g.YZ={ERT:at(ERT),MEN:at(MEN),LEV:[{x,y:LEV.y,d:lev}],ST:at(ST).map(o=>({...o,x:x+154+(o.x-x-154)*KS,y:yy,d:olc(o.d,KS)})),h,G,W:x+308,x};
})(N_?module.exports:window);
