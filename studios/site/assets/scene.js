// Sahne: Gullata'nın Boğaz'ı. Basılı tutunca martı yükselir, bırakınca süzülür.
(function(){
var box=document.querySelector('.scene');if(!box)return;
var c=document.createElement('canvas'),g=c.getContext('2d');c.setAttribute('aria-hidden','true');box.insertBefore(c,box.firstChild);
var B=window.ART||null,names=['1_far_day','2_bridge_day','3_near_day','4_reflection_day','cloud_day','ferry','sailboat','simit'],I={},left;
for(var f=0;f<3;f++)for(var w=0;w<3;w++)names.push('gull_fat'+f+'_wing'+w);
var W=0,H=0,S=3,sea=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var x=0,y=0,v=0,held=false,played=false,eaten=0,px=0,t=0,last=0,on=true,food=[],next=60,pop=0;
var ust=0,duz=box.querySelector('.duz');
var count=box.querySelector('.count');
function size(){var r=box.getBoundingClientRect();S=Math.max(2,Math.round(r.height/250));W=Math.ceil(r.width/S);H=Math.ceil(r.height/S);
 c.width=W;c.height=H;c.style.width=W*S+'px';c.style.height=H*S+'px';sea=Math.floor(H*.78);if(duz)ust=Math.min(sea-86,Math.floor((duz.getBoundingClientRect().bottom-r.top)/S));x=Math.floor(W<200?W*.24:W*.52);boya();if(!y)y=sea-(ust?54:70);draw()}
// gün batımı: yedi renk, aralarında piksel serpiştirme
var gok=document.createElement('canvas'),RENK=[[47,102,144],[69,133,165],[116,170,176],[185,194,164],[242,207,151],[246,181,129],[238,143,108]],BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function boya(){gok.width=W;gok.height=Math.max(1,sea);var q=gok.getContext('2d'),m=q.createImageData(W,gok.height),b=(sea-ust)/7,f=Math.min(6,b*.42),sx=Math.floor(W*.72),sy=sea-40;
 for(var r=0;r<sea;r++)for(var a=0;a<W;a++){var v=(r-ust)/b,i=Math.max(0,Math.min(6,Math.floor(v))),e=r-ust-Math.round(v)*b,k=Math.round(v),c=i;
  if(k>0&&k<7&&Math.abs(e)<f)c=(e+f)/(2*f)>(BAY[(r%4)*4+a%4]+.5)/16?k:k-1;
  var z=RENK[c],dd=Math.hypot(a-sx,r-sy);if(dd<14)z=[255,243,218];else if(dd<17)z=[255,227,168];var o=(r*W+a)*4;m.data[o]=z[0];m.data[o+1]=z[1];m.data[o+2]=z[2];m.data[o+3]=255}q.putImageData(m,0,0)}
function tile(i,off,yy){var w=i.width;off=((off%w)+w)%w;for(var a=-Math.floor(off);a<W;a+=w)g.drawImage(i,a,yy)}
function draw(){if(left)return;g.imageSmoothingEnabled=false;
 g.drawImage(gok,0,0);
 for(var i=0;i<3;i++){var span=W+140,cx=(((i*137+40-px*(.04+i*.015))%span)+span)%span-70;g.globalAlpha=.9;g.drawImage(I.cloud_day,Math.floor(cx),Math.floor(ust?ust+(sea-ust)*(.12+i*.1):sea*(.2+i*.13)));g.globalAlpha=1}
 tile(I['1_far_day'],px*.08+90,sea-120);tile(I['2_bridge_day'],px*.16+300,sea-120);tile(I['3_near_day'],px*.32+300,sea-120);
 for(var k=sea;k<H;k++){var q=Math.min(1,Math.floor((k-sea)/6)*6/(H-sea));g.fillStyle='rgb('+Math.round(40-20*q)+','+Math.round(120-58*q)+','+Math.round(128-44*q)+')';g.fillRect(0,k,W,1)}
 g.globalAlpha=.42;tile(I['4_reflection_day'],px*.32+300,sea);g.globalAlpha=1;
 g.fillStyle='#4a98a0';for(i=0;i<W/5;i++){var h1=Math.abs(Math.sin(i*12.9898)*43758.5)%1,h2=Math.abs(Math.sin(i*78.233)*24634.6)%1,sx=(((h1*(W+20)-px*.6)%(W+20))+W+20)%(W+20)-10;g.fillRect(Math.floor(sx),sea+4+Math.floor(h2*(H-sea-6)),5+i%6,1)}
 var fs=W+500,fx=(((W*.62-px*.45)%fs)+fs)%fs-120;g.drawImage(I.ferry,Math.floor(fx),sea-52);
 var bx=(((W*.62+330-px*.5)%fs)+fs)%fs-60;g.drawImage(I.sailboat,Math.floor(bx),sea-96);
 food.forEach(function(s){g.drawImage(I.simit,Math.floor(s.x),Math.floor(s.y+Math.sin(t*3+s.x*.02)*2))});
 var fat=eaten>=12?2:eaten>=5?1:0,wing=(held||(!played&&Math.sin(t*1.6)>0))?[0,1,2,1][Math.floor(t*12)%4]:1;
 g.drawImage(I['gull_fat'+fat+'_wing'+wing],x,Math.floor(y)-(pop>0?1:0))}
function step(d){t+=d;px+=d*46;pop-=d;
 var hi=Math.floor(H*(W<200?.47:.3)),lo=sea-24;if(ust)hi=Math.min(Math.max(hi,ust+24),lo-40);
 if(played){v+=(held?-330:240)*d;v=Math.max(-105,Math.min(110,v));y+=v*d;if(y<hi){y=hi;v=0}if(y>lo){y=lo;v=0}}
 else y+=((hi+lo)/2+Math.sin(t*1.6)*9-y)*Math.min(1,d*3);
 next-=d*46;if(next<0){next=70+Math.random()*60;food.push({x:W+10,y:hi+10+Math.random()*(lo-hi-14)})}
 food=food.filter(function(s){s.x-=d*62;if(s.x<x+28&&s.x>x-8&&Math.abs(s.y+6-(y+12))<14){eaten++;pop=.12;if(played&&count)count.textContent=eaten;return false}return s.x>-20})}
function loop(n){requestAnimationFrame(loop);var d=Math.min(.05,(n-last)/1000);last=n;if(!on||left||document.hidden)return;if(still&&!played)return;step(d);draw()}
function down(){held=true;if(!played){played=true;v=0;eaten=0;box.classList.add('played')}}
function up(){held=false}
box.addEventListener('pointerdown',function(e){if(e.target.closest('a,button'))return;down()});
addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('blur',up);
box.addEventListener('keydown',function(e){if(e.target===box&&(e.code==='Space'||e.code==='ArrowUp')){e.preventDefault();down()}});box.addEventListener('keyup',up);
box.addEventListener('contextmenu',function(e){if(e.target===c)e.preventDefault()});
if('IntersectionObserver'in window)new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(box);
left=names.length;names.forEach(function(n){var i=new Image();i.onload=function(){I[n]=i;if(!--left){size();addEventListener('resize',size);requestAnimationFrame(loop)}};i.src=B?B[n]:'/assets/gullata/'+n+'.png'});
})();
