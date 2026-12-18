HAVA DURUMU — SADE SÜRÜM

Bu sürüm yalnızca hava durumu içindir. Tek hava kaynağı olarak Open-Meteo tahmin API'sini kullanır. Şehir/ilçe arama, GPS, güncel durum, saatlik tahmin ve 7 günlük tahmin içerir.

KURULUM
1) ZIP'i açın ve içindeki dosyaların tamamını aynı klasörde tutun.
2) HTTPS destekli statik sunucuya yükleyin (GitHub Pages, Netlify veya kendi sunucunuz).
3) index.html sayfasını açın. Android Chrome menüsünden Ana ekrana ekle seçilebilir.
4) file:// ile açıldığında GPS/PWA kısıtları olabilir; HTTPS önerilir.

VERİ GÜVENİLİRLİĞİ
- API yanıtı zorunlu alanlar ve dizi uzunlukları açısından doğrulanır.
- Yeni istek önceki isteği iptal eder; geç gelen eski yanıt ekrana yazılmaz.
- Ağ hatasında yalnızca aynı koordinatın son başarılı kaydı gösterilir ve eski olduğu açıkça belirtilir.
- API verisi yoksa uydurma sıcaklık veya tahmin gösterilmez.
- Hava tahmini doğası gereği kesin değildir; resmî uyarılar için MGM kontrol edilmelidir.

TEST
Node.js 18+ ile: node --test tests/weather.test.cjs

Not: Bu paket test edilebilir kaynak kodudur. Gerçek telefon, operatör ağı ve canlı API koşulları her kullanıcı cihazında ayrıca doğrulanmalıdır.
