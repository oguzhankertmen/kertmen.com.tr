// assets/kertmen.js ve logo svg'lerini üretir
const fs=require('fs'),{GEK}=require('./gek.js'),{SIMIT}=require('./simit.js'),{YZ}=require('./yazi.js');
const O=__dirname+'/../site/assets/',M='#2f6690',I='#2a2440',C='#fff6e6',S='#841b38',G='#a5d85a';
const yz=[...YZ.ERT.map((l,i)=>[l.x,l.y,0,i,l.d]),...YZ.MEN.map((l,i)=>[l.x,l.y,1,i,l.d]),...YZ.LEV.map(l=>[l.x,l.y,2,0,l.d]),...YZ.ST.map((l,i)=>[Math.round(l.x*100)/100,Math.round(l.y*100)/100,3,i,l.d])];
const oku=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
fs.writeFileSync(O+'kertmen.js',oku('gek.js')+'\n'+oku('simit.js')+'\nwindow.YZ='+JSON.stringify(yz)+';\n'+oku('giris.js'));
const P=GEK.gek(),K=GEK.TOP;
const gk=(g,kar)=>`<g fill="${g}">`+P.d.map(d=>`<path d="${d}"/>`).join('')+P.goz.map(e=>`<circle cx="${e.x}" cy="${e.y}" r="16.5"/>`).join('')+'</g>'+P.goz.map(e=>`<circle cx="${e.x}" cy="${e.y}" r="11" fill="${C}"/><ellipse cx="${e.x}" cy="${e.y}" rx="3.6" ry="8.2" fill="${I}"/>`).join('')+(kar==='simit'?SIMIT.svg(K.x,K.y,22):`<circle cx="${K.x}" cy="${K.y}" r="20.5" fill="${M}"/><circle cx="${K.x}" cy="${K.y}" r="15" fill="#ffc64a"/>`);
const hrf=(c,s,z=C)=>yz.map(l=>`<path transform="translate(${l[0]} ${l[1]})" d="${l[4]}" fill="${l[2]<2?c:l[2]<3?s:z}" fill-rule="evenodd"/>`).join('');
const svg=(v,i)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}">${i}</svg>`;
fs.writeFileSync(O+'kertmen-logo.svg',svg('-16 -44 530 372',gk(G,'simit')+hrf(C,S)));
fs.writeFileSync(O+'kertmen-logo-koyu.svg',svg('-16 -44 530 372',gk('#5c9a2c','simit')+hrf(I,S)));
fs.writeFileSync(O+'kertmen-logo-mavi.svg',svg('-16 -44 530 372',gk(G,'simit')+hrf(C,M)));
const ik=(z)=>{const s=z*.84/372;return `<rect width="${z}" height="${z}" fill="${M}"/><g transform="translate(${z/2-90*s} ${z/2-142*s}) scale(${s})">${gk(G)}</g>`};
fs.writeFileSync(O+'simge.svg',svg('0 0 64 64',ik(64).replace('<rect','<rect rx="14"')));
fs.writeFileSync('/tmp/fav.html',`<body style="margin:0"><svg width="180" height="180">${ik(180)}</svg>`);
fs.writeFileSync('/tmp/og.html',`<body style="margin:0"><svg width="1200" height="630"><rect width="1200" height="630" fill="${M}"/><g transform="translate(228 104) scale(1.42)">${gk(G,'simit')+hrf(C,S)}</g></svg>`);
