# Muhammed Salih Atiç, kişisel site

Kütüphanesiz WebGL2 ile yazılmış portfolyo. Bağımlılığı yok, `build.mjs` siteyi `dist/` klasörüne üretir.

## Yayına alma (Vercel)

1. Bu klasörü GitHub'da yeni bir repoya yükle.
2. vercel.com adresinde **Add New > Project** de ve repoyu seç. Ayarlar `vercel.json` içinde hazır, **Deploy** yeterli.
3. Alan adı alırsan **Settings > Domains** bölümünden ekle, sonra **Redeploy** yap. Site adresi bütün sayfalarda ve site haritasında kendiliğinden güncellenir.

Önizleme yayınları arama motorlarına kapalıdır, yalnızca asıl yayın dizine eklenir.

## Google'a tanıtma

1. search.google.com/search-console adresinde siteni **URL öneki** olarak ekle.
2. Doğrulamada **HTML etiketi** yöntemini seç. Etiketteki `content` değerini Vercel'de **Settings > Environment Variables** altına `GOOGLE_SITE_VERIFICATION` adıyla ekle, **Redeploy** yap, sonra **Doğrula** de.
3. **Site Haritaları** bölümüne `sitemap.xml` yaz ve gönder.
4. **URL Denetimi** ile ana sayfayı ve dört proje sayfasını tek tek aratıp **Dizine eklenmesini iste** de.

## Nerede ne var

| Dosya | İçerik |
| --- | --- |
| `src/index.html` | Ana sayfa |
| `src/icerik.mjs` | Arama başlıkları, açıklamalar proje sayfalarının ve deneyim sayfasının bütün içeriği |
| `public/img/p/` | Proje sayfalarındaki ekran görüntüleri |
| `public/img/t/` | Ana sayfadaki küçük önizlemeler |
| `public/` | Yazı tipleri, görseller, simge |
| `build.mjs` | Sayfaları, site haritasını ve yapılandırılmış veriyi üretir |

## Proje sayfasına görsel eklemek

1. Görseli `.webp` olarak `public/img/p/` klasörüne koy.
2. `src/icerik.mjs` içinde projenin `bloklar` listesine bir `galeri` ekle: `{ tip: 'galeri', baslik: 'Başlık', liste: [['dosya-adi', genişlik, yükseklik, 'Görselin adı', 'Bir cümlelik açıklama']] }`

Bilgisayarında denemek için: `npm run preview`

Yazı tipi: Mona Sans (SIL Open Font License). Simgeler: Tabler Icons (MIT), Simple Icons (CC0). Logolar sahiplerinin markasıdır.
