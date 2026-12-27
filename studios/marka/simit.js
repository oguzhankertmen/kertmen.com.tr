(function(g){ // oyundaki simidin vektörü, merkez 0,0 yarıçap 1
const D=[[-.62,-.35],[-.3,-.66],[.12,-.72],[.5,-.5],[.7,-.08],[.6,.36],[.28,.62],[-.16,.66],[-.52,.42],[-.72,.02],[-.38,-.3],[.3,-.36],[.44,.14],[-.02,.46],[-.42,.12]];
g.SIMIT={D,svg:(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})"><circle r="1" fill="#2a2440"/><circle r=".9" fill="#8a4a1c"/><circle cy="-.05" r=".85" fill="#d08033"/><g fill="none" stroke="#b3642a" stroke-width=".09" stroke-linecap="round">${[0,1,2,3,4,5].map(i=>`<path transform="rotate(${i*60})" d="M.4 -.12Q.62 -.2 .74 -.42"/>`).join('')}</g><circle r=".36" fill="#2a2440"/>${D.map(([a,b])=>`<circle cx="${a}" cy="${b}" r=".055" fill="#ffe3a8"/>`).join('')}</g>`};
})(typeof window==='undefined'?module.exports:window);
