# Gezgin

İstanbul’da ilgi alanlarına göre yer keşfetmeyi sağlayan React Native / Expo uygulaması. Mobile Application Development dönem projesi · **v1.0.0** · Ahmet Baha Büyükadem.

**Uygulama geliştirme ve kabul aşaması tamamlandı.** 14 Aralık’ta 29 sayfalık İngilizce PDF ve 35 ekran görüntüsü hazırlandı; [belge kaynakları ve yeniden üretim](docs/submission/README.md). Sunum ve son teslim kontrolü sıradaki aşamadır. [Görevler](docs/ROADMAP.md) · [Son kabul kaydı](docs/RELEASE_ACCEPTANCE.md) · [GitHub](https://github.com/BahaBadem/MyApp).

## Özellikler

- **Keşif:** Kadıköy, Üsküdar, Beşiktaş, Fatih, Beyoğlu, Sarıyer, Beykoz ve Adalar’da 64 yer, dokuz kategori, 175 kategoriye özel öneri.
- **Filtreler:** aktivite, çoklu bölge, Türkçe karakter toleranslı yer adı araması; tahmini ziyaret süresi için 30 dakika / 1 / 2 / 4 saat üst sınırı. Seçilen aktivitelerin tamamı eşleşir; seçilen bölgelerden herhangi biri yeterlidir.
- **Harita:** liste/harita geçişi, işaretten yer detayı, dış uygulamada yol tarifi. Seçimler sekmeler ve detay dönüşünde korunur.
- **Yakınımdaki Yerler:** düğmeye basınca konum izni, 1 / 3 / 5 / 10 km; başlangıç 3 km. Kuş uçuşu mesafe ve yakından uzağa sıralama.
- **Hesap ve favoriler:** gerçek Supabase kaydı/girişi, oturum kalıcılığı; kullanıcıya özel yer, aktivite ve blog koleksiyonları.
- **Topluluk:** yazı oluşturma, düzenleme, silme ve admin onayına gönderme. Admin onay/ret/yayından kaldırma; yayındaki yazı değişince yeniden onay.
- **İçerik yönetimi:** admin için ana sayfa, bölge ve yer düzenleme. Yetkiler PostgreSQL RLS ile korunur.
- **Arayüz:** Türkçe/İngilizce, açık/koyu tema, kalıcı tercihler, klavyeye ve güvenli alanlara uyumlu formlar; İstanbul merkez hava durumu.
- **Kaynaklar:** ziyaret notları, yaklaşık konum açıklaması, tarihli kaynaklar ve fotoğraf üreticisi/lisans bağlantıları.

Kategoriler: Bisiklet, Doğa Yürüyüşü, Manzara İzleme, Balık Tutma, Tarihî Yer Gezisi, Müze Gezisi, Fotoğraf Çekimi, Sahil Yürüyüşü, Park Ve Piknik.

## Çalıştırma

Doğrulama ortamı: Node **24.21.0**, npm **11.19.0**, Expo **58.1.1 / SDK 58**. Telefonda SDK 58 ile uyumlu Expo Go gerekir.

```sh
git clone https://github.com/BahaBadem/MyApp.git
cd MyApp
npm ci
cp .env.example .env
```

`.env` içine kendi Supabase proje adresini ve **publishable** anahtarını yaz:

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://PROJECT_REF.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
EXPO_PUBLIC_AUTH_REDIRECT_URL=http://localhost:8081/
```

`EXPO_PUBLIC_` değerleri uygulama paketinde görülebilir. Secret/service-role anahtarı ve veritabanı parolası bu alanlara konmaz. Yerel `.env` dosyaları Git dışında tutulur.

Yeni Supabase projesi için `npm run db:prepare` çalıştır; üretilen `build/supabase-setup.sql` dosyasını SQL Editor’de bir kez uygula. Mevcut veritabanına bütün kurulum dosyasını tekrar uygulama. Hesap, demo e-posta ayarı ve ilk admin ataması [kurulum rehberinde](docs/SUPABASE_SETUP.md) anlatılır. Demo ortamında kullanıcı kararıyla e-posta onayı kapalıdır; kayıt gerçek Auth oturumu oluşturur.

```sh
npm run mobile
```

Bilgisayar ve iPhone aynı ağdayken terminaldeki QR kodunu Kamera ile aç. Metro açık kalmalı. Web önizlemesi için `npm run mobile -- --web`; ağ sorunları ve cihaz adımları [mobil rehberde](docs/MOBILE_TESTING.md). Supabase ayarı olmadan başlangıç kataloğu incelenebilir; hesap, ortak veri ve yayın işlemleri bağlantı gerektirir.

## Doğrulama

```sh
npm test
npm run typecheck
npm run db:prepare
npm run test:db:local
npx expo export --platform all
```

13 Aralık kabulü: **58 otomatik test**, TypeScript, tekrarlanabilir seed, yerel PostgreSQL/RLS ve web/iOS/Android paketleme geçti. Yerel SQL testinde Auth temsil edilir; gerçek Supabase hesap ve rol kabulü 6–7 Aralık’ta uygulama ve SQL üzerinden ayrıca yapıldı. iPhone’da harita, yakınlık, yol tarifi, klavye/güvenli alan, yeniden açılış kalıcılığı ve bağlantı toparlanması kullanıcı tarafından doğrulandı. Android fiziksel cihaz testi kullanıcı kararıyla kapsam dışıdır. Ayrıntılar [son kabul kaydında](docs/RELEASE_ACCEPTANCE.md).

## Mimari

| Bölüm | Konum |
| --- | --- |
| Ana arayüz ve ekranlar | `src/GezginApp.tsx`, `src/screens/` |
| Oturum, ortak durum, veri yenileme | `src/state/`, `src/services/` |
| Filtre, yakınlık ve harita hesapları | `src/utils/`, `src/components/PlaceDiscovery.tsx` |
| Başlangıç kataloğu, kaynaklar ve fotoğraflar | `src/data/` |
| Şema, RLS, başlangıç verisi, SQL testleri | `supabase/` |
| Otomatik kontroller ve veri hazırlığı | `tests/`, `scripts/` |

React 19.3 / React Native 0.88.1, TypeScript ve Context kullanılır. Native harita `react-native-maps`, konum `expo-location`; web haritası Leaflet/OpenStreetMap ile çalışır. Supabase Auth/PostgREST istekleri `fetch` üzerinden yapılır. Ortak veriler sunucuda; oturum ve tercihler cihazda saklanır. Konum tek sefer alınır, Supabase’e yazılmaz. Keşif filtreleri uygulama yeniden açılınca sıfırlanır.

## Tamamlanan Sürümün Sınırları

- Süreler planlama tahminidir; yolculuk, sıra ve molaları kapsamaz. Bütçe filtresi kullanıcı kararıyla sonraki sürüme bırakıldı.
- Harita işaretleri yaklaşık alan konumudur; giriş kapısı doğruluğu veya navigasyon rotası vaat etmez. Güncel ziyaret koşulları resmî kaynaklardan kontrol edilir.
- 60 yer mekân/kıyı fotoğrafı, üç yer çevre fotoğrafı kullanır. Yenikapı’nda bölge kapağı vardır. Çevre/bölge fotoğrafları açıkça etiketlenir; adminin farklı görseli korunur. [Fotoğraf atıfları](docs/ASSET_CREDITS.md).
- Beş bölge/kategori eşleşmesinde doğrulanmış öneri yoktur; açıklama gösterilir. [İçerik kapsamı ve kaynaklar](docs/CONTENT_SOURCES.md).
- Harita, görseller, hava durumu ve ortak veri internet ister. Tam çevrimdışı kullanım eklenmedi.
- Kabul hedefi Expo Go’dur. Mağaza yayını/bağımsız native kurulum paketi hazırlanmadı; bağımsız Android haritasının sağlayıcı anahtarı ayrıca yapılandırılır.

Görseller kendi lisanslarına, Material Symbols fontu [paketteki lisansa](assets/licenses/MaterialSymbols-LICENSE.txt) tabidir.
