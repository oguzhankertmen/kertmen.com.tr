import re,subprocess,sys
def t(en,tr,tag='span'): return f'<{tag} data-l="en">{en}</{tag}><{tag} data-l="tr" lang="tr">{tr}</{tag}>'
def head(title,desc,path,extra=''):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://studios.kertmen.com.tr{path}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://studios.kertmen.com.tr/assets/og.png">
<meta name="theme-color" content="#4fbff0">
<link rel="icon" href="/assets/simge.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/favicon.png">
<link rel="preload" href="/assets/kertmen.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
{extra}</head>
'''
JS='<script src="/assets/lang.js"></script>\n'
MAIL='<a href="mailto:studios@kertmen.com.tr">studios@kertmen.com.tr</a>'
LOGO='<img src="/assets/kertmen-logo.svg" alt="Kertmen Studios" width="530" height="372">'
LOGO2=LOGO.replace('kertmen-logo','kertmen-logo-mavi')
top='<div class="top"><a class="marka" href="/">'+LOGO2+'</a><button class="lang" type="button">Türkçe</button></div>'
hint='<div class="hint"><div class="wrap"><p>'+t('Press and hold to fly.','Basılı tut, uçsun.')+' <span class="count" aria-hidden="true"></span></p></div></div>'
hint=hint.replace(' <span class="count" aria-hidden="true"></span>','<span class="eat"> '+t('Simits eaten:','Mideye inen simit:')+' <span class="count">0</span></span>')
def foot(game): 
    p=t('<a href="/gullata/privacy">Privacy policy</a>','<a href="/gullata/gizlilik">Gizlilik politikası</a>')
    return '<footer><div class="wrap alt"><a class="marka" href="/">'+LOGO2+'</a><div>'+(f'<p>{p}</p>' if game else '')+f'<p>{MAIL}</p><p class="soft">'+'<span lang="en">Made in Istanbul by <a href="https://kertmen.com.tr">Oğuzhan Kertmen</a></span></p></div></div></footer>'
soon=t('Coming soon to the App Store','Yakında App Store\'da')
home=head('Kertmen Studios','Small games from Istanbul. The first one, Gullata, is about a seagull who wants bread.','/',JS)+f'''<body>
<header class="kapi">
<h1 class="gizli">Kertmen Studios</h1>
<div class="wrap over"><div class="top"><span></span><button class="lang" type="button">Türkçe</button></div></div>
<div class="alti"><button class="at" type="button">{t('Toss a simit','Simit at')}</button>
<p class="eat">{t('Simits eaten:','Mideye inen simit:')} <span class="count">0</span></p></div>
</header>
<main>
<div class="scene" tabindex="0" role="group" aria-label="Gullata">
<div class="wrap over">
<h2 class="say">{t('Our first game is about a seagull who wants bread.','İlk oyunumuzda bir martısın, aklın fikrin simitte.')}</h2>
<a class="go" href="/gullata">{t('Meet Gullata','Gullata\'ya göz at')}</a></div>
{hint}
</div>
</main>
{foot(False)}
<script src="/assets/kertmen.js"></script>
<script src="/assets/scene.js"></script>
</body>
</html>
'''
F='pogaca:Poğaça gevrek:Gevrek citir:Çıtır pasa:Paşa zeytin:Zeytin lokum:Lokum tursu:Turşu kaymak:Kaymak balik:Balık firtina:Fırtına dede:Dede cayci:Çaycı tik:Tik tak:Tak nohut:Nohut komur:Kömür'.split()
flock=''.join('<li><img src="/assets/gullata/friend_%s.png" alt="" width="96" height="102" loading="lazy">%s</li>'%tuple(x.split(':')) for x in F)
alts=['A gull flies through ferry smoke','A gull in a jet','Throwing simits at Captain Greedy','Night flight with the rescued flock']
shots=''.join(f'<img src="/assets/gullata/ekran-{i+1}.webp" width="585" height="1266" alt="{a}">' for i,a in enumerate(alts))
game=head('Gullata','You are a seagull in Istanbul. You want bread. A one-touch pixel art game, coming soon to the App Store.','/gullata',JS)+f'''<body>
<header class="scene" tabindex="0" role="group" aria-label="Gullata">
<div class="wrap over">{top}
<h1 style="margin:0"><img class="logo" src="/assets/gullata/logo.png" alt="Gullata" width="120" height="73"></h1>
<p class="lead">{t('You are a seagull in Istanbul. You want bread.','İstanbul\'da bir martısın, tek derdin simit.')}</p>
<span class="go" style="pointer-events:none">{soon}</span></div>
{hint}
</header>
<main>
<section><div class="wrap cols">
<div><h2>{t('Free the flock','Martıları kurtar')}</h2>{t('Captain Greedy has caged the gulls of Istanbul so he can keep every simit. Fly after him through five chapters and throw his simits back at him.','Kaptan Doymaz simitleri kimseyle paylaşmak istemiyor, o yüzden şehrin bütün martılarını kafese tıkmış. Beş bölüm boyunca peşine düş, simitleri kafasına at.','p')}</div>
<div><h2>{t('Or just keep flying','Canın sadece uçmak mı istiyor?')}</h2>{t('In endless flight the storm keeps getting stronger. Finish daily missions, hatch surprise eggs and climb the leaderboard.','Boğaz Turu\'nun sonu yok, sen uçtukça lodos azıyor. Günlük görevleri yap, sürpriz yumurtaları kır, sıralamada tırman.','p')}</div>
<div><h2>{t('One finger is enough','Tek parmakla oynanıyor')}</h2>{t('Hold to climb, let go to glide. The more simits you carry, the heavier you get. Free to play, in English and Turkish.','Basılı tutunca yükseliyorsun, bırakınca süzülüyorsun. Yalnız dikkat et, simit topladıkça ağırlaşıyorsun. Oyun ücretsiz, hem Türkçe hem İngilizce.','p')}</div>
</div></section>
<div class="shots" tabindex="0" role="region" aria-label="Screenshots">{shots}</div>
<section></section>
<section class="flockbox"><div class="wrap"><h2>{t('The gulls waiting for you','Martılar seni bekliyor')}</h2><ul class="flock">{flock}</ul></div></section>
</main>
{foot(True)}
<script src="/assets/scene.js"></script>
</body>
</html>
'''.replace('<section></section>\n','')
open('site/index.html','w').write(home); open('site/gullata/index.html','w').write(game)
for d,l,title,desc in (('privacy','en','Gullata Privacy Policy','What data Gullata uses and why.'),('gizlilik','tr','Gullata Gizlilik Politikası','Gullata hangi verileri neden kullanıyor.')):
    b=open('content/%s.html'%d).read().replace('info@kertmen.com.tr','studios@kertmen.com.tr')
    open(f'site/gullata/{d}/index.html','w').write(head(title,desc,'/gullata/'+d).replace('<html lang="en">',f'<html lang="{l}">')+f'<body class="doc">\n<main>\n<a class="marka" href="/"><img src="/assets/kertmen-logo-koyu.svg" alt="Kertmen Studios" width="530" height="372"></a>\n{b}\n</main>\n</body>\n</html>\n')
open('site/app-ads.txt','w').write('google.com, pub-3779307950903517, DIRECT, f08c47fec0942fa0\n')
open('site/404.html','w').write(head('Kertmen Studios','','/404',JS)+f'<body class="kayip"><main class="wrap">{top.replace("logo-mavi","logo")}<h1 class="say">'+t('This page flew away.','Bu sayfa uçup gitmiş.')+'</h1><a class="go" href="/">'+t('Back to the games','Oyunlara dön')+'</a></main></body></html>')

# değişen dosyalar önbellekte takılmasın: adresin sonuna içeriğin özeti eklenir
import glob,hashlib
oz=lambda a:hashlib.md5(open('site'+a,'rb').read()).hexdigest()[:8]
oz_=oz; oz=lambda a:oz_(a)+'b'
css=re.sub(r'(/assets/[\w.-]+\.woff)(\?v=\w+)?',lambda m:m[1]+'?v='+oz(m[1]),open('site/assets/site.css').read()); open('site/assets/site.css','w').write(css)
for f in glob.glob('site/**/*.html',recursive=True):
    h=open(f).read(); h=re.sub(r'"(/assets/[\w./-]+\.(?:css|js|woff|svg)|/favicon\.png)"',lambda m:'"'+m[1]+'?v='+oz(m[1])+'"',h); open(f,'w').write(h)
