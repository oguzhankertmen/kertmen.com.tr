# Kertmen Studios
studios.kertmen.com.tr. Her oyun `site/` altında bir klasör: `/gullata`, `/gullata/privacy`, `/gullata/gizlilik`.

- Sayfalar `python3 build.py` ile üretilir, `site/` olduğu gibi yayınlanır.
- Coolify: Dockerfile ile derlenir, port 80.

## Marka
`marka/` logonun kaynağı: `gek.js` (kertenkele), `yazi.js` + `harfler.js` (harfler), `giris.js` (ana sayfadaki canlı logo).
Değişince: `node marka/uret.js` (logo, simge, kertmen.js), `cd marka && python3 font.py` (Kertmen fontu), sonra `python3 build.py`.
