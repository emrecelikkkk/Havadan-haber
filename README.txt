HAVA & RADAR ANALİZİ — İYİLEŞTİRİLMİŞ SÜRÜM

Bu paket yalnızca hava durumu uygulamasıdır. Debi/ölçüm/OCR özelliği içermez.

DOSYALAR
- index.html: Uygulama arayüzü
- app.js: Hava verisi, konum, radar ve etkileşimler
- core.js: Hava kodları, yağış ve yardımcı hesaplamalar
- styles.css: Görsel tasarım ve mobil düzen
- manifest.webmanifest, icon.svg, sw.js: PWA kurulum ve uygulama kabuğu önbelleği
- tests/: Otomatik temel testler

ÇALIŞTIRMA
1. Klasörü bir HTTPS web sunucusuna yükle (GitHub Pages, Netlify veya kendi sunucun).
2. index.html dosyasını aç.
3. Telefon tarayıcısında menüden "Ana ekrana ekle" seçeneğini kullan.
4. Konum izni verirsen bulunduğun yerin tahmini yüklenir; izin vermezsen varsayılan Kahramanmaraş açılır.

Not: Service Worker ve PWA kurulumunun çalışması için HTTPS gerekir. file:// üzerinden açıldığında PWA/çevrimdışı kabuk özellikleri devreye girmez.

İYİLEŞTİRMELER
- Ana hava API yanıtı eksik/bozuksa geçersiz veriyi işleme almama.
- Aynı koordinat için en fazla 6 saatlik son başarılı ana tahmini yerel önbellekten gösterme; eski veri açıkça etiketlenir.
- Model verisi yoksa model karşılaştırma puanını üretmeme; eksik modeli gerçek modelmiş gibi saymama.
- Leaflet/harita CDN'i yüklenmese bile ana hava tahmininin çalışmasına izin verme.
- Bağlantı geri geldiğinde, sekme yeniden görünür olduğunda ve 20 dakikada bir görünür sekmede yenileme.
- Service Worker yalnızca uygulama kabuğunu önbelleğe alır; API hava verilerini eskiymiş gibi cache-first sunmaz.

TEST
Node.js 18+ ile klasörde:
  node --test tests/weather-core.test.cjs

Sınırlar
- Hava tahmini doğası gereği kesin değildir. Bu paket %100 meteorolojik doğruluk garantisi vermez.
- Bu çalışma ortamında gerçek Android tarayıcı/cihaz üzerinde uçtan uca test yapılamadı. Otomatik testler JavaScript sözdizimini, temel hava yardımcı fonksiyonlarını ve HTML-JS kimlik eşleşmelerini kapsar.
- Hava verileri Open-Meteo, radar katmanı RainViewer, harita Leaflet/OpenStreetMap servislerine bağlıdır. Bu servislerin erişilebilirliği ve güncelleme sıklığı uygulama dışındadır.
