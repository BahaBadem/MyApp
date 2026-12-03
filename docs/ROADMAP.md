# Gezgin · Görev Bazlı Yol Haritası

Hedef süre **iki hafta**, ekip **bir kişi**, hedef platformlar **Android ve iOS**. Kullanıcının isteğiyle günlere ayrılmış plan kaldırıldı. Görevler bağımlılıklarına göre yürütülür; bir görevin tamamlanması başka bir görevi tamamlanmış yapmaz.

Ürün kapsamı [README](../README.md), başlangıç tasarımı [DESIGN_AND_FLOWS.md](DESIGN_AND_FLOWS.md), araştırılmış içerikler [CONTENT_SOURCES.md](CONTENT_SOURCES.md), telefon testi [MOBILE_TESTING.md](MOBILE_TESTING.md) dosyasındadır.

**Eski ilk gün kapsamındaki T01–T07 tamamlandı.** T08 ve T09 da mevcut prototipte hazırdır. Gerçek cihaz ve servis entegrasyonu görevleri kalmıştır. Kesin teslim tarihi belirtilmediği için iki haftalık hedefe takvim tarihi atanmaz.

## Çalışma İlkeleri

- Öncelik bölge/kategori keşfi, filtreleme ve topluluktur. Hesap, favoriler, harita ve iki dil bu akışlarla birlikte tamamlanır.
- Onaylanan alt menü ve tasarım tekrar karar bekleyen konu olarak açılmaz.
- **T15’te filtre geliştirmesinden önce hangi filtrelerin istendiği kullanıcıya sorulur.** Hobi ve bütçe ihtiyacı bilinir; fiyat aralıkları ve çoklu seçim kuralları varsayılmaz.
- Admin içerikleri için başlangıçta servis yönetim paneli önerilir; ayrı admin uygulaması ilk teslim kapsamında değildir.
- Otomatik rota, yorum/beğeni/takip ve zengin blog editörü sonraki sürümlere ayrılır.
- JavaScript paketleme başarısı fiziksel cihaz testi değildir. Demo profili, gerçek üyelik veya hesaplar arası veri güvenliği diye sunulmaz.

## Tamamlanan Başlangıç Görevleri

- [x] **T01 · Tasarım tercihlerini kaydet.** Gezgin adı, sıcak krem/kiremit/adaçayı tonları, kartlar, yuvarlak orta ana sayfa düğmesi ve başlıklarda kelime başı büyük harfler kesinleşti.
- [x] **T02 · İlk sürüm kapsamını belirle.** İstanbul, sekiz bölge, dokuz kategori, misafir okuma, girişle katkı/kaydetme ve iki dil belgelendi. Otomatik rota ilk sürüme alınmadı.
- [x] **T03 · Ekran ve kullanıcı akışlarını taslaklaştır.** Bölgeler, detaylar, filtre taslağı, topluluk, form, demo/gerçek giriş ayrımı ve kaydedilenler [tasarım belgesine](DESIGN_AND_FLOWS.md) işlendi. Filtre taslağı, uygulanmış filtre özelliği sayılmaz.
- [x] **T04 · Ana gezinmeyi kesinleştir.** Kaydedilenler · Bölgeler · Ana Sayfa · Topluluk · Ayarlar. Eski dört sekmeli öneri, kullanıcı seçimiyle değiştirildi.
- [x] **T05 · Bölge içindeki kategori düzenini hazırla.** Her bölgede dokuz başlık aynı kaydırılabilir sayfada görünür; bir yer birden fazla kategoride ayrı öneriyle yer alır. Boş kategorinin gerekçesi gösterilir.
- [x] **T06 · Başlangıç içerik hedefini tamamla.** Bölge başına sekiz, toplam 64 yer ve 175 yer/kategori önerisi hazır. Eski 32–48 nokta hedefi güncellendi; [kaynak listesi](CONTENT_SOURCES.md) eklendi.
- [x] **T07 · Kaynaklı, iki dilli içerik şablonunu hazırla.** Kalıcı kimlik, kategori aktiviteleri, yaklaşık koordinat, ziyaret notu, kaynak/tarih ve görsel kullanım niteliği belgelendi. Bütçe alanı T15’e bırakıldı.

**Kabul sonucu:** İlk kapsam/tasarım/içerik hazırlığı için kalan soru yoktur. Kararlar önceki kullanıcı yanıtlarından alınmıştır.

## Mobil Temel Ve Gerçek Cihaz

- [x] **T08 · Expo temelini ve ekran geçişlerini kur.** React Native/Expo/TypeScript, ortak bileşenler, beş sekme, detaylar ve form pencereleri mevcut. Geçişler React state/Context ile yönetilir; Expo Router kurulu değildir.
- [x] **T09 · Dil, tema ve cihazda kalıcılığı ekle.** Türkçe/İngilizce, koyu mod, cihazdaki demo profil/yazı/favori kaydı mevcut. Bu, hesaplara ait sunucu güvenliği değildir.
- [ ] **T10 · iPhone ve Android’de prototipi doğrula.** Kullanıcının iki telefona da erişimi var. [Test rehberindeki](MOBILE_TESTING.md) SDK uyumluluğunu, açılışı, klavyeyi, güvenli alanları, dış haritayı ve yeniden açılışta kalıcılığı iki platformda dene; model/OS/Expo Go sürümüyle sonuçları kaydet. **Kabul:** iki gerçek cihaz için sonuç tablosu tamamlanmış ve kritik hatalar giderilmiş olmalı.

## Ortak Veri Ve Hesaplar

- [ ] **T11 · Ortak veri servisini, şemayı ve erişim kurallarını bağla.** Öneri Supabase PostgreSQL + Auth. Yerel içerikleri taşımaya uygun kayıtları, misafir okumasını, kullanıcı/yazı/favori sahipliğini ve admin içerik yetkilerini kur. Gizli yönetim anahtarını uygulamaya koyma. **Kabul:** ortak içerik okunur, normal kullanıcı admin verisini değiştiremez.
- [ ] **T12 · Gerçek kayıt/giriş/çıkışı tamamla.** E-posta/parola önerisi, oturum geri yükleme, geçersiz giriş ve giriş gerektiren eylemden sonra devam etme. Demo davranışından açık geçiş yap. **Bağımlılık:** T11. **Kabul:** iki gerçek hesapla giriş ve oturum davranışı doğrulanmış olmalı.
- [ ] **T13 · Favorileri hesaplara bağla.** Mekân, aktivite ve blog koleksiyonlarını sunucuda sakla; ekle/kaldır ve yeniden açılışta kalıcılığı dene. **Bağımlılık:** T11–T12. **Kabul:** kullanıcı A’nın favorilerini kullanıcı B okuyamaz/değiştiremez.
- [ ] **T14 · Topluluğu ortak veriye bağla.** Önce doğrudan yayın/admin onayı kararını kullanıcıyla netleştir. Misafir okuması, girişle yazma, kendi yazısını düzenleme/silme ve etiketleri bağla. **Bağımlılık:** T11–T12. **Kabul:** yazı, yayın kararına göre başka cihazda görünür; başka yazar değiştiremez.

| Veri | Temel ilişki ve alanlar |
| --- | --- |
| Şehir / bölge | İlk şehir İstanbul; iki dilli açıklama ve kapak. Gelecek şehirler için bölge-şehir ilişkisi. |
| Kategori | Kalıcı kimlik, iki dilli etiket ve ikon. |
| Yer | Bölge, açıklama, konum niteliği, adres doğrulaması, kaynak, tarih, ziyaret notu ve görsel. |
| Yer-kategori | Çoklu kategori ve kategoriye özgü aktivite metni. Bütçe alanları T15’te belirlenir. |
| Profil | Kimlik doğrulama hesabı ve görünen yazar adı. |
| Favori | Kullanıcı, koleksiyon türü ve içerik kimliği; tekrarsız eşleşme. |
| Yazı | Yazar, başlık, metin, özgün dil, yayın durumu ve bölge/kategori etiketleri. |

## Filtreleme Ve Harita

- [ ] **T15 · Filtre kararlarını kullanıcıdan al.** “Hangi filtreleri istiyorsun?” sorusuyla hobi/bütçe, ek seçenekler, çoklu seçim ve fiyatı bilinmeyen yerlerin davranışını belirle. **Kabul:** açık bir filtre şartnamesi oluşmuş olmalı.
- [ ] **T16 · Onaylanan filtreleri uygula.** T15 sonucuna göre veri alanlarını ekle; tüm bölgelerde sonuç üret, semti göster, temizleme ve boş sonuç davranışını ekle. **Bağımlılık:** T15 ve uygun veri. **Kabul:** tek/çoklu filtre eşleşmeleri doğrulanmış olmalı.
- [ ] **T17 · Harita uyumluluğunu erken doğrula.** react-native-maps önerisini mevcut Expo sürümü ve seçilen Expo Go/development build ortamıyla küçük bir örnekte dene. **Kabul:** iOS ve Android’de seçilen harita yaklaşımı çalışmalı; gerekli yerel yapılandırma bilinmeli.
- [ ] **T18 · Uygulama içi haritayı tamamla.** Yer işaretleri, işaretten detay açma ve dış harita geçişini birleştir. Mevcut dış harita bağlantısını iki platformda dene. Koordinatsız kayıt ve başarısız bağlantıyı ele al. **Bağımlılık:** T17. **Kabul:** yer uygulama içinde ve dışında tutarlı konumda bulunabilmeli.

## İçerik Ve Bütünleştirme

- [ ] **T19 · İçeriğin ziyaret/konum/görsel doğruluğunu iyileştir.** Yaklaşık koordinatları mümkünse giriş noktası düzeyinde doğrula; mekâna özgü lisanslı görselleri tamamla. Beş kategori boşluğunu uygun kaynak bulunduğunda doldur. Kaynak araştırmasını saha/güncel erişim doğrulamasıyla karıştırma. **Kabul:** belirsizlikler açıklanmış, görsel/konum nitelikleri doğru olmalı.
- [ ] **T20 · Akışları ve hata durumlarını birleştir.** Keşif, filtre, hesap, favori, topluluk ve haritayı birlikte dene. Yüklenme, boş sonuç, geçersiz form, ağ ve kayıt hatalarını iki dilde ele al. **Bağımlılık:** ilgili özellik görevleri. **Kabul:** kullanıcı çıkmazda kalmadan akışı sürdürebilmeli.
- [ ] **T21 · Yetki, kalıcılık ve platform kabul testlerini tamamla.** Misafir, kullanıcı A/B ve admin; yeniden açılış; başka hesaba ait veri; ağ kesintisi; dil/tema ve mobil yerleşim kontrolü. Anlamlı otomatik kontrolleri çalıştır; gerçek cihaz sonuçlarını kaydet. **Kabul:** kritik veri/erişim veya kullanım hatası kalmamalı.

## Teslim

- [ ] **T22 · Proje belgesini ve ekran görüntülerini hazırla.** Açıklama, teknolojiler, kurulum, hazır özellikler, ekran görüntüleri, kaynaklar, depo bağlantısı ve gerçek commit sayısını PDF’te topla. **Kabul:** belgeler teslim edilen sürümle eşleşmeli.
- [ ] **T23 · Sunumu ve demoyu hazırla.** 7–10 dakikalık problem, tasarım/veri ilişkileri, roller, çalışan demo ve gelecek sürümler anlatımı hazırla. Öğrenci kullanılan kodu ve kararları açıklayabilmeli.
- [ ] **T24 · Tekrarlanabilir son teslim kontrolünü yap.** Temiz kurulum, hedef demo/derleme yöntemi, depo içeriği, anlamlı Git geçmişi, README ve teslim dosyalarını doğrula. Yeni kapsam ekleme; kritik sorunları kapat. **Kabul:** teslim dosyası ve çalıştırma yöntemi birlikte yeniden üretilebilir olmalı.

## Sonraki Öncelik

Önce **T10**, ardından **T11–T12** ile gerçek cihaz/hesap/veri belirsizliklerini çöz. Harita için **T17** erken denenebilir. Filtre uygulamasından önce **T15**, topluluk sunucu bağlantısından önce yayın kararı alınır. Bu sıra bir gün takvimi değildir.

Süre daralırsa önce görsel efektler, fazla içerik ve ek sosyal özellikler azaltılır. Temel kapsamın yetişmeyeceği anlaşılırsa sessizce çıkarılmaz; kullanıcıya açıklanır.
