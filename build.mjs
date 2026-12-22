// Siteyi dist/ klasörüne üretir. Vercel'de adres kendiliğinden bulunur; elle vermek için: SITE_URL=https://alanadin.com npm run build
import fs from 'node:fs';
import { kisi, projeler } from './src/icerik.mjs';
const e = process.env;
const SITE = (e.SITE_URL || (e.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + e.VERCEL_PROJECT_PRODUCTION_URL) || 'http://localhost:4173').replace(/\/$/, '');
const onizleme = e.VERCEL_ENV === 'preview' || SITE.startsWith('http://localhost');
const bugun = new Date().toISOString().slice(0, 10);
const kac = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });

const font = `<link rel="preload" href="/fonts/mona-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/mona-sans-latin-ext-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:"Mona Sans Variable";font-weight:200 900;font-stretch:75% 125%;font-display:swap;src:url(/fonts/mona-sans-latin-ext-wdth-normal.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0}
@font-face{font-family:"Mona Sans Variable";font-weight:200 900;font-stretch:75% 125%;font-display:swap;src:url(/fonts/mona-sans-latin-wdth-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
</style>`;
const ust = ({ baslik, aciklama, yol, gorsel, alt, renk, tur }) => `<title>${kac(baslik)}</title>
<meta name="description" content="${kac(aciklama)}">
<meta name="author" content="${kisi.ad}">
<meta name="robots" content="${onizleme ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
<link rel="canonical" href="${SITE}${yol}">
<meta property="og:type" content="${tur}"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="${kisi.ad}">
<meta property="og:title" content="${kac(baslik)}"><meta property="og:description" content="${kac(aciklama)}"><meta property="og:url" content="${SITE}${yol}">
<meta property="og:image" content="${SITE}${gorsel}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${kac(alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${kac(baslik)}"><meta name="twitter:description" content="${kac(aciklama)}"><meta name="twitter:image" content="${SITE}${gorsel}">
<meta name="theme-color" content="${renk}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-48.png" sizes="48x48" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${e.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${kac(e.GOOGLE_SITE_VERIFICATION)}">\n` : ''}${font}`;

const PID = SITE + '/#kisi';
const kisiVeri = {
  '@type': 'Person', '@id': PID, name: kisi.ad, alternateName: kisi.digerAdlar, url: SITE + '/', jobTitle: kisi.unvan, description: kisi.aciklama,
  affiliation: { '@type': 'CollegeOrUniversity', name: kisi.okul, url: 'https://www.firat.edu.tr' }, knowsAbout: kisi.bilgiler, sameAs: kisi.hesaplar,
};

/* ---- ana sayfa ---- */
let s = fs.readFileSync('src/index.html', 'utf8');
const degis = (a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw Error(`Beklenen metin ${n} kez bulundu: ${a.slice(0, 60)}`); s = s.replace(a, () => b); };
s = s.replace(/<title>.*?<\/title>\n?/, '').replace(/<meta name="claude:search"[^>]*>\n?/, '').replace(/<link rel="stylesheet" href="https:\/\/cdn\.jsdelivr[^>]*>\n?/, '');
const vp = '<meta name="viewport" content="width=device-width,initial-scale=1">';
degis(vp, vp + '\n' +
  ust({ baslik: kisi.baslik, aciklama: kisi.aciklama, yol: '/', gorsel: '/img/og-ana.jpg', alt: `${kisi.ad}, incilerle yazılmış isim`, renk: '#2a1628', tur: 'profile' }) + '\n' +
  json({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: kisi.ad, alternateName: 'Salih Atiç', inLanguage: 'tr', publisher: { '@id': PID } },
    { '@type': 'ProfilePage', '@id': SITE + '/#sayfa', url: SITE + '/', name: kisi.baslik, inLanguage: 'tr', isPartOf: { '@id': SITE + '/#site' }, dateModified: bugun, mainEntity: { '@id': PID } },
    kisiVeri] }));
for (const p of projeler) {
  const im = '<div class="ln" style="--i:5">', bas = s.indexOf(`aria-labelledby="d${p.ayrinti}"`), yer = s.indexOf(im, bas) + im.length;
  if (bas < 0 || yer < im.length) throw Error('Ayrıntı bulunamadı: ' + p.slug);
  s = s.slice(0, yer) + `<a class="act" href="/projeler/${p.slug}/"><span>Projenin tamamını oku</span></a>` + s.slice(yer);
}
s = s.replace(/<footer>.*?<\/footer>/s, `<footer>${kisi.ad}, yapay zekâ ve yazılım mühendisi adayı. Projeler: ${projeler.map(p => `<a href="/projeler/${p.slug}/">${p.ad}</a>`).join(', ')}.</footer>`);
degis('footer{font-size:15px}', 'footer{font-size:15px;line-height:1.9;max-width:78ch}');
fs.writeFileSync('dist/index.html', s);

/* ---- proje sayfaları ---- */
const css = `*{box-sizing:border-box;min-width:0}html{background:var(--z)}body{margin:0;color:#f3e7e1;background:var(--z);font:400 18px/1.65 "Mona Sans Variable","Mona Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,p,ul{margin:0;padding:0}a{color:inherit;text-underline-offset:.25em;text-decoration-thickness:1px}:focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:2px}
.w{padding-inline:max(18px,3.4vw)}header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 24px;padding-block:14px;font-size:16px;font-weight:500}header a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}header a:hover{text-decoration:underline}header nav{display:flex;gap:26px}
.top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(20px,4vw,72px);align-items:center;padding-block:clamp(16px,4vh,48px)}
h1{font-size:clamp(38px,5.2vw,88px);font-stretch:125%;font-weight:560;letter-spacing:-.035em;line-height:1.04;text-wrap:balance}.top p{margin-top:22px;max-width:46ch;font-size:clamp(18px,1.45vw,22px);line-height:1.5}
.top img{display:block;width:100%;height:auto;border-radius:6px}.ln{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.ln a{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border:1px solid currentColor;border-radius:99px;font-weight:500;text-decoration:none;transition:background .3s,color .3s}.ln a:first-child,.ln a:hover{background:#f3e7e1;color:var(--z)}.ln a:first-child:hover{background:none;color:inherit}
article section{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:10px clamp(20px,4vw,72px);padding-block:clamp(24px,4vh,44px);border-top:1px solid #f3e7e140}h2{font-size:clamp(22px,1.9vw,31px);font-stretch:112%;font-weight:560;letter-spacing:-.02em;line-height:1.2;text-wrap:balance}
article section p{max-width:66ch}article section p+p{margin-top:16px}ul{list-style:none}.tek{display:flex;flex-wrap:wrap;gap:4px 22px;font-weight:500}
footer{border-top:1px solid #f3e7e140;padding-block:28px 48px;font-size:16px}footer ul{display:flex;flex-wrap:wrap;gap:0 26px;margin-top:6px}footer li a{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:820px){.top,article section{grid-template-columns:minmax(0,1fr)}.top img{order:-1}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}`;
const sayfa = (renk, bas, ic) => `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
${vp}
${bas}
<style>:root{--z:${renk}}${css}</style>
</head>
<body>
<header class="w"><a href="/">${kisi.ad}</a><nav aria-label="Site"><a href="/#projeler">Projeler</a><a href="/#hakkimda">Hakkımda</a><a href="/#iletisim">İletişim</a></nav></header>
${ic}
</body>
</html>`;
for (const p of projeler) {
  const yol = `/projeler/${p.slug}/`, url = SITE + yol;
  const veri = {
    '@type': p.tur, '@id': url + '#proje', name: p.ad, description: p.aciklama, url, image: `${SITE}/img/${p.slug}.webp`, inLanguage: 'tr', keywords: p.teknoloji.join(', '),
    [p.slug === 'raman-petrol' ? 'contributor' : 'author']: { '@id': PID },
    ...(p.kod ? { codeRepository: p.kod, programmingLanguage: p.dil } : { operatingSystem: 'iOS, Android', applicationCategory: 'EducationalApplication', sameAs: p.linkler.map(l => l[1]) }),
  };
  fs.mkdirSync('dist' + yol, { recursive: true });
  fs.writeFileSync(`dist${yol}index.html`, sayfa(p.zemin,
    ust({ baslik: p.baslik, aciklama: p.aciklama, yol, gorsel: `/img/og-${p.slug}.jpg`, alt: p.alt, renk: p.zemin, tur: 'article' }) + '\n' +
    json({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: kisi.ad, item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.ad, item: url }] },
      veri, { '@type': 'Person', '@id': PID, name: kisi.ad, url: SITE + '/', sameAs: kisi.hesaplar }] }),
    `<main class="w"><article>
<div class="top"><div><h1>${kac(p.ad)}</h1><p>${kac(p.giris)}</p><div class="ln">${p.linkler.map(([a, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${kac(a)}</a>`).join('')}</div></div>
<img src="/img/${p.slug}.webp" width="960" height="700" alt="${kac(p.alt)}" fetchpriority="high"></div>
${p.bolumler.map(([b, m]) => `<section><h2>${kac(b)}</h2><div>${m.map(x => `<p>${kac(x)}</p>`).join('')}</div></section>`).join('\n')}
<section><h2>Kullanılan teknolojiler</h2><ul class="tek">${p.teknoloji.map(t => `<li>${kac(t)}</li>`).join('')}</ul></section>
</article></main>
<footer class="w"><p><a href="/">${kisi.ad}</a>, yapay zekâ ve yazılım mühendisi adayı. Diğer projeler:</p><ul>${projeler.filter(x => x !== p).map(x => `<li><a href="/projeler/${x.slug}/">${kac(x.ad)}</a></li>`).join('')}</ul></footer>`));
}
fs.writeFileSync('dist/404.html', sayfa('#2a1628', `<title>Sayfa bulunamadı | ${kisi.ad}</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg" type="image/svg+xml">${font}`,
  '<main class="w"><div class="top" style="min-height:60vh"><div><h1>Bu sayfa yok</h1><p>Adres değişmiş ya da yanlış yazılmış olabilir.</p><div class="ln"><a href="/">Ana sayfaya dön</a></div></div></div></main>'));
fs.writeFileSync('dist/robots.txt', onizleme ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  [['/', 'og-ana.jpg'], ...projeler.map(p => [`/projeler/${p.slug}/`, p.slug + '.webp'])].map(([y, g]) => `<url><loc>${SITE}${y}</loc><lastmod>${bugun}</lastmod><image:image><image:loc>${SITE}/img/${g}</image:loc></image:image></url>`).join('\n') + '\n</urlset>\n');
console.log(`Tamam: ${1 + projeler.length} sayfa, adres ${SITE}${onizleme ? ' (önizleme: aramaya kapalı)' : ''}`);
