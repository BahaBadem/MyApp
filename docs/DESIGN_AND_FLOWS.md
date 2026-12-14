# Gezgin · Başlangıç Tasarımı Ve Ekran Akışları

Bu belge, eski plandaki ilk gün kapsamının çıktısıdır. Kullanıcının isteğiyle ilerleme artık günlere göre değil, [görev kimliklerine göre](ROADMAP.md) takip edilir. Tamamlama hedefi iki haftadır; kesin bir takvim tarihi varsayılmaz.

## Kesinleşen Ürün Kararları

| Konu | Karar |
| --- | --- |
| Ad ve amaç | Gezgin: şehirde yaşayanların ve ziyaretçilerin ilgi alanlarına göre yapabileceklerini bulması. |
| Hedef platform | React Native / Expo ile Android ve iOS. Web, geliştirme önizlemesidir. |
| İlk şehir | İstanbul. İleride başka şehirler eklenebilecek. |
| Bölgeler | Kadıköy, Üsküdar, Beşiktaş, Fatih, Beyoğlu, Sarıyer, Beykoz, Adalar. |
| Öneri biçimi | Kategori altında sırasız yer ve aktivite listesi. Otomatik rota oluşturulmaz. |
| Kategoriler | Bisiklet, Doğa Yürüyüşü, Manzara İzleme, Balık Tutma, Tarihî Yer Gezisi, Müze Gezisi, Fotoğraf Çekimi, Sahil Yürüyüşü, Park Ve Piknik. |
| İçerik hedefi | Bölge başına sekiz yer: toplam 64 yer, 175 yer/kategori önerisi. İlk 32–48 yer önerisinin yerine geçer. |
| İçerik sahibi | Başlangıç yerleri admin tarafından yönetilecek. Topluluk yazıları kullanıcı katkısıdır. |
| Dil | Arayüz ve başlangıç yerleri Türkçe/İngilizce. Kullanıcı yazısı yazıldığı dilde kalır. |
| Misafir | Bölgeleri, yerleri ve topluluk yazılarını okuyabilir. Kaydetme ve yazma için giriş gerekir. |
| Mevcut giriş | E-posta/parola ile Supabase hesabı; gerçek hesap, favori ve admin kabulü tamamlandı. |

Yemek önerileri ilk fikirde yer almıştır; kesinleştirilen dokuz kategori arasında ayrı bir yemek kategorisi bulunmaz. Kategori listesi genişletilecekse ayrıca kararlaştırılır.

## Görsel Tasarım

Yumuşak köşeli kartlar, sıcak krem zemin, kiremit vurgular ve adaçayı yeşili kullanılır. Başlıklarda serif yazı karakteri, açıklamalarda platformun okunaklı sistem yazısı bulunur. Başlık, kart ve düğmelerde her kelimenin ilk harfi dil kurallarına uygun büyütülür; açıklama paragrafları normal cümle düzenindedir.

| Tasarım öğesi | Açık tema | Koyu tema |
| --- | --- | --- |
| Zemin | `#F8F5F0` | `#201F1C` |
| Kart | `#FFFFFF` | `#2C2A26` |
| Ana vurgu | `#B95E43` | `#E79A7E` |
| Yeşil vurgu | `#697D61` | `#B4C6A7` |
| Ana metin | `#302D28` | `#F2EDE4` |

Renklerin uygulamadaki kaynağı: [theme.ts](../src/theme.ts). Dil ve tema tercihi cihazda saklanır.

## Ana Gezinme

Uygulama ana sayfada açılır. Alt menü soldan sağa **Kaydedilenler · Bölgeler · Ana Sayfa · Topluluk · Ayarlar** sırasındadır. Ana sayfa ortada yuvarlak ve vurgulu düğmedir. Önceki dört sekmeli öneri, kullanıcının kesinleştirdiği bu beş sekmeli düzenle değiştirilmiştir.

“Bölgeler” üst başlığı başka şehirleri de kapsayabilir. İlk sürümde şehir seçici gösterilmez; içerik İstanbul’a aittir. `districts` gibi mevcut teknik kimlikler değişmeden kalabilir.

Alt menüde sekme değişimi, o sekmenin ana görünümüne döner. Bölge/kategori detayında geri düğmesi bulunur. Yer, yazı ve form detayları kapatılabilen bir pencereyle açılır. Android geri tuşu önce açık pencereyi, ardından detay/koleksiyonu kapatır; sonra ana sayfaya döner.

## Ekran Taslakları Ve Kabul Ölçütleri

| Ekran | Üstten alta düzen | Eylem ve beklenen sonuç |
| --- | --- | --- |
| Ana Sayfa | İstanbul tarih/saat/hava durumu; önerilen bölge; önerilen aktivite; dokuz kategori kartı; blog önerileri. | Bölge kartı bölge detayını, kategori kartı semtler arası o aktivitenin yerlerini açar. |
| Bölgeler | Şehir/bölge sayısı; Bölgeler / Liste / Harita; bölge araması veya yer araması/filtreler. | Bölge kartları korunur; Liste ve Harita aynı filtrelenmiş yerleri gösterir. |
| Bölge Detayı | Geri; bölge kapağı ve açıklaması; dokuz kategori, her başlığın altında yer kartları. | Tek bir kategori seçmek gerekmeden tüm bölümler kaydırılarak görülebilir. |
| Kategori Detayı | Geri; kategori ikonu; aktiviteyi kaydet; sonuçları filtrele/haritada gör; tüm bölgelerden eşleşen yerler. | Kategori seçili olarak keşfe geçer. Bölge detayından da bölge seçili filtre/harita açılır. |
| Yer Detayı | Bölge kapağı; ad/açıklama; etiketler; aktiviteler; ziyaret notu; kaynak/tarih; tahmini süre; uygulama içi harita; yol tarifi/kaydet. | Yerel/web harita önizlemesi; dış haritada aynı koordinata yol tarifi. Yaklaşık konum ve tahmin niteliği açıklanır. |
| Topluluk | Başlık; blog kartları; alt bölümde oluşturma eylemi. | Kart yazıyı açar; oluşturma misafiri girişe yönlendirir. |
| Yazı Detayı | Kapak; başlık; yazar/okuma süresi; yazı; etiketler; kaydet. | Yazar kendi yazısını düzenleyebilir/silebilir. Düzenleme yeniden onay gerektirir; admin onay/ret/yayından kaldırma yapar. |
| Yazı Formu | Başlık; metin; ilgili bölgeler/aktiviteler; paylaş. | Başlık en az 5, metin en az 30 karakter; en az bir bölge veya kategori gerekir. |
| Giriş | E-posta/parola; kayıt için görünen ad. | Supabase Auth ile giriş yapılır; kayıt doğrulama gerektirebilir. Bağlantı yoksa örnek kullanım açıklanır. |
| Kaydedilenler | Bloglar; aktiviteler; mekânlar için üç koleksiyon kartı. | Koleksiyon kendi kayıt listesini açar; boşsa yönlendirici açıklama gösterilir. |
| Ayarlar | Profil/giriş; koyu mod; TR/EN; sürüm; hakkında; gizlilik; görsel kaynakları. | Dil/tema anında uygulanır ve cihazda saklanır. |
| Filtre Paneli | Çoklu aktivite; çoklu bölge; süre üst sınırı; sonuç sayısı; uygula/temizle/kapat. | Aktiviteler VE, bölgeler VEYA; kapatmak taslağı uygulamaz. Bütçe kullanıcı kararıyla ertelendi. |
| Yakınımdaki Yerler | İstek üzerine konum; 1/3/5/10 km; başlangıç 3 km; kapat/konumu yenile. | Kuş uçuşu mesafe ve en yakından sıralama; konum bellekte tutulur, arka plan takibi yapılmaz. |

**13 Aralık akışı:** Bölgeler → Liste veya Harita → Filtrele → Aktivite / Bölge / Süre → Sonuçları Göster → Yer Detayı. Yer adı araması anında uygulanır. Seçimler Liste/Harita ve sekmeler arasında korunur; uygulama yeniden açılınca sıfırlanır. Konum isteğe bağlıdır; reddedilmesi diğer filtreleri engellemez. Ayrıntılı kurallar ve testler [FILTERS_AND_MAPS.md](FILTERS_AND_MAPS.md) içindedir.

## Temel Kullanıcı Akışları

1. **Bölgeden keşif:** Ana Sayfa veya Bölgeler → Üsküdar → kategori altındaki yer → yer detayı → kaynak / dış harita.
2. **Hobiden keşif:** Ana Sayfa → Bisiklet → farklı bölgelerdeki bisiklet yerleri → yer detayı.
3. **Misafirden kaydetmeye:** Yer/blog/aktivite → Kaydet → gerçek giriş → bekleyen kayıt tamamlanır → hesaba ait Kaydedilenler koleksiyonu.
4. **Yazı paylaşımı:** Topluluk → Oluştur → misafirse giriş → form → doğrulama → Yazılarım / onay bekliyor. Ortak yayın kararı: kullanıcı onaya gönderir, admin onaylar/reddeder; yayındaki yazıyı kaldırabilir. Sunucu akışı ddd.md dosyasında tanımlıdır.
5. **Tercih kalıcılığı:** Ayarlar → dil/tema seç → uygulamayı yeniden aç → ana sayfa seçilen dil/temayla açılır.
6. **Boş veya hatalı durum:** Aramada eşleşme yoksa boş sonuç; nokta doğrulanmayan kategoride gerekçe; hava servisi başarısızsa hata; fotoğraf yüklenmezse görsel yedeği; dış bağlantı başarısızsa geri bildirim.

## Yer İçeriği Şablonu

Şablon mevcut [researchedContent.ts](../src/data/researchedContent.ts) yapısıyla eşleşir. Katalog 60 mekân/kıyı fotoğrafı, üç çevre fotoğrafı ve bir bölge kapağı kullanır. Görsel niteliği ve kaynağı/lisansı [görsel kaynakları belgesinde](ASSET_CREDITS.md) ayrıca kaydedilir.

| Alan | İçerik / kural |
| --- | --- |
| `id` | Kalıcı ve tekil kimlik; favorileri bozmamak için korunur. |
| `districtId` | Sekiz bölgeden birinin kimliği. |
| `name` | Yer veya öneri alanının adı. |
| `description.tr`, `.en` | İki dilde kısa, özgün açıklama. |
| `categoryIds` | Yalnızca o yerde desteklenen kategoriler. |
| `activities[categoryId].tr`, `.en` | Her kategori için somut ve ayrı aktivite önerisi. |
| `latitude`, `longitude` | Alanı bulmaya yardımcı koordinatlar. |
| `coordinateAccuracy` | Şimdiki kayıtlarda `approximate`; kesin giriş kapısı doğruluğu iddia edilmez. |
| `note.tr`, `.en` | Erişim, ziyaret veya aktiviteye özgü koşullar. |
| `sourceIds` | `contentSources` içindeki başlık/URL kayıtlarına bağlantı. |
| `checkedAt` | Araştırma tarihi; kaynağın yayın tarihi veya anlık açıklık bilgisi değildir. |
| `image` | Katalogda eklenen bölge kapağı; mekâna ait fotoğrafmış gibi sunulmaz. |

Örnek: Nakkaştepe kaydı yürüyüş, manzara, fotoğraf ve park/piknik için ayrı metinler içerir; resmî belediye kaynağına bağlanır. Kategoriler, içerikteki `activities` anahtarlarından türetilir.

Sabit fiyat ve saat bilgisi tutulmaz. Bütçe alanları filtre kararı sonrasında veri modeline eklenecek. Adres/kapı doğrulaması ve mekâna özgü fotoğraflar içerik iyileştirme görevindedir. Doğrulanamayan beş bölge/kategori eşleşmesi, gerekçeli boş durumla gösterilir; içerik uydurulmaz.

## Tamamlanma Durumu

T01–T07 tamamlandı: kapsam, tasarım, sekiz bölge, ekran/filtre akış taslakları, beşli gezinme, kategori düzeni, içerik hedefi ve iki dilli kaynaklı içerik şablonu hazırdır. İlk gün kapsamı için yeni bir tasarım sorusu gerekmiyor; kararlar önceki kullanıcı yanıtlarından alınmıştır.

Gerçek hesap, veritabanı, filtre uygulaması, uygulama içi harita, ortak topluluk yayını ve gerçek cihaz doğrulaması henüz tamamlanmış sayılmaz. Kullanıcının hem iPhone hem Android telefona erişimi vardır; test yönergesi [MOBILE_TESTING.md](MOBILE_TESTING.md) dosyasındadır.
