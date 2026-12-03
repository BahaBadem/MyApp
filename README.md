# Gezgin

Mobile Application Development dersi dönem projesi.

> İstanbul’u semtlerine ve ilgi alanlarına göre keşfet. Android, iOS ve web için React Native / Expo prototipi.

## Durum

İlk etkileşimli tasarım prototipi oluşturuldu. Beş ana ekran, semt ve kategori detayları, yer ve blog detayları, cihazda kaydetme, demo profili, yazı oluşturma/düzenleme/silme, koyu mod ve Türkçe/İngilizce arayüz bulunuyor.

Bu prototipte gerçek üyelik servisi ve ortak veritabanı henüz bağlı değildir. Giriş/kayıt düğmesi, açıkça belirtilen bir demo profili açar; parola toplanmaz. Yazılar ve kaydedilenler yalnızca bu cihazda saklanır. Gelişmiş bütçe filtreleri ve uygulama içi harita sonraki adımlardır; yer detayından telefonun haritasını açma mevcuttur.

### Prototip ekranları

| Ekran | Hazır davranış |
| --- | --- |
| Ana sayfa | İstanbul tarih/saat bilgisi, Open-Meteo hava durumu, önerilen semt ve aktivite, dokuz aktivite kartı, blog önerileri. |
| Bölgeler | Sekiz semt, Türkçe karakter destekli arama, dokuz kategori altında araştırılmış 64 yer ve kategoriye özel 175 aktivite önerisi. |
| Topluluk | Blog kartları, detay, demo profiliyle cihazda yazı oluşturma ve kendi yazısını düzenleme/silme. |
| Kaydedilenler | Bloglar, aktiviteler ve mekânlar için ayrı koleksiyon kartları. |
| Ayarlar | Demo giriş/çıkış, koyu mod, TR/EN dil seçimi, sürüm, hakkında, gizlilik ve görsel kaynakları. |

Alt menü sırası: **Kaydedilenler · Bölgeler · yuvarlak Ana Sayfa · Topluluk · Ayarlar**. Uygulama açılışta ana sayfayı gösterir. Bölgeler adı, sonraki sürümlerde farklı şehirleri de kapsayacak keşif sayfasının üst adıdır; mevcut içerikler İstanbul semtleridir. Ekran ve kart başlıklarında kelimeler arayüz diline uygun büyük harfle başlar. Krem, kiremit ve adaçayı tonları kullanılır.

Kapak fotoğrafları ve hava durumu internet bağlantısı gerektirir. Veri alınamazsa hava durumu hatası ve fotoğraflar için çizim yedeği gösterilir; sıcaklık uydurulmaz. Yer içerikleri 3 Aralık 2026 tarihli kaynak araştırmasına dayanır; anlık açık/kapalı bilgisi değildir. Bölge kapakları, tek tek mekân fotoğrafları olarak sunulmaz. Görseller ve lisanslar: [ASSET_CREDITS.md](docs/ASSET_CREDITS.md).

### Araştırılmış bölge içerikleri

Her bölgeye sekiz yer eklendi: **64 farklı yer**, bu yerlerin kategorilerine göre **175 aktivite önerisi** ve **56 kaynak bağlantısı**. Açıklamalar, aktivite önerileri, ziyaret notları ve içerik boşluğu açıklamaları Türkçe/İngilizcedir. Yer detayında kaynaklar ve araştırma tarihi bulunur. Aynı yer, örneğin manzara ve yürüyüş kategorilerinde farklı aktivite metni gösterir.

Beşiktaş, Fatih ve Beykoz’da dokuz kategorinin tamamında içerik var. Kadıköy, Sarıyer ve Adalar’da balık tutma; Üsküdar’da bisiklet; Beyoğlu’nda doğa yürüyüşü için doğrulanmış nokta yerine araştırma kapsamını açıklayan mesaj gösterilir. Bu boşluklar, aktivitenin ilçe genelinde yasak veya imkânsız olduğu anlamına gelmez.

Ücretler ve saatler sabitlenmez; güncel resmî sayfaya yönlendirilir. Kent parkı yürüyüşleri orman trekking parkurları olarak, bahçede dinlenme önerileri de piknik/mangal izni olarak tanıtılmaz. Harita koordinatları yaklaşık alan konumlarıdır; giriş kapısı ve olta atış yeri doğruluğu iddia edilmez. Balıkçılık kayıtları, güncel kuralları kontrol etme notu ve ilgili kaynakları içerir.

Yer listesi, kategori kapsamı ve kaynaklar: [CONTENT_SOURCES.md](docs/CONTENT_SOURCES.md). İçerik verisi: [researchedContent.ts](src/data/researchedContent.ts).

Proje tek kişi tarafından, iki hafta içinde tamamlanma hedefiyle geliştirilecek. İlerleme, kullanıcının isteğiyle takvim günleri yerine görevler üzerinden takip edilir. Hedef platformlar Android ve iOS; geliştirme yaklaşımı yapay zekâ desteğiyle React Native ve Expo kullanımıdır. Geliştirilen kodun ve teknik kararların öğrenci tarafından anlaşılması ve sunumda açıklanabilmesi hedeflenir.

Bu README sonraki geliştirmelerin temel kapsam belgesidir. Ayrıntılı plan ve kabul ölçütleri [yol haritasında](docs/ROADMAP.md) tutulur.

## Amaç

İstanbul'da yaşayan veya şehri ziyaret eden kişilerin “Bu semtte ne yapabilirim?” sorusuna cevap bulmasını sağlamak. Kullanıcı bir semt seçerek manzara noktalarını, müzeleri, hobi alanlarını ve tarihî yerleri kategoriler altında inceleyebilir. Filtreleme ile “Bu hobimi hangi semtlerde yapabilirim?” sorusuna da ulaşabilir.

İlk sürümün üç ana önceliği:

1. Semtlerin altında kategorilere ayrılmış yer ve aktivite önerileri.
2. İlgi alanı ve bütçeye göre semtler arasında keşfi destekleyen filtreleme.
3. Kullanıcıların deneyim ve önerilerini yazılarla paylaşabildiği topluluk bölümü.

Öneriler kategori başlıkları altında listelenir. Ziyaret sırası belirleme, otomatik rota ve günlük program oluşturma gelecek sürümlere bırakılmıştır.

## Kesinleşen ilk sürüm kapsamı

| Konu | Karar |
| --- | --- |
| Şehir | İstanbul. |
| Kapsam | Kadıköy, Üsküdar, Beşiktaş, Fatih, Beyoğlu, Sarıyer, Beykoz ve Adalar. |
| Ana keşif | Semt seçimi, ardından o semtin ilgili tüm kategorileri ve altlarındaki yerler. |
| Alternatif keşif | Filtrelerle farklı semtlerdeki uygun noktaları bulma. |
| Başlangıç içerikleri | Admin tarafından sağlanan semt, kategori ve yer bilgileri. |
| Topluluk | Herkese açık okunabilen, giriş yapanların katkı sağlayabildiği blog yazıları. |
| Harita | Yerleri uygulama içi haritada gösterme ve telefonun harita uygulamasına geçiş. |
| Misafir kullanımı | Semtleri, yerleri, filtre sonuçlarını, haritayı ve topluluk yazılarını inceleme. |
| Giriş gerektiren işlemler | Favorilere ekleme ve topluluk yazısı paylaşma. |
| Diller | Türkçe ve İngilizce. |

### Kesinleşen semt listesi

Kadıköy, Üsküdar, Beşiktaş, Fatih, Beyoğlu, Sarıyer, Beykoz ve Adalar.

Sekiz semt kullanıcı tarafından kesinleştirildi. Uygulamada “semt”, kullanıcıya gösterilen keşif bölgesini ifade eder. İdari ilçe/mahalle ayrıntısı veri tasarımında ayrıca ele alınabilir.

### Kesinleşen kategoriler

- Bisiklet.
- Doğa yürüyüşü.
- Manzara izleme.
- Balık tutma.
- Tarihî yer gezisi.
- Müze gezisi.
- Fotoğraf çekimi.
- Sahil yürüyüşü.
- Park ve piknik.

Her semtte dokuz kategori başlığı gösterilir. Nokta doğrulanamayan kategoride gerekçeli boş durum mesajı bulunur. Bir yer birden fazla kategoriye bağlanabilir. Prototip 64 araştırılmış yer ve üç örnek başlangıç blog yazısı içerir.

## Temel akışlar

### Semtten keşif

Bölgeler → Üsküdar → ilgili kategori başlıkları ve altlarındaki yerler → yer detayı → haritada gör / harita uygulamasında aç.

Semt sayfasında tek bir kategori seçilmesine bağımlı kalmadan, o semtle ilgili tüm dolu kategori bölümleri ve maddeleri görülebilmeli.

### Filtreyle keşif

Filtreler → seçilen ölçütler → eşleşen yerler ve bulundukları semtler → yer detayı.

Hobi ve bütçe ihtiyacı kesinleşmiştir. Bütçenin nasıl ifade edileceği, ek filtre seçenekleri ve çoklu seçim davranışı **filtre geliştirmesine başlamadan önce kullanıcıya sorulacak**. Şimdiden ek filtreler veya fiyat aralıkları kesinleştirilmez.

### Favoriler

Yer detayı → favoriye ekle → misafirse giriş yap → kullanıcının hesabına kaydet → favorilerde yeniden görüntüle.

Favoriler uygulama kapanıp açıldığında korunmalı ve yalnızca ilgili hesap tarafından görülebilmeli.

### Topluluk

Topluluk → yazı listesi → yazı detayı. Yazı paylaşma işlemi giriş gerektirir.

İki içerik biçimi desteklenmeli:

- **Semt önerisi:** “Kadıköy'de Moda'dan yürüyüşe başla, burada manzarayı izle, ardından şurada yemek ye.”
- **Tematik öneri:** Farklı semtlerdeki balık tutma noktalarını bir araya getiren bir yazı.

Yazı; başlık, metin, yazar, dil ve ilgili semt/kategori etiketleri içerebilir. Bir yazı birden fazla semt veya kategoriyle ilişkilendirilebilir. Yazıda anlatılan gezi sırası, uygulamada otomatik rota oluşturma gerektirmez.

İki haftalık teslim için önerilen blog kapsamı: metin tabanlı listeleme, detay, paylaşma ve yazarın kendi yazısını düzenleyip silmesi. Yorum, beğeni, takip ve zengin metin editörü sonraki sürümlere bırakılacak önerilerdir.

## Roller ve veri yönetimi

| İşlem | Misafir | Giriş yapan kullanıcı | Admin |
| --- | --- | --- | --- |
| Semtleri, yerleri ve yayımlanmış yazıları okuma | Evet | Evet | Evet |
| Filtreleme ve harita | Evet | Evet | Evet |
| Favorileri yönetme | Giriş gerekir | Kendi favorileri | Kendi favorileri |
| Yazı paylaşma | Giriş gerekir | Evet | Evet |
| Yazı düzenleme/silme | Hayır | Kendi yazıları | İçerik yönetimi yetkisiyle |
| Resmî semt ve yer içeriklerini yönetme | Hayır | Hayır | Evet |

İlk sürüm önerisi: adminler içerikleri seçilecek servisin yönetim/veritabanı panelinden ekler. Ayrı mobil veya web admin arayüzü bu teslim planına alınmaz. Topluluk yazılarının yayın/onay yöntemi topluluk geliştirmesinde netleştirilecek.

Ortak içerikler, yazılar ve favoriler kalıcı veritabanında saklanacak. Yetkiler veritabanında da uygulanacak: kullanıcılar başka hesapların favorilerini veya yazılarını değiştirememeli; normal hesaplar admin yetkisi kazanamamalı.

## Türkçe ve İngilizce

- Arayüz, kategoriler, hata mesajları ve boş durumlar iki dilde hazırlanacak.
- Admin tarafından girilen semt ve yer açıklamalarının iki dilde karşılığı bulunacak.
- Dil değiştirme seçeneği sunulacak ve tercih cihazda korunacak.
- Önerilen blog davranışı: yazı, yazarın seçtiği özgün dilde gösterilir ve dili belirtilir. Otomatik yazı çevirisi ilk sürüme dahil edilmez.

## Önerilen teknik yaklaşım

Prototip Expo SDK 58, React Native 0.88 ve TypeScript ile kuruldu. Ana sayfa geçişleri ve ayrıntı görünümü React state/Context ile yönetilir. Aşağıdaki Expo Router, Supabase ve uygulama içi harita satırları sonraki geliştirmeler için öneridir; mevcut bağımlılık değildir.

| İhtiyaç | Öneri |
| --- | --- |
| Android ve iOS | React Native + Expo + TypeScript. |
| Ekran geçişleri | Expo Router. |
| Ortak veriler ve hesaplar | Supabase PostgreSQL + Auth. |
| Veri yetkileri | Supabase satır düzeyinde erişim kuralları (RLS). |
| Uygulama içi harita | react-native-maps; seçilen Expo sürümü ve hedef derlemeyle uyumluluk erken kontrol edilecek. |
| Dış harita uygulamasını açma | React Native Linking; uygulama açılamazsa web haritası yedeği. |
| İki dil | Ayrı çeviri dosyaları, expo-localization ve bir çeviri kütüphanesi. |
| Durum yönetimi | Başlangıç için React state ve Context. |

Supabase önerisi, hesaplar ve paylaşılan verileri ayrı bir sunucu geliştirmeden birlikte yönetebilmek içindir. Servis ve paket sürümleri kurulumda doğrulanacak. Gizli yönetici anahtarları mobil uygulamaya eklenmeyecek.

Haritada kayıtlı koordinatları göstermek ve seçilen yeri dış haritada açmak temel davranıştır. Kullanıcının anlık konumunu alma, canlı navigasyon ve çok duraklı rota hesaplama ilk sürüm gereksinimi değildir.

Yapay zekâ geliştirme ve açıklama desteği olarak kullanılacak. Uygulama içi yapay zekâ öneri motoru henüz kapsamda bulunmuyor.

## Görev Bazlı Yol Haritası

İki haftalık tamamlama hedefi korunur; görevler günlere bölünmez. Ayrıntılı kabul ölçütleri ve bağımlılıklar [ROADMAP.md](docs/ROADMAP.md) dosyasındadır.

| Görevler | İş | Durum |
| --- | --- | --- |
| T01–T07 | Kapsam, tasarım, ekran/filtre akış taslakları, gezinme, kategori düzeni, içerik hedefi ve şablonu. | Tamamlandı. Eski ilk gün kapsamı kapandı. |
| T08–T09 | Expo iskeleti, ekran geçişleri, iki dil, tema ve cihazda kayıt. | Prototipte hazır. |
| T10 | iPhone ve Android gerçek cihaz testleri. | Rehber hazır, cihaz sonuçları bekleniyor. |
| T11–T14 | Ortak veri, gerçek hesap, hesaba bağlı favoriler ve ortak topluluk. | Bekliyor. |
| T15–T16 | Filtre kararları ve uygulama. | Seçenekler kullanıcıya filtre görevinde sorulacak. |
| T17–T18 | Harita uyumluluğu ve uygulama içi harita. | Bekliyor; dış harita bağlantısı mevcut. |
| T19–T21 | İçerik hassasiyeti, bütünleştirme ve kabul testleri. | Bekliyor. |
| T22–T24 | PDF, ekran görüntüleri, sunum ve son teslim/depo kontrolü. | Bekliyor. |

Başlangıç tasarım ve akış belgesi: [DESIGN_AND_FLOWS.md](docs/DESIGN_AND_FLOWS.md). Kullanıcının hem iPhone hem Android telefona erişimi vardır; [mobil test rehberi](docs/MOBILE_TESTING.md) iki platform için adımları ve sonuç tablosunu içerir. Tamamlanmış bir prototip görevi, gerçek servis veya native cihaz doğrulaması yapılmış olduğu anlamına gelmez.

## Sonraki sürüm fikirleri

- Otomatik veya elle çok duraklı rota oluşturma ve günlük plan kaydetme.
- Başka şehirler ve daha fazla semt.
- Yorum, beğeni, takip ve topluluk bildirimleri.
- Gelişmiş admin arayüzü ve içerik yayın akışları.
- Blog fotoğraf yükleme, zengin metin ve otomatik çeviri.
- Tam çevrimdışı keşif.

## Karar bekleyen konular

- Hedef süre iki hafta; ilerleme görev bazlıdır. Kesin takvim tarihi belirtilmedi.
- Başlangıç kaynak araştırması tamamlandı; daha hassas giriş koordinatları, güncel erişim koşulları ve mekâna özgü fotoğraflar T19’da iyileştirilecek.
- **Tasarım kararı alındı:** yumuşak sıcak renkler, kart düzeni ve ortası yuvarlak ana sayfa düğmesi. Sonraki görsel düzeltmeler kullanıcı geri bildirimine göre yapılacak.
- **Filtre aşamasında:** filtreler, bütçe seçenekleri ve seçim davranışı kullanıcıya sorulacak.
- Topluluk yazılarının doğrudan mı yoksa admin onayından sonra mı yayımlanacağı.

## Teslim kontrol listesi

- [x] En az üç anlamlı ekran, ekran geçişleri, kullanıcı girdisi ve durum yönetimi.
- [ ] Android ve iOS üzerinde çalıştırılabilen demo.
- [x] İstanbul'da sekiz bölge ve kategori altında listelenen yerler.
- [ ] Filtreleme ve semtler arasında uygun nokta bulma.
- [ ] Harita işaretleri ve dış haritaya geçiş.
- [ ] Misafir kullanımı, gerçek giriş ve kalıcı favoriler.
- [ ] Herkese açık okuma ve girişle yazı paylaşımı sunan topluluk.
- [x] Türkçe/İngilizce arayüz ve başlangıç yer içerikleri.
- [ ] Kullanıcıların yalnızca kendi favorilerini ve yazılarını yönetebildiğinin doğrulanması.
- [ ] Boş sonuç, geçersiz form ve ağ hatalarında anlamlı geri bildirim.
- [ ] Anlamlı Git geçmişi ve güncel README.
- [ ] Açıklama, teknolojiler, kurulum, özellikler, tüm ekranların görüntüleri, depo bağlantısı ve commit sayısını içeren proje PDF'i.
- [ ] 7–10 dakikalık sunum ve kullanılan kaynakların belirtilmesi.

## Kurulum ve çalıştırma

Node.js 24 LTS (en az 24.3) veya desteklenen Node.js 22 sürümü (en az 22.13) ve npm gerekir. İlk paket kurulumu için internet bağlantısı gerekir.

```sh
npm ci
npm start
```

Mobil test için `npm run mobile` komutuyla LAN sunucusunu aç ve QR kodunu **SDK 58 ile uyumlu** Expo Go ile okut. iPhone’da terminaldeki Expo hesabıyla Expo Go hesabı aynı olmalı. Proje, telefondaki SDK 58 Expo Go ile eşleşecek şekilde yükseltildi; yükseltmeden önce açık olan Metro sunucusunu durdurup `npm run mobile -- --clear` ile yeniden başlat. Sürüm uyuşmazlığı ve iki telefon için adımlar [MOBILE_TESTING.md](docs/MOBILE_TESTING.md) dosyasındadır. iOS simülatörü için tam Xcode; Android emülatörü için Android geliştirme araçları gerekir.

```sh
npm run mobile     # Expo Go için aynı ağda telefon testi
npm run mobile:tunnel # LAN erişimi yoksa tunnel (ek destek paketi isteyebilir)
npm run web        # Tarayıcı önizlemesi
npm run ios        # Hazır iOS simülatöründe aç
npm run android    # Hazır Android emülatöründe aç
npm run typecheck  # TypeScript kontrolü
npm test           # İçerik, durum, form ve hava kodu kontrolleri
npm run export:web # Web çıktısı: dist/
```

Bu bilgisayarda Metro’nun otomatik dosya izleyicisi EMFILE hatası verdiği için açık önizleme aşağıdaki komutla başlatılmıştır:

```sh
CI=1 npm run web -- --port 8081
```

Bu modda otomatik yenileme kapalıdır; kod değişikliğinden sonra sunucuyu yeniden başlatmak gerekir. Normal dosya izleme ortamında yukarıdaki standart komutlar kullanılabilir.

Prototip için API anahtarı veya .env dosyası gerekmez. Hava durumu İstanbul koordinatlarıyla Open-Meteo’dan alınır; cihaz konumu istenmez.

Kod yapısı:

- App.tsx, index.ts — Expo giriş noktaları ve font yükleme.
- src/GezginApp.tsx — Ana kabuk ve beşli alt menü.
- src/screens/ — Ana sayfa, semtler, topluluk, kaydedilenler ve ayarlar.
- src/components/ — Ortak kartlar, ikonlar, ayrıntı ve form pencereleri.
- src/state/ — Context, durum modeli ve platforma göre cihazda kayıt.
- src/data/ — Araştırılmış bölge/yer verileri, örnek bloglar ve içerik/görsel kaynakları.
- src/services/ — Hava durumu isteği.
- tests/ — İçerik bütünlüğü, eski favori kimlikleri, durum, form ve hava kodu testleri.

Native tarafta kayıtlar expo-file-system ile uygulamanın belge alanına; web tarafında ilgili önizleme adresinin localStorage alanına yazılır. Demo profili gerçek kimlik doğrulama veya kullanıcılar arası veri güvenliği sağlamaz.

SDK 57 → 58 geçişinin ayrıntıları: [SDK_UPGRADE.md](docs/SDK_UPGRADE.md).

## Prototip doğrulaması

- SDK 58 yükseltmesinde Expo Doctor 20/20 kontrolü geçti; yeni sunucunun iOS manifestinde SDK 58.0.0 doğrulandı.
- TypeScript kontrolü geçti.
- On test geçti: içerik/etiket/kaynak bütünlüğü, kategori boşlukları, eski favori kimlikleri; kayıt ekleme/kaldırma, yazı formu koşulları, bozuk veriden kurtarma, tercih kalıcılığı, geçersiz kayıtları ayıklama ve hava kodlarını eşleme.
- Web, Android ve iOS için JavaScript paketleri Expo export ile oluşturuldu. Bu kontrol, APK veya TestFlight çıktısı ya da fiziksel cihaz testi anlamına gelmez.
- Tarayıcıda semt arama, kategori listesi, girişe yönlendirme, demo profiliyle mekân kaydetme, boş blog formu uyarısı, yazı oluşturma, İngilizce ve koyu mod kontrol edildi.
- Sayfa yenilendiğinde ana sayfanın açıldığı, dil/tema tercihlerinin, örnek yazının ve kaydedilen mekânın korunduğu doğrulandı.
- Dar telefon görünümü ve geniş tarayıcı görünümü incelendi. Gerçek iOS/Android cihaz testi sonraki aşamadadır.

## Teknik başvuru kaynakları

- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Expo ile Supabase](https://docs.expo.dev/guides/using-supabase/)
- [Supabase erişim kuralları](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Expo: react-native-maps](https://docs.expo.dev/versions/latest/sdk/map-view/)
- [React Native Linking](https://reactnative.dev/docs/linking)
- [Expo çoklu dil rehberi](https://docs.expo.dev/guides/localization/)
