# Gezgin · Görev Bazlı Yol Haritası

Hedef süre **iki hafta**, ekip **bir kişi**, hedef platformlar **Android ve iOS**. Kullanıcının isteğiyle günlere ayrılmış plan kaldırıldı. Görevler bağımlılıklarına göre yürütülür; bir görevin tamamlanması başka bir görevi tamamlanmış yapmaz.

Ürün kapsamı [README](../README.md), başlangıç tasarımı [DESIGN_AND_FLOWS.md](DESIGN_AND_FLOWS.md), araştırılmış içerikler [CONTENT_SOURCES.md](CONTENT_SOURCES.md), telefon testi [MOBILE_TESTING.md](MOBILE_TESTING.md) dosyasındadır.

**13 Aralık kapanışı: T01–T21 uygulama görevleri tamamlandı.** Son iPhone klavye/güvenli alan, oturum/favori/tercih kalıcılığı ve ağ toparlanması kullanıcı tarafından doğrulandı. PDF, sunum ve son teslim için T22–T24 açık. [1.0.0 kabul kaydı](RELEASE_ACCEPTANCE.md).

**14 Aralık belge aşaması: T22 tamamlandı.** İngilizce PDF 29 sayfa ve 35 özgün mobil boyutlu web ekran görüntüsü içerir. Altı zorunlu bölüm, kaynak/lisanslar ve tarihli test kapsamı eklendi; tüm sayfalar görsel olarak kontrol edildi. Gerçek commit sayısı 2 olarak kaydedildi; son çalışma ağacı henüz commit/push edilmediği için PDF bunu açıklar. Kaynaklar ve yeniden üretim: [teslim belgesi](submission/README.md). T23 sunum/demo ve T24 son teslim kontrolü açık.

## Çalışma İlkeleri

- Öncelik bölge/kategori keşfi, filtreleme ve topluluktur. Hesap, favoriler, harita ve iki dil bu akışlarla birlikte tamamlanır.
- Onaylanan alt menü ve tasarım tekrar karar bekleyen konu olarak açılmaz.
- **T15 kararları 13 Aralık’ta kullanıcıdan alındı.** Aktivite + çoklu bölge + tahmini süre + yer adı; aktiviteler arasında VE, bölgeler arasında VEYA. Bütçe kullanıcı kararıyla ertelendi. Süre ve yakınlık sınırları [filtre şartnamesinde](FILTERS_AND_MAPS.md).
- Admin içerikleri için başlangıçta servis yönetim paneli önerilir; ayrı admin uygulaması ilk teslim kapsamında değildir.
- Otomatik rota, yorum/beğeni/takip ve zengin blog editörü sonraki sürümlere ayrılır.
- **13 Aralık kapsam kararı:** Kullanıcı Android cihaz testi yapmayacak; T17–T18 mevcut iPhone/web/otomatik kanıtlarla kapatıldı. Bu karar Android desteğini koddan kaldırmaz ve Android testi yapılmış sayılmaz.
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
- [x] **T09 · Dil, tema ve cihazda kalıcılığı ekle.** Türkçe/İngilizce, koyu mod ve cihazda tercih kalıcılığı mevcut. Başlangıçtaki demo profil/yazı/favori davranışı T11–T14 geçişinde gerçek hesap koduyla değiştirildi; canlı servis kabulü T11–T14’te, son iPhone kalıcılığı T10’da tamamlandı.
- [x] **T10 · iPhone’da prototipi doğrula.** 13 Aralık son kabulünde klavye/kaydırma/güvenli alan, kapatıp yeniden açılışta oturum/favori/dil/tema kalıcılığı ve ağ geri gelince hava durumunun toparlanması kullanıcı tarafından doğrulandı. Önceki açılış, ortak blog, harita, yakınlık ve yol tarifi kabulü korunur. Android fiziksel cihaz testi kullanıcı kararıyla kapsam dışıdır. [Cihaz kaydı](MOBILE_TESTING.md).

## Ortak Veri Ve Hesaplar

**3 Aralık ilerlemesi:** Supabase şema/seed/RLS, Auth bağlantısı, hesap favorileri, admin onaylı blog ve temel içerik editörleri kodlandı. Canlı API'de 8 bölge, 9 kategori, 64 mekân, 175 aktivite ilişkisi ve 3 blog doğrulandı; uygulama bu içerikleri servisten yükledi. Misafirin özel tabloları okuması ve içerik değiştirmesi reddedildi. TypeScript ve 22 otomatik test geçti; web/iOS/Android JavaScript paketleri oluşturuldu. PGlite'ta kullanıcı A/B/admin SQL/RLS senaryoları geçti; bu testte Auth şeması taklit edildi. Bu ilk geliştirme kaydından sonra gerçek hesap/admin ve iki hesap kabulü 6–7 Aralık’ta tamamlandı; T11–T14 aşağıdaki kanıtlarla kapatıldı. Kurallar [ddd.md](../ddd.md), kurulum [SUPABASE_SETUP.md](SUPABASE_SETUP.md) dosyasındadır.

- [x] **T11 · Ortak veri servisini, şemayı ve erişim kurallarını bağla.** Supabase PostgreSQL + Auth bağlantısı, ortak katalog, misafir okuması, sahiplik ve admin erişim kuralları kuruldu. Gizli yönetim anahtarı uygulamada yok. **6 Aralık canlı kabulü:** 8 bölge/9 kategori/64 mekân/175 ilişki; gerçek Supabase SQL/RLS testinde normal kullanıcı admin içeriğini değiştiremedi, kendini admin yapamadı. Ek yayın koruması migration'ı canlıya uygulandı. Kanıtlar [T14_ACCEPTANCE.md](T14_ACCEPTANCE.md) içinde. Gerçek Auth oturum kabulü T12'de ayrı tutulur.
- [x] **T12 · Gerçek kayıt/giriş/çıkışı tamamla.** **6 Aralık web kabulü:** iki ayrı gerçek Supabase hesabıyla kayıt, parola ile giriş, yanlış parola, çıkış ve sayfa yeniden açılışında oturum geri yükleme doğrulandı. Misafirin bekleyen favori eylemi kayıttan sonra tamamlandı; bekleyen yazma eylemi ikinci hesap kaydından sonra forma döndü. Gerçek onaysız kayıt doğrudan oturum açtı. Native cihaz kabulü T10'da ayrıca bekler.
- [x] **T13 · Favorileri hesaplara bağla.** **6 Aralık web ve canlı SQL kabulü:** A'nın blog/aktivite/mekân favorileri yeniden açılış ve hesap değişiminden sonra korundu; B başlangıçta üç koleksiyonda sıfır kayıtla açıldı. B'nin kendi blog favorisini ekleme/kaldırma ve kaldırmanın yeniden açılışta kalıcılığı doğrulandı. A/B/admin özel veri okuma/yazma izolasyonu gerçek SQL/RLS testlerinden geçti. Native yeniden açılış kontrolü T10'da ayrıca bekler.
- [x] **T14 · Topluluğu ortak veriye bağla.** **6–7 Aralık kabulü:** gerçek kullanıcı/admin arayüzleriyle gönderim, ret, yazarın düzenleyerek yeniden göndermesi, onay, yayındaki yazı düzenlenince tekrar onay ve yayından kaldırma doğrulandı. B hesabı başkasının yazısını okuyabildi fakat düzenleme/silme yetkisi görmedi; kaldırılan yazı B'nin topluluk ve kaydedilenler listelerinden çıktı. Kullanıcı onaylı test yazısını **gerçek iPhone'da gördüğünü doğruladı**. Yazar silme, başka yazarın değiştirmesi ve etiket kuralları canlı SQL/RLS testlerinden geçti. Kanıtlar [T14_ACCEPTANCE.md](T14_ACCEPTANCE.md) içinde.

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

- [x] **T15 · Filtre kararlarını kullanıcıdan al.** **13 Aralık:** aktivite/bölge/süre/ad araması; bütçe ertelendi; çoklu aktivite VE, çoklu bölge VEYA. Süre üst sınırları 30 dk / 1 / 2 / 4 saat. Yakınlık 1 / 3 / 5 / 10 km, başlangıç 3 km. Onaylı kararlar ve bilinmeyen süre davranışı [FILTERS_AND_MAPS.md](FILTERS_AND_MAPS.md) içinde.
- [x] **T16 · Onaylanan filtreleri uygula.** Tüm bölgelerde tekilleştirilmiş yer sonuçları, Türkçe karakter toleranslı ad araması, taslak filtre paneli/uygula/temizle/iptal, bölge etiketleri ve boş sonuç eklendi. 64 başlangıç yerine açıkça tahmin olarak işaretlenen ziyaret süreleri bağlandı. Otomatik birleşik filtre ve süre sınırı testleri geçti. Canlı webde Manzara + Fotoğraf + Üsküdar + 1 saat = Salacak/Büyük Çamlıca (2 yer), filtre iptali ve boş sonuç doğrulandı.
- [x] **T17 · Harita uyumluluğunu erken doğrula.** **13 Aralık kapanışı:** Expo SDK 58, react-native-maps 1.29.11 ve expo-location ~58.0.24; web/iOS/Android paketlemesi geçti. Kullanıcı gerçek iPhone’da harita/işaret→detay ve 3 km yakınlık akışını doğruladı (iOS 27.2.1 / Expo SDK 58). **Kullanıcı kararıyla Android fiziksel cihaz testi kapsamdan çıkarıldı; yapılmış sayılmaz.** Telefon modeli/Expo Go tam sürümü paylaşılmadı; görev bu bilgileri beklemeden kapatıldı.
- [x] **T18 · Uygulama içi haritayı tamamla.** **13 Aralık kapanışı:** Liste/Harita, işaret→detay, tek yer önizlemesi, konum izniyle yakınlık, kuş uçuşu mesafe/sıralama ve dış yol tarifi uygulandı. Kullanıcı iPhone’da doğru yol tarifini ve dönüşte filtrelerin korunduğunu doğruladı. Eksik koordinat, izin reddi/servis kapalı/zaman aşımı ve dış harita→web yedeği otomatik testlerle doğrulandı; son iPhone izin reddi deneyi fiziksel olarak doğrulanmadı. Kullanıcının görevleri kapatma kararıyla mevcut kanıt kabul edildi. Android cihaz testi kapsam dışıdır; [kanıtlar](FILTERS_AND_MAPS.md).

## İçerik Ve Bütünleştirme

- [x] **T19 · İçeriğin ziyaret/konum/görsel doğruluğunu iyileştir.** 60 yer için mekân/kıyı fotoğrafı; üç yer için açıkça etiketlenen çevre fotoğrafı; Yenikapı için bölge kapağı. 64 benzersiz görselin yüklenmesi, üretici/kaynak/lisansı kontrol edildi. Yönetici görselleri korunur. Barış Manço Evi resmî adres/bilet güncellemesi tarihli gösterilir. Koordinatlar yaklaşık alan olarak, beş kategori boşluğu gerekçeli sunulur. Giriş kapısı saha doğrulaması ve ek kategori araştırması ilerideki içerik bakımı olarak kaydedildi. [Sürüm sınırları](RELEASE_ACCEPTANCE.md).
- [x] **T20 · Akışları ve hata durumlarını birleştir.** **13 Aralık:** kısmi hesap/topluluk hatası kataloğu engellemez; açık detaylar yenilenir, erişimi kaybolan yazı/silinen yer ve yetkisi kaldırılan editör kapanır. Form taslakları ve filtreler ilgisiz yenilemede korunur; eksik içerik/kaynak için çıkış yolu vardır. Canlı webde keşif→detay→favori→koleksiyon→yeniden açılış, misafir→giriş, TR/EN/koyu tema ve 390 px ziyaret notu doğrulandı. Güncel seed üretimi ve üç platform paketlemesi geçti. Kanıtlar [INTEGRATION_ACCEPTANCE.md](INTEGRATION_ACCEPTANCE.md) içinde.
- [x] **T21 · Yetki, kalıcılık ve platform kabul testlerini tamamla.** 58 otomatik test, TypeScript, seed, yerel PostgreSQL/RLS ve üç platform paketlemesi geçti. Üretim Context kodunda hesap değişimi/kısmi hata/rol kaldırma, canlı webde favori ve tercihler, son iPhone’da klavye/güvenli alan/yeniden açılış/ağ toparlanması doğrulandı. T11–T14 önceki canlı Supabase kanıtı korunur. Android cihaz testi kapsam dışıdır. [Son kabul](RELEASE_ACCEPTANCE.md).

## Teslim

- [x] **T22 · Proje belgesini ve ekran görüntülerini hazırla.** 14 Aralık’ta 1.0.0 çalışma ağacına göre 29 sayfalık İngilizce PDF ve 35 ekran görüntüsü hazırlandı. Açıklama, teknolojiler, kurulum, özellikler, ekranlar, kaynak/lisanslar, depo bağlantısı ve gerçek 2 commit kaydı eklendi. PDF renderları ve bölüm/sayfa eşleşmeleri kontrol edildi. [Kaynaklar](submission/README.md). Son commit/push sonrası Git kaydı T24 kapsamında güncellenmeli.
- [ ] **T23 · Sunumu ve demoyu hazırla.** 7–10 dakikalık problem, tasarım/veri ilişkileri, roller, çalışan demo ve gelecek sürümler anlatımı hazırla. Öğrenci kullanılan kodu ve kararları açıklayabilmeli.
- [ ] **T24 · Tekrarlanabilir son teslim kontrolünü yap.** Temiz kurulum, hedef demo/derleme yöntemi, depo içeriği, anlamlı Git geçmişi, README ve teslim dosyalarını doğrula. Yeni kapsam ekleme; kritik sorunları kapat. **Kabul:** teslim dosyası ve çalıştırma yöntemi birlikte yeniden üretilebilir olmalı.

## 6–7 Aralık · T14'e Kadar Doğrulama

Gecikmiş giriş/oturum okumasının çıkışı ve hesap değişimini geri alması düzeltildi; native oturum yazımı asenkron tamamlanmayı bekler. **28 otomatik test**, TypeScript, üç platformun JavaScript paketlemesi ve `npm run test:db:local` SQL/RLS kontrolleri geçti. Kaldırılmış yazının admin yazarı tarafından yeniden gönderilmesini engelleyen ek migration **canlıya uygulandı**. Gerçek Supabase SQL Editor'de misafir/A/B/admin, favori izolasyonu, yayın yaşam döngüsü ve rol yükseltme engeli testleri **`GEZGIN_RLS_ACCEPTANCE_PASSED`** sonucuyla geçti. Test verilerinin geri alındığı ayrıca doğrulandı.

Test öncesi 2 profil/1 admin ve demo için e-posta onayının kapalı olduğu doğrulandı. Kullanıcı Metro'yu başlattıktan sonra iki ek normal test hesabıyla uygulama kontrolleri yürütüldü; **T11–T14 tamamlandı**. Mevcut admin oturumu kullanıcı tarafından açıldı; uygulamadan ret/onay/kaldırma denendi. Bağımsız yazar/B oturumunda sonuçlar görüldü; onaylı yazının gerçek iPhone'da görünmesi kullanıcı tarafından doğrulandı. Test yazısı sonunda yayından kaldırıldı; normal kullanıcının topluluk ve kaydedilenler listelerinden çıktı. **Bu tarihli kayıtta T10 açıktı; 13 Aralık’ta son iPhone kabulüyle kapatıldı.** Android fiziksel test kullanıcı tarafından kapsam dışına çıkarıldı; model/Expo Go tam sürümü kapanış koşulu yapılmadı. Ayrıntılar [T14_ACCEPTANCE.md](T14_ACCEPTANCE.md) dosyasındadır. `npm run test:live` bağımsız API scripti çalıştırılmadı; kontroller gerçek uygulama arayüzünden yapıldı.

## Sonraki Öncelik

**Uygulama ve T22 PDF/ekran görüntüleri tamamlandı; sıradaki aşama T23 sunum/demo, ardından T24 son teslim kontrolüdür.** Son kaynaklar commit/push edildikten sonra PDF’in Git kaydı güncellenmelidir. Yeni özellik eklenmez. Yaklaşık konum, çevre görselleri, kategori boşlukları ve Android test kapsamı [1.0.0 kapanış kaydında](RELEASE_ACCEPTANCE.md) açıkça belirtilir.
