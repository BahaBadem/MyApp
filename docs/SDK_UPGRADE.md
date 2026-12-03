# Expo SDK 58 Uyumluluk Düzeltmesi

Kullanıcının iPhone ekranı, kurulu Expo Go’nun SDK 58, projenin SDK 57 olduğunu gösterdi. Proje SDK 58’e yükseltildi; SDK sürümü uygulama sürümünden ayrıdır. Gezgin uygulama sürümü hâlâ 0.1.0’dır.

| Paket | Önce | Sonra |
| --- | --- | --- |
| Expo | 57.0.25 | 58.1.1 |
| React / React DOM | 19.2.3 | 19.3.0 |
| React Native | 0.86.3 | 0.88.1 |
| expo-file-system | 57.0.7 | 58.0.16 |
| expo-font | 57.0.4 | 58.0.12 |
| expo-status-bar | 57.0.1 | 58.0.5 |
| react-native-safe-area-context | 5.7.0 | 5.11.1 |
| react-native-web | 0.21.3 | 0.21.4 |

Expo yükseltildi, ardından Expo’nun SDK bağımlılık eşleme işlemiyle paket sürümleri birlikte hizalandı. package-lock.json da güncellendi. Expo’nun eklediği expo-font ve expo-status-bar yapılandırma eklentileri app.json içinde bulunur.

## Kod Uyarlamaları

- React Native’in yeni tiplerinde kaydırma referansı ScrollViewInstance olarak tanımlandı.
- SDK 58’de asenkron olan File.write işlemi await ile beklenir. Böylece mevcut yazma kuyruğu işlemin bitmesini ve hatasını takip eder.
- Cihazdaki kayıt dosyasının adı değiştirilmedi; yer, kategori ve blog kimlikleri korunur.
- README ve telefon test rehberi SDK 58 için güncellendi.

## Yeniden Açma

1. Eski SDK 57 sunucusunu çalıştıran terminalde Ctrl+C kullan.
2. Proje klasöründe şu komutu çalıştır:

```sh
npm run mobile -- --clear
```

3. Telefonda eski hata ekranından çık, Expo Go ana sayfasına dön ve yeni QR kodunu okut.
4. iPhone’da terminal ve Expo Go içindeki Expo hesabı aynı olmalı. Ayrıntılar: [mobil test rehberi](MOBILE_TESTING.md).

## Bağımlılık Kontrolü

Yükseltmeden sonra Expo Doctor 20/20 kontrolü geçti. Uyumlu npm audit düzeltmeleri uygulandı; Windows süreç başlatma, WebSocket ve minifier için bildirilen üç sorun giderildi. Expo fingerprint aracının minimatch zincirinde üç orta önem kaydı kaldı. npm’nin önerdiği zorlamalı çözüm Expo 52’ye düşürdüğü için uygulanmadı; bu, SDK 58 uyumluluk düzeltmesini geri alırdı.

Native cihaz kabul testi ayrı T10 görevidir. JavaScript paketleme, iPhone’da uygulamanın açıldığını veya bir APK üretildiğini göstermez.

## Doğrulama Sonuçları

- TypeScript kontrolü geçti; mevcut 10 otomatik test başarılı.
- Web, Android ve iOS JavaScript paketleri SDK 58 ile oluşturuldu.
- Yeni sunucunun iOS manifest yanıtı HTTP 200, sdkVersion 58.0.0 ve runtimeVersion exposdk:58.0.0 olarak doğrulandı.
- Yeni sunucuda web ana sayfası ve Bölgeler geçişi kontrol edildi; sekiz bölge göründü.
- Paket tanımları ile kilit dosyasının eşleştiği doğrulandı.
- Eski 8081 sunucusu kullanıcının terminalinde açık kalabilir; telefonda tekrar denemeden önce durdurulup önbellek temizlenerek yeniden başlatılmalıdır.

Resmî başvurular: [SDK yükseltme](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/), [SDK 58 değişiklikleri](https://expo.dev/changelog/sdk-58), [SDK 58 FileSystem](https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/).
