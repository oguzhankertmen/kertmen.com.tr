(function(){var h=document.documentElement,k='dil',l;try{l=localStorage.getItem(k)}catch(e){}
l=l||((navigator.language||'').slice(0,2)==='tr'?'tr':'en');h.lang=l;
addEventListener('DOMContentLoaded',function(){var b=document.querySelector('.lang');if(!b)return;
function set(){b.textContent=h.lang==='tr'?'English':'Türkçe';b.lang=h.lang==='tr'?'en':'tr'}set();
b.addEventListener('click',function(){h.lang=h.lang==='tr'?'en':'tr';set();try{localStorage.setItem(k,h.lang)}catch(e){}})})})();
