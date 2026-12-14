# İçerik Ve Bütünleştirme · 13 Aralık 2026

## Kapsam Kararı

Kullanıcı T17–T18’in kapatılmasını ve Android fiziksel cihaz testinin çıkarılmasını istedi. Görevler mevcut iPhone/web/otomatik kanıtlarla kapatıldı. Android’de çalıştırılmış gibi sonuç yazılmadı. Son iPhone izin reddi deneyi için de fiziksel sonuç alınmadı; otomatik hata senaryoları ayrı tutuldu.

## T19 · İçerik İyileştirmesi

- Son sürümde 60 mekân/kıyı fotoğrafı, üç açıkça etiketlenen çevre fotoğrafı ve Yenikapı bölge kapağı vardır. Toplam 64 benzersiz görselin tarayıcıda yüklendiği doğrulandı.
- Üretici/kaynak/lisans atıfları uygulama detayında, Ayarlar’da ve [görsel listesinde](ASSET_CREDITS.md) bulunur. Adminin farklı fotoğrafı korunur.
- Barış Manço Evi’nin resmî belediye sayfasından adres ve çevrim içi bilet notu eklendi. Bu notun kontrol tarihi 13 Aralık’tır; kataloğun ilk araştırma tarihi olan 3 Aralık değiştirilmedi.
- Fotoğrafın kamera koordinatı giriş kapısı koordinatı olarak kullanılmadı. Mevcut işaretler yaklaşık konum olmaya devam eder.
- Beş kategori boşluğu yeniden araştırıldı. Bu oturumda bunları canlı erişim/yerel izin koşullarıyla yeterince doğrulayan kanıt elde edilmedi; boşluklar tahminle doldurulmadı. Sarıyer/Tarabya için eski resmî olta rehberi/denetim kaydı bulundu; bu kayıt tek başına güncel av izni sayılmadı.

**T19 kapatıldı:** son sürüm görsel incelemesi ve doğru niteliklendirme tamamlandı. Giriş kapısı saha doğrulaması ve ek kategori araştırması bu sürümün vaatleri arasında değildir; yaklaşık konum ve gerekçeli boşluklar açıkça sunulur. [Kapanış kaydı](RELEASE_ACCEPTANCE.md).

## T20 · Birleştirilen Akışlar

- Hesap/favori veya topluluk isteği başarısız olsa bile başarılı gelen ortak katalog gösterilir. Kısmi yükleme hatası ve yeniden deneme eylemi korunur.
- Açık yer/yazı detayları yenilenen veriye bağlanır. Kullanıcının artık erişemediği yazı veya silinen yerin eski detayı açık kalmaz.
- Yönetici yetkisi kaldırıldığında açık içerik editörü kapanır. İlgisiz bir veri yenilemesi gönderilmemiş yeni yazı/giriş formunu sıfırlamaz.
- Eksik bölge/aktivite bir boş sayfa yerine geri dönüşlü açıklama gösterir. Eksik kategori/kaynak bağlantısı detay ekranını çökertmez.
- Başarısız görsel başka bir URL’ye güncellendiğinde tekrar yüklenebilir. Boş görselde yedek görünüm gösterilir.
- Başlangıç verisi üreticisi bütün veri modüllerini derler; yeni süre/fotoğraf modülleri yüzünden seed üretimi bozulmaz. Yeniden kurulum yönetici düzenlemelerini ezmez.

## T21 · Kanıtlar

| Kontrol | Kanıt / sonuç |
| --- | --- |
| Otomatik testler | 58 test geçti; çevre fotoğraflarının mekân fotoğrafı diye gösterilmediği ayrıca test edildi. Üretim Context kodu; kısmi servis hatası, hesap A→B yarışı, detay yenileme, rol geri alma senaryolarıyla da çalıştırıldı. Sağlayıcılar bu testlerde taklit edilir. |
| TypeScript | `npm run typecheck` geçti. |
| Seed | `npm run db:prepare` geçti; 8 bölge / 64 yer / 175 aktivite ilişkisi. |
| Paketleme | Son içerik/bütünleştirme değişiklikleriyle web/iOS/Android export geçti; Android cihaz testi değildir. |
| Yerel PostgreSQL/RLS | `npm run test:db:local` geçti: tekrarlanabilir seed, misafir/A/B/admin, favori izolasyonu, sahiplik, yayın yaşam döngüsü ve geri alma. Auth yerelde taklit edilir. |
| Canlı web: içerik | Barış Manço fotoğrafı görsel olarak doğrulandı; üretici/lisans bağlantıları, adres ve tarihli ziyaret notu TR/EN’de göründü. |
| Canlı web: favori | Gerçek admin hesabında Barış Manço Evi kaydedildi, koleksiyonda ve yeniden açılıştan sonra görüldü. Sonra kaldırılıp başlangıçtaki sıfır kayıt durumu geri yüklendi. |
| Canlı web: misafir | Ayrı yerel tarayıcı origin’inde girişsiz katalog/detay okundu, yönetici düzenleme eylemi görülmedi; kaydetme giriş formuna döndü. Kullanıcının admin oturumu kapatılmadı. |
| Canlı web: tercihler | Misafir origin’inde EN/koyu mod seçilip yeniden açıldı; iki tercih korundu. Test sonunda TR/açık tema geri getirildi. |
| Canlı web: yerleşim | Yeni ziyaret notu/kaynaklar İngilizce koyu temada 390×844 boyutta taşmadan okundu. Bu fiziksel iPhone testi değildir. |
| Önceki canlı yetki kanıtı | T11–T14’ün 6–7 Aralık canlı Supabase A/B/admin kabulü korunur; bu oturumda yeniden yapılmış gibi sunulmaz. |
| Önceki iPhone kanıtı | Açılış, ortak blog, harita/işaret→detay, 3 km yakınlık ve dış yol tarifi/dönüş. iOS 27.2.1 / Expo SDK 58 kullanıcı bildirimi. |

**T20 ve T21 tamamlandı.** Kullanıcı son iPhone kabulünde klavye/kaydırma/güvenli alan, oturum/favori/dil/tema kalıcılığı ve ağ geri gelince hava durumunun toparlanmasını geçti bildirdi. Android fiziksel cihaz testi kapsam dışıdır. [1.0.0 kanıtları](RELEASE_ACCEPTANCE.md).

## İçerik Kaynakları

- [Barış Manço Evi · Belediye ziyaret bilgileri](https://barismanco.kadikoy.bel.tr/iletisim)
- [Moda İskelesi · Kadı · CC BY 4.0](https://commons.wikimedia.org/wiki/File:Moda_Pier_in_April_2026_02.jpg)
- [Barış Manço Evi · YamanB · CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Bar%C4%B1%C5%9F_Man%C3%A7o_evi.jpg)
- [Müze Gazhane · Metuboy · CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Gazhane.jpg)
- [Fethi Paşa Korusu · Salih Karayel · CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Fethipa%C5%9Fa_Korusu_2.jpg)
- [Beylerbeyi Sarayı · Phyrexian · CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:%C4%B0stanbul_-_Beylerbeyi_Saray%C4%B1_0853.JPG)
- [İBB · 2017 olta rehberi (eski kaynak)](https://tarim.ibb.istanbul/img/1015194102017__5808679461a.pdf)
- [İstanbul İl Tarım ve Orman Müdürlüğü · 2020 Sarıyer kıyı denetimi (eski kaynak)](https://istanbul.tarimorman.gov.tr/Haber/1432/Sariyer-Sahil-Seridinde-Amator-Ve-Sportif-Olta-Balikciligi-Yapanlara-Denetim)
