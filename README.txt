HAVA & RADAR — RÜZGÂR VERİSİ DÜZELTİLMİŞ SÜRÜM

Bu paket önceki hava durumu uygulamasının dosyalarını temel alır. Debi/OCR içermez.

ÖNEMLİ VERİ AYRIMI
- Uygulamanın Open-Meteo üzerinden aldığı mevcut koşullar sayısal hava tahmin modelidir; meteoroloji istasyonunun doğrudan gözlemi değildir.
- 10 m rüzgâr, standart yüzey rüzgâr seviyesinde gösterilir.
- 80 m rüzgâr ayrı bir üst-seviye model değişkenidir; 10 m ölçümüyle karıştırılmaz.
- Rüzgâr yönü meteorolojik konvansiyona göre geldiği yönü gösterir. Akış oku 180 derece tersine çevrilerek estiği yönü gösterir.
- Hamle (gust) API'nin 10 m hamle alanından doğrudan alınır. Önceki 1.72 kalibrasyon katsayısı ve hız*1.4 tahmini kaldırılmıştır.
- API alanı eksikse 'veri yok' gösterilir; sıfır veya tahmini değer uydurulmaz.
- Ekranda veri kaynağının sayısal tahmin modeli olduğu açıkça belirtilir.

KURULUM
1) ZIP'i açın; tüm dosyaları aynı klasörde tutun.
2) HTTPS destekli statik sunucuya yükleyin.
3) index.html dosyasını açın. Android Chrome menüsünden Ana ekrana ekleyebilirsiniz.
4) GPS izni verirseniz konumunuz kullanılır.

TEST
Node.js 18+ ile klasörde:
  node --test tests/weather-wind.test.cjs

SINIRLAR
- Testler rüzgâr verisi dönüştürme kurallarını, yön hesabını, eksik veri davranışını ve entegrasyon bağlantılarını kontrol eder.
- Bu paket için canlı MGM istasyon gözlemi entegrasyonu yoktur. Resmî istasyon gözlemi iddiasında bulunmaz.
- Canlı API ve Android cihazda uçtan uca doğrulama, kullanıcının barındırma/operatör koşullarında ayrıca yapılmalıdır.
- Hiçbir hava tahmini %100 doğruluk garantisi veremez. Resmî uyarılar için MGM takip edilmelidir.
