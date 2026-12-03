# Gezgin · iPhone Ve Android Test Rehberi

Bu yönerge mevcut Expo **58.1.1 / SDK 58** projesi içindir. Kullanıcının hem iPhone hem Android telefonuna erişimi vardır. Native cihaz testleri henüz yapılmadı; aşağıdaki tablo sonuçları toplamak içindir. Tarayıcıda dar ekran kontrolü ve JavaScript paketleme, native cihaz testi yerine geçmez.

## Önce Sürüm Uyumluluğu

Expo Go içindeki SDK ile projenin SDK’sı eşleşmelidir. Mağazadaki en yeni Expo Go sürümünün SDK 58’i açacağını varsayma.

- **Android:** [Expo’nun SDK 58 Android sayfasını](https://expo.dev/go?platform=android&device=true&sdkVersion=58) kullan. Sayfa resmî indirme/kurulum seçeneklerini gösterir.
- **iPhone:** App Store’daki SDK 58 destekleyen Expo Go’yu kullan. Kullanıcının gönderdiği hata, telefonda SDK 58 fakat projede SDK 57 bulunduğunu gösterdi; proje SDK 58’e yükseltildi. Bu test için ücretli Apple Developer üyeliği veya TestFlight gerekmez. Expo hesabı koşulu aşağıdadır.
- **Mac’te iOS Simulator:** SDK 58 ile uyumlu Expo Go sürümü kurulabilir. Tam Xcode ve simulator runtime gerekir; yalnız Command Line Tools yeterli değildir.

Resmî açıklama: [Expo Go sürüm uyuşmazlığı](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/).

## SDK Yükseltmesinden Sonra

Yükseltmeden önce açtığın **SDK 57 Metro terminalini `Ctrl+C` ile durdur**. Sonra proje klasöründe:

```sh
npm run mobile -- --clear
```

Telefonunda eski hata ekranından çıkıp Expo Go ana sayfasına dön ve yeni sunucunun QR kodunu okut. Eski sunucunun QR kodunu kullanma. Başka bilgisayarda veya eski paketlerin kaldığı bir kopyada önce `npm ci` çalıştır. Bu depoda paketler yükseltme sırasında yüklendi; aynı bilgisayarda tekrar kurman gerekmez.

Hata hâlâ “proje SDK 57 kullanıyor” diyorsa eski sunucuya veya başka proje klasörüne bağlanıyorsundur. Terminalde `node -p "require('./node_modules/expo/package.json').version"` çıktısı `58.` ile başlamalı.

## Telefonda Başlatma

1. Bilgisayar ile telefonu aynı Wi-Fi ağına bağla.
2. Uyumlu Expo Go’yu telefona kur. iPhone’da Expo CLI ve Expo Go içinde **aynı Expo hesabına** giriş yap. Bu hesap Gezgin’in demo profili değildir.
3. Mac Terminal’de proje klasörüne geç:

```sh
cd /Users/ahmetbahabuyukadem/Desktop/MyApp
```

Paketler bu bilgisayarda yüklüdür. Başka bilgisayarda veya temiz kurulumda önce `npm ci` çalıştır.

4. Gerekliyse Expo hesabına giriş yap, ardından sunucuyu aç:

```sh
npx expo login
npm run mobile
```

`mobile`, `expo start --go --lan` komutunu çalıştırır. Giriş bilgilerini kendi terminalinde/Expo ekranında gir. Mac Terminal açık kalsın.

5. Terminaldeki QR kodunu **iPhone’da Kamera**, **Android’de Expo Go içindeki QR tarayıcısı veya sistem kamerası** ile okut ve Expo Go’da aç.
6. Gezgin ana sayfası açılmalı. Bilgisayardaki `127.0.0.1:8081` adresini telefona yazma: telefonda bu adres telefonun kendisini gösterir.

Başka bir Metro sunucusu zaten 8081’i kullanıyorsa onu kendi terminalinde `Ctrl+C` ile kapat; iki farklı Gezgin sunucusunu karıştırma. Alternatif port gerekiyorsa `npm run mobile -- --port 8082` kullan; terminaldeki yeni QR/URL esas alınır.

## Bağlantı Sorunları

| Belirti | Yapılacak işlem |
| --- | --- |
| Aynı ağda bağlanamıyor | Misafir/üniversite Wi-Fi ağında cihazlar birbirini göremeyebilir. Ortak bir yerel ağ veya uygun telefon erişim noktası dene. |
| iPhone hesabı uyuşmuyor | Terminalde `npx expo whoami` ile hesabı kontrol et; Expo Go’da aynı hesaba giriş yap. |
| Expo Go sürümü uyumsuz | SDK 58’e uygun istemciyi kullan; iPhone için yukarıdaki uyumluluk bölümünü izle. Bu bir uygulama ekran hatası değildir. |
| Eski kod görünüyor | Normal modda `r` ile yeniden yükle. Gerekirse sunucuyu durdurup `npm run mobile -- --clear` çalıştır. |
| LAN bağlantısı mümkün değil | Sunucuyu durdurup aşağıdaki tunnel komutunu kullan. İlk kullanımda ngrok desteği kurulumu istenebilir. |

```sh
npm run mobile:tunnel
```

Tunnel bağlantısı internet gerektirir ve LAN’dan daha yavaş olabilir. Bu çalışma sırasında tunnel başlatılmadı veya ek paket kurulmadı.

### Bu Bilgisayardaki Dosya İzleme Sorunu

Önceki çalışmada Metro dosya izleyicisi `EMFILE` hatası verdi. Tekrar olursa normal sunucuyu kapatıp şu geçici yolu kullan:

```sh
CI=1 npm run mobile
```

Bu mod dosya izlemeyi ve etkileşimli terminal menüsünü kapatır; QR kodu gösterilmeyebilir. LAN adresini öğrenmek için Mac’te ayrı terminalde şunu çalıştır:

```sh
ipconfig getifaddr en0
```

Sonuç örneğin `192.168.1.20` ise proje bağlantısı `exp://192.168.1.20:8081` olur. Bu yalnızca örnektir; kendi ağ adresini kullan. Komut boş dönerse Sistem Ayarları → Wi-Fi → bağlı ağın ayrıntılarından IP adresini kontrol et.

- Android’de Expo Go’nun URL ile açma alanına `exp://...` bağlantısını gir.
- iPhone’da uyumlu Expo Go kuruluysa bu bağlantıyı Safari’den aç. Aynı Expo hesabı koşulu devam eder.
- Kod değişince sunucuyu `Ctrl+C` ile durdurup tekrar başlat; telefonda projeyi yeniden aç. `CI=1` modunda otomatik yenileme ve terminal kısayolları beklenmez.

## İki Telefonda Aynı Kontrol Listesi

Tablodaki sonuçları **Geçti / Hata / Denenmedi** olarak doldur. Hata olursa hangi adımda oluştuğunu ve terminaldeki hata metnini kaydet.

| Kontrol | Beklenen davranış | iPhone | Android |
| --- | --- | --- | --- |
| İlk açılış | Gezgin ana sayfada açılır; uygulama çökmez. | Denenmedi | Denenmedi |
| Alt menü | Kaydedilenler, Bölgeler, ortada Ana Sayfa, Topluluk, Ayarlar açılır. | Denenmedi | Denenmedi |
| Sekiz bölge | Her bölgede dokuz kategori başlığı ve kategori altındaki kartlar görünür. | Denenmedi | Denenmedi |
| Arama | `Üsküdar` bulunur; eşleşmeyen aramada boş durum gösterilir. | Denenmedi | Denenmedi |
| Yer detayı | Açıklama, kategoriye özel aktiviteler, ziyaret notu, kaynak/tarih gösterilir. | Denenmedi | Denenmedi |
| Dış harita | Haritada Aç, telefonun harita uygulamasını veya web yedeğini açar. | Denenmedi | Denenmedi |
| Kaynak | Bir resmî kaynak bağlantısı tarayıcıda açılır veya hata geri bildirimi gösterilir. | Denenmedi | Denenmedi |
| Misafir kaydı | Kaydetme ve yazı oluşturma eylemi demo profiline yönlendirir. | Denenmedi | Denenmedi |
| Demo favori | Görünen adla devam edince bekleyen kayıt tamamlanır; doğru koleksiyonda görünür. | Denenmedi | Denenmedi |
| Yazı formu | Boş/geçersiz form reddedilir; geçerli başlık/metin/etiketlerle cihazda yazı oluşur. | Denenmedi | Denenmedi |
| Kendi yazısı | Cihazdaki yazı düzenlenir; silme onayından sonra kaldırılır. | Denenmedi | Denenmedi |
| Dil/tema | TR/EN ve koyu mod değişir; metinler taşmaz. | Denenmedi | Denenmedi |
| Yeniden açılış | Ana sayfa açılır; dil, tema, demo adı, favori ve yazı korunur. | Denenmedi | Denenmedi |
| Klavye/çentik | Yazı formu klavye altında kalmaz; üst ve alt güvenli alanlar uygundur. | Denenmedi | Denenmedi |
| Geri/kapat | Açık pencere kapanır; Android geri tuşu önce pencere/detaydan geri döner. | Denenmedi | Denenmedi |
| Ağ kesintisi | Proje ilk kez yüklendikten sonra ağı kesip hava yenilemesini dene; uydurma sıcaklık gösterilmez. | Denenmedi | Denenmedi |

Veriler cihaz bazlıdır: iPhone’da oluşturduğun yazının Android’de görünmemesi bu prototipte beklenen davranıştır. Demo adı gerçek hesap değildir. Filtreler, uygulama içi harita ve ortak topluluk henüz test edilecek hazır özellikler değildir.

Hava ve fotoğraf internet ister; Expo geliştirme sunucusuna ilk yükleme de bağlantı gerektirir. Ağ kesme deneyi tam çevrimdışı uygulama desteği testi olarak yorumlanmaz.

## Emülatör / Simülatör Alternatifi

- **iOS:** Mac’te tam Xcode’u kur, Xcode → Settings → Components bölümünden iOS runtime ekle. Simulator hazır olduğunda `npm run ios` çalıştır.
- **Android:** Android Studio’da bir sanal cihaz oluşturup başlat; ardından `npm run android` çalıştır.

Bu bilgisayarda kontrol sırasında yalnız Command Line Tools seçiliydi; `simctl` ve PATH üzerinde `adb` bulunamadı. Bu nedenle bu belge native test yapılmış gibi sonuç içermez. Telefonlarda Expo Go testi için Android Studio veya Xcode kurulması gerekmez; SDK uyumluluğu yine gerekir.

## Test Kaydı Şablonu

```text
Tarih:
Telefon modeli / işletim sistemi:
Expo Go sürümü / desteklediği SDK:
Bağlantı: LAN / Tunnel
İlgili görev: T10
Kontrol adımı:
Sonuç: Geçti / Hata
Beklenen / gözlenen:
Hata metni veya ekran görüntüsü:
```

## Resmî Başvurular

- [Expo · Geliştirme sunucusu ve QR ile açma](https://docs.expo.dev/get-started/start-developing/)
- [Expo · SDK uyuşmazlığı ve cihaz seçenekleri](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/)
- [Expo · SDK 58 Android istemcisi](https://expo.dev/go?platform=android&device=true&sdkVersion=58)
- [Expo · iOS Simulator kurulumu](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo · Development build seçeneği](https://docs.expo.dev/develop/development-builds/create-a-build/)
