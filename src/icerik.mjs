// Sitenin arama motorlarına görünen bilgileri ve proje sayfalarının içeriği. Metin değiştirmek için burayı düzenle.
// Her projenin 'bloklar' listesi sayfada yukarıdan aşağıya sırayla çizilir. Blok türleri:
//   isler: ne yaptığın | telefonlar, galeri: ekran görüntüleri (public/img/p içinde) | akis: adım adım çalışma şeması
//   kod: koddan bir parça | dene: tarayıcıda çalışan arama örneği | metin: düz anlatım
const GH = 'https://github.com/ymsalih';
export const kisi = {
  ad: 'Muhammed Salih Atiç',
  digerAdlar: ['Salih Atiç', 'Muhammed Salih Atic', 'Salih Atic', 'ymsalih'],
  unvan: 'Yazılım Mühendisi Adayı',
  okul: 'Fırat Üniversitesi',
  baslik: 'Muhammed Salih Atiç | Yapay Zekâ ve Yazılım Mühendisi Adayı',
  aciklama: 'Muhammed Salih Atiç, yapay zekâ odaklı web ve mobil uygulamalar geliştiren yazılım mühendisi adayı. RAG asistanları, Octopus English ve 3D web projeleri.',
  hesaplar: [GH, 'https://www.linkedin.com/in/muhammed-salih-ati%C3%A7-343729296/', 'https://www.instagram.com/salihatic/'],
  bilgiler: ['Yapay zekâ', 'Büyük dil modelleri', 'RAG', 'Python', 'FastAPI', 'Flutter', 'React', 'Next.js', 'ASP.NET Core', 'PostgreSQL'],
};
export const projeler = [
  {
    slug: 'octopus-english', ayrinti: 0, zemin: '#0e3b41', tur: 'MobileApplication',
    ad: 'Octopus English',
    baslik: 'Octopus English: İngilizce Öğrenme Uygulaması | Salih Atiç',
    aciklama: 'Octopus English, Türkçe konuşanlar için geliştirdiğim İngilizce öğrenme uygulaması. Kelime tekrarı, hikâye, telaffuz ve yapay zekâ ile sohbet pratiği.',
    giris: "Türkçe konuşanlar için geliştirdiğim İngilizce öğrenme uygulaması. Kural ezberletmek yerine konuşturuyor, yazdırıyor ve tekrar ettiriyor. App Store ve Google Play'de yayında.",
    alt: 'Octopus English projesini temsil eden, incilerden oluşan 3D ahtapot',
    kapak: { tur: 'telefon', liste: ['octopus-kart', 'octopus-sohbet', 'octopus-telaffuz'] },
    kunye: [['Durum', 'App Store ve Google Play\'de yayında'], ['Platform', 'iOS ve Android, tek kod tabanı'], ['Gelir modeli', 'Ücretsiz, uygulama içi abonelik'], ['App Store puanı', '5,0 / 14 değerlendirme (Aralık 2026)']],
    bloklar: [
      { tip: 'metin', baslik: 'Neden geliştirdim', metin: ['İngilizce öğrenirken kullandığım uygulamaların arayüzleri fazla kalabalıktı ve takıldığım yerlere dokunmuyordu. İhtiyacım olan uygulamayı kendim yazmaya karar verdim.'] },
      { tip: 'isler', baslik: 'Bu projede neler yaptım', liste: [
        ['İki mağazaya tek uygulama', 'iOS ve Android sürümlerini tek bir Flutter kod tabanından çıkarıyorum. iOS derlemeleri Codemagic üzerinden yürüyor.'],
        ['Yapay zekâyı ürüne bağladım', 'Sohbet pratiği ve yazı geri bildirimi Gemini ile, seslendirme Google Cloud TTS ile çalışıyor.'],
        ['Ödeme sistemini kurdum', 'Üç farklı abonelik paketi RevenueCat üzerinden iki mağazada birden yönetiliyor.'],
        ['Güvenliğini sağladım', 'Her istek sunucuda kimlik ve uygulama doğrulamasından geçiyor. Kullanım kotaları ve bütçe uyarıları var.'],
      ] },
      { tip: 'telefonlar', baslik: 'Uygulamanın içi', not: 'Ekranlar uygulamanın tanıtım sitesinden alındı.', liste: [
        ['octopus-kelime', 'Kelime havuzu', 'Kelimeyi İngilizce yazıyorsun, Türkçesi kendiliğinden geliyor.'],
        ['octopus-kart', 'Kartla tekrar', 'Kartı kaydırarak hatırladığını ya da unuttuğunu işaretliyorsun.'],
        ['octopus-dinle', 'Dinle ve yaz', 'Duyduğunu yazıyorsun, yanlış ve eksik kelimeler renkle gösteriliyor.'],
        ['octopus-telaffuz', 'Telaffuz', 'Metni sesli okuyorsun, uygulama kelime kelime kontrol edip puan veriyor.'],
        ['octopus-hikaye', 'Hikâyeler', 'Hikâyenin devamını sen seçiyorsun. Dokunduğun kelimenin anlamı açılıyor.'],
        ['octopus-ceviri', 'Kameradan çeviri', 'Tabelayı kameraya gösteriyorsun, anlamı ve örnek cümlesi geliyor.'],
        ['octopus-sohbet', 'Yapay zekâyla sohbet', 'İngilizce konuşurken gramer hatanı düzeltip nedenini açıklıyor.'],
        ['octopus-rapor', 'Gelişim raporu', 'Günlük seri, öğrenilen kelimeler ve son testlerin tek ekranda.'],
      ] },
      { tip: 'akis', baslik: 'Bir istek nasıl ilerliyor', yollar: [
        ['Kullanıcı sohbete yazdığında', [['Flutter uygulaması', 'Mesajı kullanıcının oturumuyla birlikte gönderiyor.'], ['Doğrulama', 'Sunucu, isteğin gerçek bir kullanıcıdan ve gerçek uygulamadan geldiğini kontrol ediyor.'], ['Kota', 'Kullanım sınırı dolmuşsa istek burada duruyor.'], ['Yapay zekâ', 'Gemini yanıtı ve gramer düzeltmesini üretiyor.'], ['Ekran', 'Yanıt sohbette gösteriliyor, istenirse sesli okunuyor.']]],
      ] },
      { tip: 'metin', baslik: 'Bot saldırısından ne öğrendim', metin: ["4 Kasım 2026'da uygulama bot saldırısına uğradı. Yapay zekâ tarafındaki korumalar dayandı, ama ikinci planda bıraktığım çeviri servisinin kotası bir günde bitti.", 'Bunun üzerine istekleri sunucuda doğrulayan yapıyı kurdum, kullanım kotaları ve bütçe uyarıları ekledim. Yalnızca en kritik servisi korumanın yetmediğini, her dış servisin aynı ciddiyeti istediğini bu olayla öğrendim.'] },
    ],
    teknoloji: ['Flutter', 'Dart', 'Firebase', 'Gemini', 'Google Cloud TTS', 'RevenueCat', 'Codemagic'],
    linkler: [["App Store'da aç", 'https://apps.apple.com/tr/app/id6806376062'], ["Google Play'de aç", 'https://play.google.com/store/apps/details?id=com.owlish.app']],
  },
  {
    slug: 'cevrimdisi-rag-asistani', ayrinti: 1, zemin: '#29311f', tur: 'SoftwareSourceCode',
    ad: 'Çevrimdışı RAG Asistanı',
    baslik: 'Çevrimdışı RAG Asistanı, Foundry Local ile | Salih Atiç',
    aciklama: 'İnternete çıkmadan belgelerden soru yanıtlayan RAG asistanı. Foundry Local, Phi-3.5 Mini, Qwen3 Embedding ve SQLite ile Microsoft Türkiye stajında geliştirildi.',
    giris: 'Belgelerden soru yanıtlayan ve internete hiç çıkmayan bir RAG asistanı. Microsoft Türkiye AI Innovators stajımın bitirme projesi olarak geliştirdim.',
    alt: 'Çevrimdışı RAG asistanını temsil eden, incilerden oluşan 3D mikroçip',
    kunye: [['Nerede', 'Microsoft Türkiye, AI Innovators stajı'], ['Ne zaman', 'Ağustos ve Eylül 2026'], ['Nerede çalışıyor', 'Kullanıcının kendi bilgisayarında'], ['Okuduğu dosyalar', 'PDF, Word ve metin']],
    bloklar: [
      { tip: 'metin', baslik: 'Hangi sorunu çözüyor', metin: ['Kurumsal belgeleri bulutta çalışan bir yapay zekâ asistanına yüklemek çoğu zaman mümkün değildir. Bu projede hem dil modeli hem belgeler kullanıcının bilgisayarında kalıyor, hiçbir veri dışarı gönderilmiyor.'] },
      { tip: 'dene', baslik: 'Belgeye bir soru sor', giris: 'Aşağıdaki kurgusal çalışan el kitabı, projenin kendi örnek belgesi. Bir soru seç ya da yaz: arama, her bölümün soruya ne kadar benzediğini ölçüp en yakın olanı bulsun.',
        not: 'Bu sayfadaki arama, aynı kosinüs hesabını harf üçlüleri üzerinde yapan küçük bir örnek ve tarayıcında çalışıyor. Asıl projede vektörleri Qwen3 Embedding, cevabı Phi-3.5 Mini üretiyor.',
        sorular: ['Yol ücreti nasıl ödenir?', 'Haftada kaç gün evden çalışabilirim?', 'Yıllık izin hakkım kaç gün?', 'Şirkete köpeğimi getirebilir miyim?'],
        belge: [
          ['Yıllık izin hakları', 'Şirketimizde 1 ile 5 yıl arası çalışan personelin yıllık izin hakkı 14 iş günüdür. 5 yıldan fazla çalışanlar için bu süre 20 iş gününe çıkar. İzin talepleri en az 1 hafta önceden İK portalı üzerinden yönetici onayına sunulmalıdır.'],
          ['Uzaktan çalışma', 'Tüm çalışanlar haftada 2 gün uzaktan (evden) çalışma hakkına sahiptir. Uzaktan çalışma günleri genellikle Salı ve Perşembe olarak belirlenmiştir, ancak ekip yöneticisi ile anlaşılarak değiştirilebilir.'],
          ['Yemek ve yol ücretleri', 'Günlük yemek ücreti 250 TL olarak belirlenmiştir ve her ayın ilk iş günü Multinet kartlarına yatırılır. Yol ücreti ise aylık abonman bedeli üzerinden nakit olarak maaşa eklenir.'],
          ['Donanım desteği', 'Şirket, işe yeni başlayan her çalışana bir adet dizüstü bilgisayar, monitör, klavye ve fare seti sağlar. 3 yılı dolduran donanımlar, çalışanın talebi üzerine yenisiyle değiştirilir.'],
        ] },
      { tip: 'isler', baslik: 'Bu projede neler yaptım', liste: [
        ['Modelleri bilgisayarda çalıştırdım', 'Phi-3.5 Mini ve Qwen3 Embedding, Microsoft Foundry Local ile internet olmadan çalışıyor.'],
        ['Vektör aramasını kendim yazdım', 'Hazır bir vektör veritabanı kullanmadım. Vektörler SQLite içinde, benzerlik hesabı kendi kodumda.'],
        ['Uydurma cevabı engelledim', 'Model yalnızca bulunan metne dayanıyor. Cevap belgede yoksa "BİLGİ YOK" diyor.'],
        ['Kullanılabilir bir arayüz yaptım', 'Belge yükleme, sohbet ve kullanılan kaynakları benzerlik puanıyla gösteren Streamlit arayüzü.'],
      ] },
      { tip: 'akis', baslik: 'Nasıl çalışıyor', yollar: [
        ['Belge yüklendiğinde', [['Metni çıkar', 'PDF, Word ya da metin dosyası okunuyor.'], ['Parçala', 'Metin 500 kelimelik, uçları birbirine binen parçalara bölünüyor.'], ['Vektöre çevir', 'Qwen3 Embedding her parçanın anlamını sayılara döküyor.'], ['Sakla', 'Parça ve vektörü SQLite veritabanına yazılıyor.']]],
        ['Soru sorulduğunda', [['Vektöre çevir', 'Soru aynı modelden geçiyor.'], ['Karşılaştır', 'Kosinüs benzerliğiyle en yakın iki parça bulunuyor.'], ['Yanıtla', 'Phi-3.5 Mini yalnızca bu parçalara bakarak Türkçe cevap yazıyor.'], ['Kaynağı göster', 'Cevabın dayandığı metin puanıyla birlikte açılıyor.']]],
      ] },
      { tip: 'kod', baslik: 'Aramanın kalbi', giris: 'İki vektör arasındaki açıyı ölçen bu fonksiyonu hazır bir kütüphaneden almak yerine kendim yazdım. Matematik projenin içinde açıkça duruyor ve sistem ek bir servise bağımlı kalmıyor.', dosya: 'src/retriever.py', adres: GH + '/foundry-local-rag/blob/main/src/retriever.py', kod: `def cosine_similarity(v1, v2):
    """İki vektör (matematiksel dizi) arasındaki benzerliği ölçer."""
    if len(v1) != len(v2):
        return 0.0
    dot_product = sum(a * b for a, b in zip(v1, v2))
    norm_v1 = math.sqrt(sum(a * a for a in v1))
    norm_v2 = math.sqrt(sum(b * b for b in v2))

    if norm_v1 == 0 or norm_v2 == 0:
        return 0.0
    return dot_product / (norm_v1 * norm_v2)` },
    ],
    teknoloji: ['Python', 'Foundry Local', 'Phi-3.5 Mini', 'Qwen3 Embedding', 'SQLite', 'Streamlit'],
    linkler: [["Kodu GitHub'da aç", GH + '/foundry-local-rag']], kod: GH + '/foundry-local-rag', dil: 'Python',
  },
  {
    slug: 'mynet-haber-chatbotu', ayrinti: 2, zemin: '#38243f', tur: 'SoftwareSourceCode',
    ad: 'Mynet Haber Chatbotu',
    baslik: 'Haber Chatbotu: Hibrit Aramalı RAG Projesi | Salih Atiç',
    aciklama: 'Haberleri 25 dakikada bir toplayan ve soruları kaynak linkleriyle yanıtlayan RAG chatbotu. BM25, vektör araması, cross-encoder, FastAPI ve ChromaDB.',
    giris: 'Haberleri RSS kaynaklarından kendisi toplayan ve soruları kaynak linkleriyle yanıtlayan bir RAG chatbotu.',
    alt: 'Haber chatbotunu temsil eden, incilerden oluşan 3D gazete ve sohbet balonu',
    kapak: { tur: 'genis', dosya: 'mynet-3', en: 1350, boy: 620, alt: 'Chatbotun teknoloji haberlerini özetlediği ve kaynak linklerini verdiği ekran' },
    kunye: [['Kod', 'Açık kaynak, GitHub\'da'], ['Haber tarama', '25 dakikada bir, kendiliğinden'], ['Arama', 'Anahtar kelime ve anlam birlikte'], ['Yanıt', 'Kaynak linkleriyle']],
    bloklar: [
      { tip: 'metin', baslik: 'Hangi sorunu çözüyor', metin: ['Dil modeli bugünün haberini bilmez, bilmediğinde de uydurabilir. Bu yüzden cevabın gerçek haber metnine dayanması ve kullanıcının kaynağı görebilmesi gerekiyordu.'] },
      { tip: 'isler', baslik: 'Bu projede neler yaptım', liste: [
        ['Kendi kendine beslenen veri hattı', 'Haber kaynaklarını tarayan, reklamları ayıklayan ve aynı haberi iki kez eklemeyen bir arka plan motoru yazdım.'],
        ['Hibrit arama', 'Kelimeleri yakalayan BM25 ile anlamı yakalayan vektör aramasını birleştirdim.'],
        ['Yeniden sıralama', 'Adayları bir cross-encoder modeliyle soruya göre tekrar puanlayıp yalnızca en ilgilileri modele verdim.'],
        ['Ayrık mimari', 'Arka uç FastAPI, arayüz Gradio. İkisi HTTP üzerinden konuşuyor, biri değişince öteki etkilenmiyor.'],
      ] },
      { tip: 'galeri', baslik: 'Chatbot çalışırken', liste: [
        ['mynet-1', 1400, 620, 'Hazır sorularla başlangıç', 'Kullanıcı kendi sorusunu yazabiliyor ya da hazır bir soruyla başlıyor.'],
        ['mynet-2', 1350, 620, 'Haberlerden derlenen yanıt', 'Yanıt konulara ayrılıyor ve her bilginin yanında dayandığı kaynağın numarası duruyor.'],
      ] },
      { tip: 'akis', baslik: 'Nasıl çalışıyor', yollar: [
        ['Her 25 dakikada bir', [['Tara', 'RSS kaynaklarındaki yeni haberler bulunuyor.'], ['Temizle', 'Haber sayfasından reklam ve gereksiz etiketler ayıklanıyor.'], ['Parçala', 'Metin 450 karakterlik parçalara bölünüyor.'], ['Vektöre çevir', 'multilingual-e5-large her parçayı 1024 sayıya döküyor.'], ['Sakla', 'Parçalar ChromaDB veritabanına yazılıyor.']]],
        ['Soru geldiğinde', [['Yönlendir', 'Sorunun kategorisi tahmin ediliyor.'], ['İki yoldan ara', 'BM25 kelimelere, vektör araması anlama bakıyor.'], ['Birleştir', 'İki liste Reciprocal Rank Fusion ile tek listeye iniyor.'], ['Yeniden sırala', 'Cross-encoder adayları soruyla birlikte puanlıyor.'], ['Yanıtla', 'Gemini 2.5 Flash cevabı kaynaklarıyla yazıyor.']]],
      ] },
      { tip: 'kod', baslik: 'İki aramayı birleştiren kısım', giris: 'BM25 ve vektör aramasının puanları farklı ölçeklerde, doğrudan toplanamaz. Bu yüzden puana değil sıraya bakıyorum: iki listede de üstte çıkan haber en çok puanı alıyor.', dosya: 'mynet_chatbott.ipynb', adres: GH + '/Mynet_chatbot/blob/main/mynet_chatbott.ipynb', kod: `rrf_scores = {}

for rank, idx in enumerate(bm25_top_indices):
    doc_id = all_ids[idx]
    rrf_scores[doc_id] = rrf_scores.get(doc_id, 0) + (1 / (rank + 60))

for rank, doc_id in enumerate(vector_top_ids):
    rrf_scores[doc_id] = rrf_scores.get(doc_id, 0) + (1 / (rank + 60))

# RRF ile en iyi adayları bulalım (Cross-Encoder için havuz)
sorted_rrf = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)[:15]` },
    ],
    teknoloji: ['Python', 'FastAPI', 'ChromaDB', 'BM25', 'Cross-Encoder', 'Gemini 2.5 Flash', 'LangChain', 'Gradio'],
    linkler: [["Kodu GitHub'da aç", GH + '/Mynet_chatbot']], kod: GH + '/Mynet_chatbot', dil: 'Python',
  },
  {
    slug: 'raman-petrol', ayrinti: 3, zemin: '#4a2c1c', tur: 'SoftwareSourceCode',
    ad: 'Raman Petrol',
    baslik: 'Raman Petrol: Kaydırmalı 3D Web Sitesi | Salih Atiç',
    aciklama: 'Batman petrolünün kuyudan tankere yolculuğunu anlatan kaydırmalı 3D web sitesi. React Three Fiber ile yapıldı, hackathonda 31 ekip arasında birinci oldu.',
    giris: 'Batman petrolünün kuyudan tankere yolculuğunu, sayfayı kaydırdıkça ilerleyen bir 3D sahneyle anlatan web sitesi. AWS Student Builder Group hackathonunda 31 ekip arasında birinci oldu.',
    alt: 'Raman Petrol projesini temsil eden, incilerden oluşan 3D petrol pompası',
    kapak: { tur: 'genis', dosya: 'raman-acilis', en: 1280, boy: 720, alt: 'Raman Petrol sitesinin açılışı: gün batımında çalışan petrol pompası' },
    kunye: [['Sonuç', '31 ekip arasında birinci'], ['Yarışma', 'AWS Student Builder Group front-end hackathonu'], ['Süre', '4 saat'], ['Ekip', 'Yusuf Erdem Aykaç ve ben']],
    bloklar: [
      { tip: 'metin', baslik: 'Fikir nereden çıktı', metin: ["Batman'da petrol bir haber başlığı değil, gündelik hayatın parçası. Kurgusal bir petrol şirketi üzerinden o emeğin görünmeyen yolculuğunu anlatmak istedik."] },
      { tip: 'galeri', baslik: 'Kaydırdıkça ilerleyen yolculuk', liste: [
        ['raman-yeralti', 1280, 720, 'Yer altına iniş', 'Kamera kuyu borusunu izleyerek 1.361 metreye iniyor. Derinlik göstergesi canlı olarak artıyor.'],
        ['raman-rafineri', 1280, 720, 'Rafineri', 'Petrol yüzeye çıkıp rafineriye ulaşıyor. Tesisin modeli kodla üretildi.'],
        ['raman-tanker', 1280, 720, 'Tanker', 'Dolan variller tankere yükleniyor ve yola çıkıyor.'],
        ['raman-gecis', 1280, 720, 'Yolculuktan şirkete', 'Anlatı bitince sahne, şirketin tanıtım bölümüne bağlanıyor.'],
        ['raman-tarih', 1280, 720, 'Kaya içinde tarih', 'Şirketin hikâyesi bir karot numunesinde: aşağı indikçe eski yıllara gidiliyor.'],
      ] },
      { tip: 'isler', baslik: 'Projede neler yaptık', liste: [
        ['Kaydırmayla yönetilen kamera', 'Bütün yolculuk tek bir 3D sahnede geçiyor, kesinti ya da sayfa geçişi yok.'],
        ['Kodla üretilen modeller', 'Pompa, rafineri ve tanker hazır model değil, kendi kodumuzla oluşturuldu.'],
        ['Telefona ayrı kamera yolu', 'Dikey ekranda sahne kırpılmıyor, kamera kendi rotasını izliyor.'],
        ['Hız ve erişilebilirlik', 'Çözünürlük cihaza göre değişiyor, görünmeyen parçalar çizilmiyor, hareketi azaltma ayarı destekleniyor.'],
      ] },
    ],
    teknoloji: ['React', 'Three.js', 'React Three Fiber', 'GSAP', 'Lenis', 'Tailwind CSS', 'Vite', 'AWS Amplify'],
    linkler: [['Canlı siteyi aç', 'https://raman-petrol.amplify.app'], ["Kodu GitHub'da aç", 'https://github.com/YerdemA/raman-petrol']], kod: 'https://github.com/YerdemA/raman-petrol', dil: 'JavaScript',
  },
];

/* Deneyim sayfası. Ana sayfadaki kısa hali src/index.html içindeki "deneyim" bölümünde. */
export const deneyim = {
  zemin: '#26284a',
  baslik: 'Deneyim: Microsoft Türkiye, TEİAŞ ve ISETIA | Salih Atiç',
  aciklama: 'Muhammed Salih Atiç staj deneyimi: Microsoft Türkiye yapay zekâ stajı, TEİAŞ kurumsal BT stajı ve ISETIA Teknoloji ASP.NET Core stajı.',
  giris: 'Üç farklı kurumda staj yaptım: önce bir yazılım şirketinde web geliştirme, sonra büyük bir kamu kurumunda kurumsal BT, son olarak Microsoft Türkiye programında yapay zekâ.',
  alt: 'Deneyimi temsil eden, incilerden oluşan 3D staj kartı',
  linkler: [["LinkedIn profilimi aç", 'https://www.linkedin.com/in/muhammed-salih-ati%C3%A7-343729296/'], ['Bana ulaş', '/#iletisim']],
  isler: [
    {
      kurum: 'Microsoft Türkiye', unvan: 'AI Software Engineering Intern', tarih: 'Ağustos – Eylül 2026', yer: 'AI Innovators Internship Program, uzaktan',
      ozet: 'Şirket belgelerinden cevap veren ve internete hiç çıkmayan bir yapay zekâ asistanını baştan sona geliştirdim.',
      maddeler: [
        'Python ile belgeleri okuyan, parçalara bölen ve her parçayı vektöre çeviren bir veri hattı kurdum.',
        'Vektörleri SQLite içinde sakladım, en ilgili metni bulan kosinüs benzerliği aramasını kendim yazdım.',
        "Dil modellerini Microsoft Foundry Local ile bilgisayarın kendi donanımında çalıştırdım, böylece hiçbir veri cihazdan çıkmadı.",
        'Cevapları kaynak belgeye dayandırarak modelin uydurmasını azalttım. Programı Ekim 2026 tarihli tamamlama sertifikasıyla bitirdim.',
      ],
      teknoloji: ['Python', 'Foundry Local', 'Phi-3.5 Mini', 'Qwen3 Embedding', 'SQLite', 'Streamlit'],
      linkler: [['Projeyi incele', '/projeler/cevrimdisi-rag-asistani/'], ["Kodu GitHub'da aç", GH + '/foundry-local-rag']],
    },
    {
      kurum: 'TEİAŞ', unvan: 'Yazılım Mühendisliği Stajyeri', tarih: 'Haziran – Temmuz 2026', yer: 'Türkiye Elektrik İletim A.Ş., Batman, ofiste',
      ozet: 'Türkiye elektriğini taşıyan kurumda, büyük ölçekli bir BT altyapısının nasıl işlediğini içeriden gördüm.',
      maddeler: [
        'Kurumsal BT iş akışlarını ve yazılım geliştirme süreçlerini yerinde inceledim.',
        'Teknik ekiplerle birlikte sistem sorunlarının giderilmesine ve proje gereksinimlerinin yazılmasına destek verdim.',
        'Yazılım altyapısının bakım süreçlerinde görev aldım, kurum standartlarına uygun teknik raporlar hazırladım.',
      ],
      teknoloji: ['Kurumsal BT', 'Yazılım mimarisi', 'Gereksinim analizi', 'Teknik dokümantasyon'],
    },
    {
      kurum: 'ISETIA Teknoloji', unvan: 'Yazılım Mühendisliği Stajyeri', tarih: 'Temmuz – Eylül 2025', yer: 'Ofiste',
      ozet: 'Kullanıcı rolleri olan bir görev yönetim sistemini ASP.NET Core ile sıfırdan geliştirdim.',
      maddeler: [
        'ASP.NET Core ve Razor Pages ile görev, proje ve kullanıcı yönetimi ekranlarını yazdım. Yönetici ve kullanıcı rollerinin yetkilerini ayırdım.',
        'Veritabanı işlemlerini Entity Framework Core ile yönettim, katmanlı mimari ve temiz kod prensiplerine göre çalıştım.',
        'Git ve GitHub ile sürüm kontrolü yaptım, hata ayıklama ve kodu yeniden düzenleme süreçlerinde yer aldım.',
      ],
      teknoloji: ['C#', 'ASP.NET Core', 'Razor Pages', 'Entity Framework Core', 'MSSQL', 'Bootstrap'],
      linkler: [["Kodu GitHub'da aç", GH + '/TaskTracker']],
    },
  ],
};

/* Hakkımda sayfası */
export const hakkimda = {
  zemin: '#0f2c31',
  baslik: 'Hakkımda: Yapay Zekâ ve Yazılım Mühendisi Adayı | Muhammed Salih Atiç',
  aciklama: 'Muhammed Salih Atiç kimdir, nasıl çalışır, neler yapabilir? Yayındaki uygulaması, yapay zekâ projeleri, eğitimi ve belgeleriyle.',
  giris: "Fırat Üniversitesi'nde yazılım mühendisliği son sınıf öğrencisiyim. Yapay zekâyı merak ettiğim için öğreniyor, işe yaradığını görmek için ürüne dönüştürüyorum. Nasıl çalıştığımı en iyi projelerim anlatır.",
  alt: 'İncilerle yazılmış Muhammed Salih Atiç ismi',
  linkler: [['Projeleri incele', '/#projeler'], ['Bana ulaş', '/#iletisim']],
  ilkeler: [
    { baslik: 'Gerçek bir sorundan başlarım', ozet: "Octopus English'i, kendi İngilizce öğrenme sorunumu çözmek için geliştirdim.",
      metin: "Kullandığım uygulamalar kalabalıktı ve takıldığım yerlere dokunmuyordu. Kelime havuzu, telaffuz puanı ve yapay zekâyla sohbet bu ihtiyaçtan çıktı. Uygulama bugün App Store ve Google Play'de yayında.", linkler: [['Octopus English', '/projeler/octopus-english/']] },
    { baslik: 'Kara kutuyla yetinmem', ozet: 'Kullandığım şeyin nasıl çalıştığını bilmek isterim, gerekirse kendim yazarım.',
      metin: 'Microsoft Türkiye stajımdaki asistanda hazır bir vektör veritabanı kullanmak yerine benzerlik aramasını kendim yazdım. Haber chatbotunda ise kelime ve anlam aramasını birleştirip sonuçları bir kez daha sıralattım.', linkler: [['Çevrimdışı RAG Asistanı', '/projeler/cevrimdisi-rag-asistani/'], ['Mynet Haber Chatbotu', '/projeler/mynet-haber-chatbotu/']] },
    { baslik: 'Yayından sonrasını da üstlenirim', ozet: 'Uygulamam bot saldırısına uğradığında sorunu bulup kapatan da bendim.',
      metin: "Kasım 2026'da çeviri servisinin kotası bir günde tükendi. Her isteği sunucuda doğrulayan yapıyı kurdum, kullanım sınırları ve bütçe uyarıları ekledim. Her dış servisin aynı ciddiyetle korunması gerektiğini bu olayla öğrendim.", linkler: [['Bu olayı oku', '/projeler/octopus-english/']] },
    { baslik: 'Ekiple, baskı altında iş çıkarırım', ozet: 'Dört saatlik bir hackathonda 31 ekip arasında birinci olduk.',
      metin: "İki kişilik ekibimizle Raman Petrol'ü geliştirdik: ziyaretçiyi petrol kuyusundan tankere götüren, kaydırdıkça ilerleyen bir 3D web sitesi. Yarışmayı AWS Student Builder Group düzenledi.", linkler: [['Raman Petrol', '/projeler/raman-petrol/']] },
  ],
  yetkinlik: [
    ['Yapay zekâ', 'Belgeden cevap veren asistanlar, hibrit arama ve dil modeli entegrasyonu. Python, Gemini, Phi-3.5, LangChain, ChromaDB.'],
    ['Mobil uygulama', 'iOS ve Android için tek kodla geliştirme, abonelik ve mağaza yayını. Flutter, Dart, Firebase, RevenueCat.'],
    ['Web ve 3D', 'Yönetim panelleri, tanıtım siteleri ve 3D anlatımlar. Next.js, React, TypeScript, Three.js, GSAP.'],
    ['Arka uç ve veri', 'API, yetkilendirme ve veritabanı tasarımı. FastAPI, ASP.NET Core, PostgreSQL, Supabase, SQLite.'],
  ],
  belgeler: [
    ['Mayıs 2027, beklenen', 'Fırat Üniversitesi', 'Yazılım Mühendisliği, lisans'],
    ['Aralık 2026', 'AWS Student Builder Group Başarı Sertifikası', 'Fırat Üniversitesi topluluğu'],
    ['Ekim 2026', 'AI Innovators Internship Program', 'Tamamlama sertifikası, Microsoft Türkiye'],
    ['Mayıs 2026', 'Büyük Dil Modelleri ve İleri NLP Uygulamaları Kariyer Atölyesi', '40 saat, BTK Akademi ve Fırat Teknokent'],
  ],
};
