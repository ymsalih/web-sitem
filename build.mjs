// Siteyi dist/ klasörüne üretir. Vercel'de adres kendiliğinden bulunur; elle vermek için: SITE_URL=https://alanadin.com npm run build
import fs from 'node:fs';
import { kisi, projeler, deneyim, hakkimda } from './src/icerik.mjs';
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
s = s.replace(/<title>.*?<\/title>\n?/, '').replace(/<link rel="stylesheet" href="https:\/\/cdn\.jsdelivr[^>]*>\n?/, '');
const vp = '<meta name="viewport" content="width=device-width,initial-scale=1">';
degis(vp, vp + '\n' +
  ust({ baslik: kisi.baslik, aciklama: kisi.aciklama, yol: '/', gorsel: '/img/og-ana.jpg', alt: `${kisi.ad}, incilerle yazılmış isim`, renk: '#2a1628', tur: 'profile' }) + '\n' +
  json({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: kisi.ad, alternateName: 'Salih Atiç', inLanguage: 'tr', publisher: { '@id': PID } },
    { '@type': 'ProfilePage', '@id': SITE + '/#sayfa', url: SITE + '/', name: kisi.baslik, inLanguage: 'tr', isPartOf: { '@id': SITE + '/#site' }, dateModified: bugun, mainEntity: { '@id': PID } },
    kisiVeri] }));
s = s.replace(/<footer>.*?<\/footer>/s, `<footer>${kisi.ad}, yapay zekâ ve yazılım mühendisi adayı. Projeler: ${projeler.map(p => `<a href="/projeler/${p.slug}/">${p.ad}</a>`).join(', ')}.</footer>`);
degis('footer{font-size:15px}', 'footer{font-size:15px;line-height:1.9;max-width:78ch}');
fs.writeFileSync('dist/index.html', s);

/* ---- proje sayfaları ---- */
const css = `*{box-sizing:border-box;min-width:0}html{background:var(--z);scroll-behavior:smooth}body{margin:0;color:#f3e7e1;background:var(--z);font:400 18px/1.6 "Mona Sans Variable","Mona Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2,h3,p,ul,ol,dl,dd,figure,pre{margin:0;padding:0}ul,ol{list-style:none}a{color:inherit;text-underline-offset:.25em;text-decoration-thickness:1px}:focus-visible{outline:2px solid currentColor;outline-offset:4px;border-radius:2px}img{display:block;max-width:100%;height:auto}
.w{padding-inline:max(18px,3.4vw)}header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 24px;padding-block:14px;font-size:16px;font-weight:500}header a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none}header a:hover{text-decoration:underline}header nav{display:flex;gap:clamp(14px,4vw,26px)}.bel{display:grid;gap:0}.bel li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:2px clamp(24px,4vw,72px);padding-block:18px;border-top:1px solid #f3e7e138}.bel time{color:#e2d2cb}.bel b{font-weight:560;font-size:clamp(18px,1.4vw,22px)}.bel span{display:block;margin-top:2px;color:#eadbd5}@media(max-width:820px){.bel li{grid-template-columns:minmax(0,1fr)}}
.is{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:22px clamp(24px,4vw,72px);margin-top:clamp(40px,7vh,84px);padding-top:clamp(24px,4vh,44px);border-top:1px solid #f3e7e138}.is h2+p{margin-top:10px;font-weight:560;font-size:clamp(18px,1.4vw,22px)}.is .ne{margin-top:12px;color:#e2d2cb}.is .oz{font-size:clamp(20px,1.7vw,27px);line-height:1.4;text-wrap:pretty;max-width:46ch}.is .mad{margin-top:26px}.is .mad li{position:relative;padding:0 0 16px 28px;max-width:62ch}.is .mad li::before{content:"";position:absolute;left:0;top:.52em;width:11px;height:11px;border-radius:50%;background:#ee9a6b}.is .tek{margin-top:12px;font-size:17px;gap:4px 22px}.is .ln{margin-top:24px}@media(max-width:820px){.is{grid-template-columns:minmax(0,1fr)}}
h1{font-size:clamp(40px,6vw,104px);font-stretch:125%;font-weight:560;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}h2{font-size:clamp(28px,3.1vw,54px);font-stretch:118%;font-weight:560;letter-spacing:-.03em;line-height:1.1;text-wrap:balance}h3{font-size:clamp(19px,1.45vw,23px);font-weight:560;letter-spacing:-.01em;line-height:1.3}
.top{padding-block:clamp(20px,5vh,64px) clamp(28px,5vh,56px)}.top.iki{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,72px);align-items:center}
.top p{margin-top:22px;max-width:48ch;font-size:clamp(18px,1.45vw,23px);line-height:1.5}.genis .top p{max-width:62ch}.top img{width:100%;border-radius:10px}
.ln{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.ln a{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border:1px solid currentColor;border-radius:99px;font-weight:500;text-decoration:none;transition:background .3s,color .3s}.ln a:first-child,.ln a:hover{background:#f3e7e1;color:var(--z)}.ln a:first-child:hover{background:none;color:inherit}
.kapak img{width:100%;border-radius:clamp(10px,1.2vw,18px)}
img.tel,.top img.tel{width:100%;border-radius:16.5%/7.6%}.buyut{display:block;cursor:zoom-in;border-radius:14px}.uclu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;max-width:640px;margin-inline:auto}.uclu .tel{box-shadow:0 30px 60px -20px #0009}.uclu .tel:nth-child(1){transform:translate(14%,3%) rotate(-5deg)}.uclu .tel:nth-child(2){z-index:1;transform:scale(1.12)}.uclu .tel:nth-child(3){transform:translate(-14%,3%) rotate(5deg)}
.kunye{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px clamp(18px,3vw,48px);margin-top:clamp(28px,5vh,56px);padding-block:22px;border-block:1px solid #f3e7e138}.kunye dt{font-size:16px;color:#e2d2cb}.kunye dd{margin-top:4px;font-weight:560;line-height:1.35}
.b{padding-block:clamp(44px,8vh,96px) 0}.b>h2+*{margin-top:clamp(22px,3.6vh,40px)}.b>.gir{max-width:64ch}.b>.gir+*{margin-top:28px}.not{margin-top:22px;max-width:70ch;font-size:16px;color:#e2d2cb}
.metin{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:18px clamp(24px,4vw,72px)}.metin.b>h2+*{margin-top:0}.metin p{max-width:62ch;font-size:clamp(18px,1.3vw,21px)}.metin p+p{margin-top:16px}
.isler{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(24px,4vw,72px)}.isler li{padding-block:22px 26px;border-top:1px solid #f3e7e138}.isler p{margin-top:8px;max-width:52ch;color:#eadbd5}
.teller{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(32px,5vh,56px) clamp(18px,3vw,52px)}.teller h3{margin-top:20px}.teller p,.galeri p{margin-top:6px;color:#eadbd5;line-height:1.5}
.galeri{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(28px,5vh,52px) clamp(18px,2.4vw,40px)}.galeri img{width:100%;border-radius:clamp(8px,1vw,14px)}.galeri li:first-child:nth-last-child(odd){grid-column:1/-1}.galeri h3{margin-top:16px}.galeri p{max-width:58ch}
.yol+.yol{margin-top:clamp(32px,5vh,52px)}.yol ol{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));margin-top:20px}.yol li{position:relative;padding:26px 22px 0 0;border-top:2px solid #f3e7e14d}.yol li::before{content:"";position:absolute;top:-8px;left:0;width:14px;height:14px;border-radius:50%;background:#ee9a6b;box-shadow:0 0 0 6px var(--z)}.yol li:last-child{border-top-color:transparent}.yol b{display:block;font-weight:560;line-height:1.3}.yol li span{display:block;margin-top:6px;font-size:16.5px;line-height:1.5;color:#eadbd5}
.kod{overflow-x:auto;padding:clamp(18px,2.2vw,32px);border-radius:12px;background:#0000004d;font:15px/1.7 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:4}.kod i{font-style:normal;color:#e9a27a}
.dene{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:28px clamp(24px,4vw,72px);align-items:start}.dene label{display:block;font-weight:560}.dene input{width:100%;margin-top:10px;min-height:54px;padding:0 18px;border:1px solid #f3e7e18c;border-radius:12px;background:#00000038;color:inherit;font:inherit}.hazir{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.hazir button{min-height:44px;padding:8px 18px;border:1px solid #f3e7e166;border-radius:22px;background:none;color:inherit;font:inherit;font-size:16px;line-height:1.3;text-align:left;cursor:pointer;transition:background .25s,color .25s}.hazir button:hover,.hazir button[aria-pressed=true]{background:#f3e7e1;color:var(--z)}
.sonuc{margin-top:26px;padding-top:20px;border-top:1px solid #f3e7e138}.sonuc p{margin-top:6px;font-size:clamp(19px,1.5vw,23px);font-weight:500;line-height:1.45}
.belge li{padding-block:16px 18px;border-top:1px solid #f3e7e138}.belge div{display:flex;justify-content:space-between;gap:16px;font-variant-numeric:tabular-nums}.belge p{margin-top:8px;font-size:16.5px;line-height:1.55;color:#e2d2cb}.belge .cub{display:block;height:6px;margin-top:10px;border-radius:3px;background:#f3e7e124;overflow:hidden}.belge .cub i{display:block;height:100%;width:100%;transform-origin:0 0;transform:scaleX(0);background:#f3e7e180;transition:transform .7s cubic-bezier(.2,.8,.2,1),background .3s}.belge .sec .cub i{background:#ee9a6b}.belge mark{background:#ee9a6b;color:#1f1322;border-radius:3px;padding:.05em .2em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.tek{display:flex;flex-wrap:wrap;gap:6px 28px;font-size:clamp(19px,1.6vw,25px);font-weight:500}
.sonraki{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:24px;margin-top:clamp(56px,10vh,120px);background:var(--s);text-decoration:none}.sonraki>span{padding:32px max(18px,3.4vw)}.sonraki b{display:block;font-size:clamp(30px,4.4vw,76px);font-stretch:125%;font-weight:560;letter-spacing:-.035em;line-height:1.04}.sonraki img{width:100%;height:clamp(220px,34vw,460px);object-fit:cover}.sonraki:hover b{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.14em}
footer{padding-block:28px 48px;font-size:16px}footer ul{display:flex;flex-wrap:wrap;gap:0 26px;margin-top:6px}footer li a{display:inline-flex;align-items:center;min-height:44px}
@media(max-width:1000px){.teller{grid-template-columns:repeat(2,minmax(0,1fr))}.kunye{grid-template-columns:repeat(2,minmax(0,1fr))}.dene{grid-template-columns:minmax(0,1fr)}
.yol ol{grid-template-columns:minmax(0,1fr)}.yol li,.yol li:last-child{padding:0 0 24px 28px;border-top:0;border-left:2px solid #f3e7e14d;margin-left:6px}.yol li:last-child{border-left-color:transparent;padding-bottom:0}.yol li::before{top:5px;left:-8px}}
@media(max-width:820px){.top.iki{gap:48px}.top.iki,.metin,.sonraki{grid-template-columns:minmax(0,1fr)}.sonraki{gap:0}.metin.b>h2+*{margin-top:0}}
@media(max-width:560px){body{font-size:17px}.isler,.galeri{grid-template-columns:minmax(0,1fr)}header nav{gap:20px}.teller{gap:32px 16px}.teller p{font-size:16px}.uclu{padding-inline:6px}}
@view-transition{navigation:auto}@media(prefers-reduced-motion:reduce){*,*::before,*::after,::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){transition:none!important;animation:none!important}html{scroll-behavior:auto}}`;
const resim = (d, en, boy, alt, ek = 'loading="lazy"') => `<img src="/img/p/${d}.webp" width="${en}" height="${boy}" alt="${kac(alt)}" ${ek} decoding="async">`;
const buyuk = (d, en, boy, alt, ek) => `<a class="buyut" href="/img/p/${d}.webp" target="_blank" rel="noopener" aria-label="${kac(alt)}, görseli büyük aç">${resim(d, en, boy, alt, ek)}</a>`;
const tel = (d, alt, ek = 'loading="lazy"') => resim(d, 580, 1256, alt, ek).replace('<img', '<img class="tel"');
const kapak = p => {
  const k = p.kapak;
  if (k?.tur === 'telefon') return `<div class="uclu">${k.liste.map(d => tel(d, 'Octopus English uygulamasından bir ekran', 'fetchpriority="high"')).join('')}</div>`;
  if (!k) return `<img src="/img/${p.slug}.webp" width="960" height="700" alt="${kac(p.alt)}" fetchpriority="high">`;
  return '';
};
const blok = {
  metin: b => `<section class="b metin"><h2>${kac(b.baslik)}</h2><div>${b.metin.map(x => `<p>${kac(x)}</p>`).join('')}</div></section>`,
  isler: b => `<section class="b"><h2>${kac(b.baslik)}</h2><ul class="isler">${b.liste.map(([a, x]) => `<li><h3>${kac(a)}</h3><p>${kac(x)}</p></li>`).join('')}</ul></section>`,
  telefonlar: b => `<section class="b"><h2>${kac(b.baslik)}</h2><ul class="teller">${b.liste.map(([d, a, x]) => `<li>${tel(d, a + ' ekranı')}<h3>${kac(a)}</h3><p>${kac(x)}</p></li>`).join('')}</ul>${b.not ? `<p class="not">${kac(b.not)}</p>` : ''}</section>`,
  galeri: b => `<section class="b"><h2>${kac(b.baslik)}</h2><ul class="galeri">${b.liste.map(([d, en, boy, a, x]) => `<li>${buyuk(d, en, boy, a)}<h3>${kac(a)}</h3><p>${kac(x)}</p></li>`).join('')}</ul></section>`,
  akis: b => `<section class="b"><h2>${kac(b.baslik)}</h2>${b.yollar.map(([a, l]) => `<div class="yol"><h3>${kac(a)}</h3><ol style="--n:${l.length}">${l.map(([c, x]) => `<li><b>${kac(c)}</b><span>${kac(x)}</span></li>`).join('')}</ol></div>`).join('')}</section>`,
  kod: b => `<section class="b"><h2>${kac(b.baslik)}</h2><p class="gir">${kac(b.giris)}</p><pre class="kod" tabindex="0" aria-label="${kac(b.dosya)}"><code>${kac(b.kod).replace(/(^|\n)(\s*)(#[^\n]*|&quot;&quot;&quot;[^\n]*)/g, '$1$2<i>$3</i>')}</code></pre><p class="not"><a href="${b.adres}" target="_blank" rel="noopener noreferrer">${kac(b.dosya)} dosyasını GitHub'da aç</a></p></section>`,
  dene: b => `<section class="b" id="dene"><h2>${kac(b.baslik)}</h2><p class="gir">${kac(b.giris)}</p><div class="dene"><div><label for="soru">Sorun</label><input id="soru" type="text" autocomplete="off" maxlength="120" value="${kac(b.sorular[0])}"><div class="hazir">${b.sorular.map(q => `<button type="button">${kac(q)}</button>`).join('')}</div><div class="sonuc" aria-live="polite"><h3 id="durum">Bulunan bilgi</h3><p id="yanit"></p></div></div>
<ul class="belge">${b.belge.map(([a, x]) => `<li><div><h3>${kac(a)}</h3><span></span></div><span class="cub"><i></i></span><p>${kac(x)}</p></li>`).join('')}</ul></div><p class="not">${kac(b.not)}</p>
<script>
/* Kosinüs benzerliği: her metin, içindeki harf üçlülerinin sayısından oluşan bir vektöre dönüşür. */
{const $=s=>document.querySelector(s),dur=new Set('bir ve ile bu için olan olarak ise kaç nasıl ne mi mı mu mü miyim mıyım muyum misin nedir hangi ama ancak çok daha en de da ki var yok kadar her benim'.split(' '));
const vek=m=>{const v=new Map();for(const k of m.toLocaleLowerCase('tr').match(/[a-zçğıöşüâîû0-9]+/g)??[]){if(dur.has(k))continue;const s='_'+k.slice(0,6)+'_';for(let i=0;i<s.length-2;i++){const u=s.slice(i,i+3);v.set(u,(v.get(u)??0)+1)}}return v};
const boy=v=>Math.sqrt([...v.values()].reduce((t,x)=>t+x*x,0)),kos=(a,b)=>{let t=0;for(const [k,x] of a)t+=x*(b.get(k)??0);return t/(boy(a)*boy(b)||1)};
const bol=[...document.querySelectorAll('.belge li')].map(el=>{const p=el.querySelector('p'),m=p.textContent;return{el,p,m,v:vek(el.querySelector('h3').textContent+' '+m),c:m.match(/[^.]+[.](?= |$)/g).map(x=>x.trim())}});
const cum=bol.flatMap(b=>b.c.map(vek)),nadir=k=>Math.log(1+cum.length/(1+cum.filter(v=>v.has(k)).length)),ortak=(q,v)=>{let t=0;for(const k of q.keys())if(v.has(k))t+=nadir(k);return t};
const ESIK=${b.esik ?? .2},ara=()=>{const q=vek($('#soru').value),s=bol.map(b=>kos(q,b.v)),en=s.indexOf(Math.max(...s)),var_=s[en]>=ESIK;
bol.forEach((b,i)=>{b.el.className=var_&&i===en?'sec':'';b.el.querySelector('div span').textContent=s[i].toFixed(2).replace('.',',');b.el.querySelector('.cub i').style.transform='scaleX('+Math.min(1,s[i]/.6)+')';b.p.textContent=b.m});
if(var_){const b=bol[en],c=b.c.map(x=>[ortak(q,vek(x)),x]).sort((x,y)=>y[0]-x[0])[0][1],i=b.m.indexOf(c),mk=document.createElement('mark');mk.textContent=c;b.p.replaceChildren(b.m.slice(0,i),mk,b.m.slice(i+c.length));$('#durum').textContent='Bulunan bilgi';$('#yanit').textContent=c}
else{$('#durum').textContent='BİLGİ YOK';$('#yanit').textContent=$('#soru').value.trim()?'Belgede bununla ilgili bir şey yazmıyor. Asistan tahmin yürütmek yerine bunu söylüyor.':'Bir soru yaz.'}
document.querySelectorAll('.hazir button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===$('#soru').value))};
$('#soru').addEventListener('input',ara);document.querySelectorAll('.hazir button').forEach(b=>b.addEventListener('click',()=>{$('#soru').value=b.textContent;ara()}));ara()}
</script></section>`,
};
const sayfa = (renk, bas, ic) => `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
${vp}
${bas}
<style>:root{--z:${renk}}${css}</style>
</head>
<body>
<header class="w"><a href="/">${kisi.ad}</a><nav aria-label="Site"><a href="/#projeler">Projeler</a><a href="/deneyim/">Deneyim</a><a href="/hakkimda/">Hakkımda</a><a href="/#iletisim">İletişim</a></nav></header>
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
    `<main><article class="w${p.kapak?.tur === 'genis' ? ' genis' : ''}">
<div class="top${p.kapak?.tur === 'genis' ? '' : ' iki'}"><div><h1>${kac(p.ad)}</h1><p>${kac(p.giris)}</p><div class="ln">${p.linkler.map(([a, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${kac(a)}</a>`).join('')}</div></div>${kapak(p)}</div>
${p.kapak?.tur === 'genis' ? `<div class="kapak">${buyuk(p.kapak.dosya, p.kapak.en, p.kapak.boy, p.kapak.alt, 'fetchpriority="high"')}</div>` : ''}
<dl class="kunye">${p.kunye.map(([a, x]) => `<div><dt>${kac(a)}</dt><dd>${kac(x)}</dd></div>`).join('')}</dl>
${p.bloklar.map(b => blok[b.tip](b)).join('\n')}
<section class="b"><h2>Kullanılan teknolojiler</h2><ul class="tek">${p.teknoloji.map(t => `<li>${kac(t)}</li>`).join('')}</ul></section>
</article>
${(n => `<a class="sonraki" style="--s:${n.zemin}" href="/projeler/${n.slug}/"><span>Sıradaki proje<b>${kac(n.ad)}</b></span><img src="/img/${n.slug}.webp" width="960" height="700" alt="" loading="lazy" decoding="async"></a>`)(projeler[(projeler.indexOf(p) + 1) % projeler.length])}</main>
<footer class="w"><p><a href="/">${kisi.ad}</a>, yapay zekâ ve yazılım mühendisi adayı.</p><ul><li><a href="/#projeler">Bütün projeler</a></li><li><a href="/hakkimda/">Hakkımda</a></li><li><a href="/#iletisim">Bana ulaş</a></li></ul></footer>`));
}
{
  const yol = '/hakkimda/', url = SITE + yol, H = hakkimda, ln = l => `<a href="${l[1]}"${l[1].startsWith('/') ? '' : ' target="_blank" rel="noopener noreferrer"'}>${kac(l[0])}</a>`;
  fs.mkdirSync('dist' + yol, { recursive: true });
  fs.writeFileSync(`dist${yol}index.html`, sayfa(H.zemin,
    ust({ baslik: H.baslik, aciklama: H.aciklama, yol, gorsel: '/img/og-ana.jpg', alt: `${kisi.ad}, incilerle yazılmış isim`, renk: H.zemin, tur: 'profile' }) + '\n' +
    json({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: kisi.ad, item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Hakkımda', item: url }] },
      { '@type': 'AboutPage', '@id': url, url, name: H.baslik, description: H.aciklama, inLanguage: 'tr', mainEntity: { '@id': PID } }, kisiVeri] }),
    `<main><article class="w">
<div class="top iki"><div><h1>Hakkımda</h1><p>${kac(H.giris)}</p><div class="ln">${H.linkler.map(ln).join('')}</div></div><img src="/img/hakkimda.webp" width="960" height="700" alt="${kac(H.alt)}" fetchpriority="high"></div>
${H.ilkeler.map(x => `<section class="is"><h2>${kac(x.baslik)}</h2><div><p class="oz">${kac(x.ozet)}</p><p class="ne">${kac(x.metin)}</p><div class="ln">${x.linkler.map(ln).join('')}</div></div></section>`).join('\n')}
${blok.isler({ baslik: 'Neler yapabilirim', liste: H.yetkinlik })}
<section class="b"><h2>Eğitim ve belgeler</h2><ul class="bel">${H.belgeler.map(([t, b, x]) => `<li><time>${kac(t)}</time><div><b>${kac(b)}</b><span>${kac(x)}</span></div></li>`).join('')}</ul></section>
</article>
<a class="sonraki" style="--s:${deneyim.zemin}" href="/deneyim/"><span>Sırada<b>Deneyim</b></span><img src="/img/deneyim.webp" width="960" height="700" alt="" loading="lazy" decoding="async"></a></main>
<footer class="w"><p><a href="/">${kisi.ad}</a>, yapay zekâ ve yazılım mühendisi adayı.</p><ul><li><a href="/#projeler">Bütün projeler</a></li><li><a href="/deneyim/">Deneyim</a></li><li><a href="/#iletisim">Bana ulaş</a></li></ul></footer>`));
}
{
  const yol = '/deneyim/', url = SITE + yol, ln = l => `<a href="${l[1]}"${l[1].startsWith('/') ? '' : ' target="_blank" rel="noopener noreferrer"'}>${kac(l[0])}</a>`;
  fs.mkdirSync('dist' + yol, { recursive: true });
  fs.writeFileSync(`dist${yol}index.html`, sayfa(deneyim.zemin,
    ust({ baslik: deneyim.baslik, aciklama: deneyim.aciklama, yol, gorsel: '/img/og-ana.jpg', alt: `${kisi.ad}, incilerle yazılmış isim`, renk: deneyim.zemin, tur: 'article' }) + '\n' +
    json({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: kisi.ad, item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Deneyim', item: url }] },
      { '@type': 'WebPage', '@id': url, url, name: deneyim.baslik, description: deneyim.aciklama, inLanguage: 'tr', about: { '@id': PID } },
      { '@type': 'Person', '@id': PID, name: kisi.ad, url: SITE + '/', sameAs: kisi.hesaplar }] }),
    `<main><article class="w">
<div class="top iki"><div><h1>Deneyim</h1><p>${kac(deneyim.giris)}</p><div class="ln">${deneyim.linkler.map(ln).join('')}</div></div><img src="/img/deneyim.webp" width="960" height="700" alt="${kac(deneyim.alt)}" fetchpriority="high"></div>
${deneyim.isler.map(d => `<section class="is"><div><h2>${kac(d.kurum)}</h2><p>${kac(d.unvan)}</p><p class="ne">${kac(d.tarih)}<br>${kac(d.yer)}</p></div><div><p class="oz">${kac(d.ozet)}</p><ul class="mad">${d.maddeler.map(x => `<li>${kac(x)}</li>`).join('')}</ul><ul class="tek">${d.teknoloji.map(x => `<li>${kac(x)}</li>`).join('')}</ul>${d.linkler ? `<div class="ln">${d.linkler.map(ln).join('')}</div>` : ''}</div></section>`).join('\n')}
</article>
<a class="sonraki" style="--s:${projeler[0].zemin}" href="/#projeler"><span>Sırada<b>Projelerim</b></span><img src="/img/${projeler[0].slug}.webp" width="960" height="700" alt="" loading="lazy" decoding="async"></a></main>
<footer class="w"><p><a href="/">${kisi.ad}</a>, yapay zekâ ve yazılım mühendisi adayı.</p><ul><li><a href="/#projeler">Bütün projeler</a></li><li><a href="/hakkimda/">Hakkımda</a></li><li><a href="/#iletisim">Bana ulaş</a></li></ul></footer>`));
}
fs.writeFileSync('dist/404.html', sayfa('#2a1628', `<title>Sayfa bulunamadı | ${kisi.ad}</title><meta name="robots" content="noindex"><link rel="icon" href="/favicon.svg" type="image/svg+xml">${font}`,
  '<main class="w"><div class="top" style="min-height:60vh"><div><h1>Bu sayfa yok</h1><p>Adres değişmiş ya da yanlış yazılmış olabilir.</p><div class="ln"><a href="/">Ana sayfaya dön</a></div></div></div></main>'));
fs.writeFileSync('dist/robots.txt', onizleme ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  [['/', ['og-ana.jpg']], ['/hakkimda/', ['hakkimda.webp']], ['/deneyim/', ['deneyim.webp']], ...projeler.map(p => [`/projeler/${p.slug}/`, [p.slug + '.webp', ...(p.kapak?.dosya ? [`p/${p.kapak.dosya}.webp`] : []), ...p.bloklar.filter(b => b.tip === 'galeri' || b.tip === 'telefonlar').flatMap(b => b.liste.map(l => `p/${l[0]}.webp`))]])].map(([y, g]) => `<url><loc>${SITE}${y}</loc><lastmod>${bugun}</lastmod>${g.map(x => `<image:image><image:loc>${SITE}/img/${x}</image:loc></image:image>`).join('')}</url>`).join('\n') + '\n</urlset>\n');
console.log(`Tamam: ${3 + projeler.length} sayfa, adres ${SITE}${onizleme ? ' (önizleme: aramaya kapalı)' : ''}`);
