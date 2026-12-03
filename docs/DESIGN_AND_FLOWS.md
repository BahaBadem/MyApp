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
| Mevcut giriş | Cihazda saklanan demo profili. Gerçek üyelik ve kullanıcılar arası veri ayrımı sonraki görevlerdir. |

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
| Bölgeler | Şehir ve bölge sayısı; başlık; arama; sekiz bölge kartı. | Türkçe karakterleri destekleyen arama ve karttan bölge detayı. |
| Bölge Detayı | Geri; bölge kapağı ve açıklaması; dokuz kategori, her başlığın altında yer kartları. | Tek bir kategori seçmek gerekmeden tüm bölümler kaydırılarak görülebilir. |
| Kategori Detayı | Geri; kategori ikonu; aktiviteyi kaydet; tüm bölgelerden eşleşen yerler. | Aynı hobinin hangi bölgelerde yapılabileceğini gösterir. Gelişmiş filtre henüz yoktur. |
| Yer Detayı | Bölge kapağı; ad/açıklama; etiketler; kategoriye göre aktiviteler; ziyaret notu; kaynak/tarih; haritada aç/kaydet. | Dış haritaya geçer veya kaydeder. Konum yaklaşık, fotoğraf bölge kapağı olarak açıklanır. |
| Topluluk | Başlık; blog kartları; alt bölümde oluşturma eylemi. | Kart yazıyı açar; oluşturma misafiri girişe yönlendirir. |
| Yazı Detayı | Kapak; başlık; yazar/okuma süresi; yazı; etiketler; kaydet. | Demo yazarı kendi cihazdaki yazısını düzenleyebilir/silebilir. Silmeden önce uygulama onayı vardır. |
| Yazı Formu | Başlık; metin; ilgili bölgeler/aktiviteler; paylaş. | Başlık en az 5, metin en az 30 karakter; en az bir bölge veya kategori gerekir. |
| Giriş | Demo açıklaması; görünen ad; devam et. | En az iki karakterli demo adıyla bekleyen kaydetme/yazma işlemi sürer. Parola toplanmaz. |
| Kaydedilenler | Bloglar; aktiviteler; mekânlar için üç koleksiyon kartı. | Koleksiyon kendi kayıt listesini açar; boşsa yönlendirici açıklama gösterilir. |
| Ayarlar | Profil/giriş; koyu mod; TR/EN; sürüm; hakkında; gizlilik; görsel kaynakları. | Dil/tema anında uygulanır ve cihazda saklanır. |
| Filtre Taslağı | Bölgelerden erişilecek filtre paneli; hobi ve bütçe alanları; uygula/temizle; semt bilgisiyle sonuçlar. | Taslak düzeyindedir. Seçenekler, bütçe biçimi, bilinmeyen fiyat ve çoklu seçim kuralları filtre görevinde kullanıcıya sorulacaktır. |

Filtre paneli taslağı: **Bölgeler → Filtrele → Hobi / Bütçe → Uygula → Eşleşen Yerler → Yer Detayı**. Panel ve sonuç ekranı uygulanmış özellik olarak sunulmaz. İlk günün akış taslağı tamamlanmıştır; filtre geliştirmenin tamamlanması ayrı bir görevdir.

## Temel Kullanıcı Akışları

1. **Bölgeden keşif:** Ana Sayfa veya Bölgeler → Üsküdar → kategori altındaki yer → yer detayı → kaynak / dış harita.
2. **Hobiden keşif:** Ana Sayfa → Bisiklet → farklı bölgelerdeki bisiklet yerleri → yer detayı.
3. **Misafirden kaydetmeye:** Yer/blog/aktivite → Kaydet → demo giriş → bekleyen kayıt tamamlanır → Kaydedilenler koleksiyonu. Gerçek sürümde bu noktaya hesap servisi bağlanır.
4. **Yazı paylaşımı:** Topluluk → Oluştur → misafirse giriş → form → doğrulama → cihazdaki yazı listesi. Ortak yayın ve moderasyon davranışı sonraki görevde kesinleşir.
5. **Tercih kalıcılığı:** Ayarlar → dil/tema seç → uygulamayı yeniden aç → ana sayfa seçilen dil/temayla açılır.
6. **Boş veya hatalı durum:** Aramada eşleşme yoksa boş sonuç; nokta doğrulanmayan kategoride gerekçe; hava servisi başarısızsa hata; fotoğraf yüklenmezse görsel yedeği; dış bağlantı başarısızsa geri bildirim.

## Yer İçeriği Şablonu

Şablon mevcut [researchedContent.ts](../src/data/researchedContent.ts) yapısıyla eşleşir. Katalog her yere bölge kapak fotoğrafını ekler. Mekâna özgü fotoğraf kullanılacaksa görsel kaynağı/lisansı [görsel kaynakları belgesinde](ASSET_CREDITS.md) ayrıca kaydedilir.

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
