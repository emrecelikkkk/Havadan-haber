GÖKYÜZÜ — KONUMA DAYALI HAVA DURUMU

ÖZELLİKLER
- Cihaz GPS konumu veya şehir/ilçe araması
- Anlık sıcaklık ve hissedilen sıcaklık
- Saatlik tahmin ve 7 günlük tahmin
- Rüzgâr hızı, meteorolojik geldiği yön ve hamle
- Son 15 dakika yağışı, saatlik yağış olasılığı, günlük toplam yağış
- Deniz seviyesi basıncı, yüzey basıncı ve saatlik basınç değişimi
- Nem, UV, görüş, gün doğumu ve gün batımı
- 15 dakikada bir yenileme, internet geri geldiğinde yenileme
- İnternet kesilirse aynı konumdaki son başarılı veri en fazla 24 saatlik sınırla eski veri etiketiyle gösterilir; canlı veri gibi sunulmaz
- PWA ana ekrana ekleme ve uygulama kabuğu önbelleği

VERİ KAYNAĞI
Open-Meteo Forecast API. Değerler sayısal hava tahmin modelinden gelir; resmi meteoroloji istasyonunun anlık gözlemi olarak sunulmaz. GPS koordinatı cihazdan alınır. Şehir araması Open-Meteo Geocoding API kullanır.

KURULUM
1. Klasör içeriğini HTTPS destekleyen bir web sunucusuna yükleyin.
2. index.html dosyasını açın ve konum iznini verin.
3. Tarayıcı menüsünden Ana ekrana ekle / Uygulamayı yükle seçeneğini kullanın.
4. Konum izni verilmiyorsa Konumu değiştir üzerinden şehir arayın.

TEST
Node.js 18+ ile proje klasöründe:
  node --test tests/weather.test.cjs

SINIRLAR
- Hava tahmini yüzde 100 doğruluk garantisi vermez.
- Bu paket gerçek Android cihaz üzerinde test edilmiş değildir. Otomatik mantık testleri ve API şema uyumluluğu kontrol edilmiştir; cihaz GPS, ağ koşulları ve PWA kurulumu gerçek telefonda ayrıca denenmelidir.
- Ücretsiz Open-Meteo servisi ve internet erişimi gereklidir. Çevrimdışı modda yeni hava verisi alınamaz.
- Güncel koşullar da modelin en yakın 15 dakikalık veri çözünürlüğüne dayanabilir; istasyon gözlemi değildir.
