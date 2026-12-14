# Gezgin · Filtre Ve Harita · 13 Aralık 2026

## Kullanıcı Tarafından Onaylanan Kararlar

| Konu | Davranış |
| --- | --- |
| Filtreler | Aktivite, bölge, süre ve yer adına göre arama. Bütçe şimdilik ertelendi. |
| Çoklu aktivite | Seçilen aktivitelerin **tamamı** aynı yerde yapılabilmeli (VE). |
| Çoklu bölge | Seçilen bölgelerden herhangi biri eşleşebilir (VEYA). |
| Filtreleri birleştirme | Ad + aktivite + bölge + süre + etkinse yakınlık birlikte uygulanır. |
| Süre | En fazla 30 dk / 1 saat / 2 saat / 4 saat; sınır kapsayıcıdır. |
| Süre niteliği | Yer düzeyinde editoryal ziyaret tahmini. Ulaşım, sıra ve molalar hariç; aktiviteye/kişiye göre değişebilir. |
| Bilinmeyen süre | Süre sınırı yoksa görünür; süre sınırı varsa elenir. |
| Yakınlık | 1 / 3 / 5 / 10 km; ilk kullanım 3 km. Kuş uçuşu mesafe; en yakından uzağa sıralama. |
| Konum | Yalnız düğmeye dokunulduğunda tek ön plan ölçümü; bellekte tutulur, sunucuya veya cihaz depolamasına yazılmaz. |
| Görünümler | Bölgeler mevcut kartları korur. Liste/Harita aynı filtreleri ve sonuçları kullanır. |
| Yol tarifi | iOS Apple Maps; Android Google Maps, açılmazsa Google Maps web. Koordinatlar uygulama haritasıyla aynıdır. |

## Uygulama

- `src/utils/placeFilters.ts`: saf filtreleme, Türkçe karakter/harf toleransı, tekil yer sonuçları ve yakınlık sıralaması.
- `src/components/DiscoveryFilters.tsx`: taslak paneli; Uygula sonuçları değiştirir, Kapat taslağı iptal eder. Temizle taslağı sıfırlar; sonuçlara uygulamak için göster düğmesi kullanılır.
- `src/components/PlaceDiscovery.tsx`: arama, aktif etiketler, toplam sayı, Liste/Harita, temizleme ve konum akışı.
- `src/data/visitEstimates.ts`: 64 başlangıç yeri için açık editoryal süre tahminleri. Yerlerin resmî kaynaklarından alınmış süreler olarak sunulmaz. Yeni/tanımlanmamış yerlerin süresi bilinmeyen kalır. Mevcut Supabase şeması değişmedi; süre düzenleme şimdilik bu içerik dosyasındadır.
- `src/services/sharedData.ts`: servisten gelen aynı yer kimliklerine süreleri bağlar; mevcut ortak içerik/favori/hesap kuralları değişmez.
- `src/services/location.ts` ve `.web.ts`: yerel `expo-location` / tarayıcı geolocation; izinsiz, kapalı servis, hatalı koordinat ve zaman aşımında açıklama. Başlangıçta konum istemez; arka plan izni/takibi yoktur. İptal/temizleme sonrası geç gelen sonuç uygulanmaz.
- `src/components/PlacesMap.tsx` / `.web.tsx`: mobilde `react-native-maps`, webde Leaflet 1.9.4 + OpenStreetMap. Harita işareti yer detayını açar; yaklaşık konum etiketi gösterilir. Harita yüklenmese de yer listesi erişilebilir kalır. Koordinatsız yer haritada gösterilmez; listeden kaldırılmaz (yakınlık araması dışında).
- Web haritasındaki katalog değerleri JSON olarak kaçırılır ve DOM metni olarak kullanılır. İleti kaynağı iframe/pencere ile doğrulanır; Leaflet sürümü ve bütünlük hash’i sabittir. OpenStreetMap atfı ve normal tarayıcı Referer/caching davranışı korunur.

## Teknik Doğrulama

| Kontrol | Sonuç |
| --- | --- |
| `npm test` | 47 test geçti: mevcut hesap/oturum/içerik, filtre/süre/mesafe, koordinat/URL, native yol tarifi→web yedeği ve native/web konum hata senaryoları. |
| `npm run typecheck` | Geçti. |
| Üç platform JavaScript paketlemesi | Web/iOS/Android export geçti; fiziksel cihaz testi değildir. |
| Canlı web: birleşik filtre | Manzara İzleme + Fotoğraf Çekimi + Üsküdar + en fazla 1 saat → Salacak Sahili ve Büyük Çamlıca Tepesi, toplam 2 yer. |
| Canlı web: harita → detay | Salacak işaretine dokununca doğru yerin detay penceresi açıldı; tek yer harita önizlemesi açıldı. |
| Canlı web: harita tabanı | OSM görselleri/atfı görsel olarak doğrulandı. İlk Referer sorunu düzeltildi. |
| Canlı web: boş sonuç | Var olmayan ad → 0 yer ve temizleme eylemi. |
| Canlı web: taslak iptali | Salacak aramasında Bisiklet taslağı 0 sonuç verdi; panel kapatılınca uygulanmadı, önceki 1 sonuç korundu. |
| Canlı web: konum isteği iptali | Yakınımdaki Yerler’de Konum Alınıyor/Vazgeç göründü; Vazgeç sonrası arama ve önceki Salacak sonucu korundu. |
| Canlı web: dar ekran | 390×844 görünümde panel kontrol edildi; sonuç düğmesi alt kenarı 828 px ile ekran içinde kaldı. |
| Gerçek iPhone: harita → detay | Kullanıcı 13 Aralık’ta haritanın göründüğünü ve işaretten yer detayının açıldığını doğruladı. |
| Gerçek iPhone: konum/yakınlık | Kullanıcı konum izni sonrası 3 km seçili mesafe alanı ve sonuç/boş sonuç akışının göründüğünü doğruladı. |
| Gerçek iPhone: dış yol tarifi/dönüş | Kullanıcı doğru yerin haritada açıldığını ve Gezgin’e dönüşte filtrelerin korunduğunu doğruladı (13 Aralık). |
| Cihaz/sürüm kaydı | Kullanıcı: yalnız iPhone erişilebilir, iOS 27.2.1 ve Expo SDK 58. Telefon modeli ve Expo Go uygulamasının tam sürümü paylaşılmadı. |
| Görev kapanışı | T17–T18, 13 Aralık kullanıcı talebiyle kapatıldı. Android fiziksel test kapsam dışı; iPhone son izin reddi deneyi yapılmış sayılmaz. Mevcut gerçek cihaz ve otomatik kanıtlar kabul edildi. |

## T17–T18 Ek Doğrulaması · 13 Aralık

- Native konum servisinin kapalı olması, iznin reddedilmesi, geçersiz koordinat ve 20 saniyelik zaman aşımı senaryoları gerçek servis kodu üzerinde taklit sağlayıcıyla otomatik doğrulandı. Bunlar fiziksel GPS/izin ekranı testi yerine geçmez.
- Native harita bağlantısı başarısız olduğunda aynı hedef koordinatının HTTPS web yedeğinin denendiği, iki açılış da başarısızsa hatanın arayüze döndüğü ve koordinatsız kayıt için bağlantı denenmediği otomatik doğrulandı.
- Konum yenileme başarısız olduğunda önceki konum/yakınlık filtresi artık temizlenir. Ad, aktivite, bölge ve süre seçimleri korunur; izin reddinden sonra eski konuma göre sessizce sonuç üretilmez.
- Bu bilgisayarda PATH üzerinde `adb` ve `xcrun simctl` bulunmadı. Android cihaz testi veya simulator kabulü yapılmış gibi işaretlenmedi. Mevcut iPhone harita/yakınlık sonuçları korunur; kalan cihaz sonuçları kullanıcıdan beklenir.
- Kullanıcı yalnız iPhone’un yanında olduğunu, iOS 27.2.1 / Expo SDK 58 kullandığını ve doğru yere yol tarifi/filtrelerin korunması testinin geçtiğini doğruladı. Tam cihaz modeli ve Expo Go sürüm numarası varsayılmaz.
- Kullanıcı Android testi yapmayacağını ve T17–T18’in kapatılmasını istedi. Bu görevler mevcut iPhone/web/otomatik kanıtlarla kapatıldı. Son iPhone izin reddi deneyi için yanıt alınmadı; test yapılmış sayılmaz ve görev kapanışını engellemez.

## İleride Yeniden Kullanılabilecek Kontrol Listesi

T17–T18 kapanışı için aşağıdaki adımların tekrar yapılması istenmiyor. Android fiziksel testi kullanıcı kararıyla kapsam dışıdır.

1. Expo Go sürümünü, cihaz modelini ve OS sürümünü kaydet. Bölgeler → Harita’da harita ve işaretler görünmeli; işaretten doğru detay açılmalı.
2. Bir aktivite, iki aktivite, birden fazla bölge ve süre seçimini dene. Liste/Harita arasında sonuç ve seçimin korunduğunu kontrol et.
3. Yakınımdaki Yerler’e basmadan konum izni sorulmamalı. İzin verilince 3 km başlangıcı, yarıçaplar, mesafe ve yakınlık sırası görünmeli. Bölgede katalog yeri yoksa boş sonuç normaldir.
4. Konum iznini reddet/servisi kapat; açıklama görünmeli, diğer filtreler çalışmalı. Bekleyen isteği iptal edip temizledikten sonra geç sonuç filtreleri geri getirmemeli.
5. Yer detayındaki Yol Tarifi doğru konuma geçmeli. Dış haritadan uygulamaya dönünce filtreler korunmalı.
6. Harita ile sayfayı kaydırma hareketlerini, modalı, Android geri tuşunu, klavyeyi ve TR/EN/koyu temayı kontrol et.

## Harita Sağlayıcısı Notları

Expo Go’da bu harita sürümü için ek anahtar gerekmiyor. Bağımsız Android development/store binary’de Google Maps projesi/anahtarı ve uygulama imzası yapılandırılmalıdır; bu çalışma mağaza yayını yapmaz.

Web haritası ve görseller internet gerektirir. Üretim ölçeğinde sağlayıcı/kota politikası ayrıca değerlendirilir; toplu tile indirme veya çevrimdışı önbellek özelliği eklenmedi.

Kaynaklar: [Expo SDK 58 Harita](https://docs.expo.dev/versions/v58.0.0/sdk/map-view/), [Expo Konum](https://docs.expo.dev/versions/v58.0.0/sdk/location/), [Leaflet 1.9.4](https://leafletjs.com/reference-1.9.4.html), [OpenStreetMap Tile Policy](https://operations.osmfoundation.org/policies/tiles/).
