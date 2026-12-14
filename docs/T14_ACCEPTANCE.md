# T10–T14 · Kabul Kaydı

Son güncelleme: **7 Aralık 2026**. Kodun hazır olması ve canlı kabulün tamamlanması ayrı kaydedilir.

| Görev | Doğrulanan | Tamamlanması için kalan |
| --- | --- | --- |
| T10 | Üç platformun JavaScript paketleri üretildi. **iPhone ilk açılışı kullanıcı tarafından geçti bildirildi.** | iPhone diğer kontrolleri/model/iOS/Expo Go sürümü ve Android sonuçları. |
| T11 | **Tamamlandı.** Ortak katalog ve misafir/kullanıcı/admin erişim kuralları gerçek Supabase PostgreSQL üzerinde geçti; ek migration canlıya uygulandı. | Bu görevin kalan kabul koşulu yok. Gerçek Auth oturumları T12'de ayrıca doğrulanır. |
| T12 | **Tamamlandı (web).** İki gerçek hesapla kayıt/giriş/çıkış, yanlış parola, oturum geri yükleme ve bekleyen kaydetme/yazma eylemine devam etme doğrulandı. | Native cihaz kabulü T10'da ayrıca tutulur. |
| T13 | **Tamamlandı (web + SQL).** A'nın üç favori türü kalıcı; B ayrı koleksiyonla açılır. Ekleme/kaldırma ve yeniden açılışta kalıcılık doğrulandı; hesaplar arası yazma/okuma SQL/RLS ile de sınandı. | Native cihaz kabulü T10'da ayrıca tutulur. |
| T14 | **Tamamlandı.** Gerçek admin/yazar/B arayüzlerinde gönderim, ret, yeniden gönderim, onay, düzenlemeyle yeniden onay ve kaldırma geçti. Onaylı yazı gerçek iPhone'da görüldü (kullanıcı bildirimi). | Bu görevin kalan kabul koşulu yok. iPhone'un genel native kontrolleri T10'dadır. |

## Düzeltilen Hatalar

- Gecikmiş giriş/kayıt yanıtı çıkıştan sonra oturumu yeniden açamaz; eski giriş yanıtı yeni hesabı değiştiremez.
- Gecikmiş cihaz oturumu okuması, çıkışı veya hesap değişimini geri alamaz.
- Bozuk oturumlar ve Auth tarafından engellenmiş hesaplar kalıcı kayıttan temizlenir.
- Native oturum dosyasında asenkron `File.write` sonucu beklenir; yazma hatası çağırana ulaşır.
- Başlangıçtaki oturum yükleme bitmeden arka plan yenilemesi başlamaz.
- Kaldırılmış yazı, yazarı admin olsa bile düzenlenerek yeniden onaya gönderilemez.

## Yerel Kontroller

```sh
cd /Users/ahmetbahabuyukadem/Desktop/MyApp
npm run typecheck
npm test
npm run test:db:local
npx expo export --platform all --output-dir build/t14-export
```

Sonuç: TypeScript, **28 otomatik test**, SQL/RLS senaryoları ve üç platformun JavaScript paketlemesi geçti. `test:db:local`, PostgreSQL/Wasm (PGlite) ile migration'ları, seed'in iki kez çalıştırılmasını, erişim kurallarını ve test verilerinin rollback ile temizlenmesini doğrular. Yalnız Auth şeması ve `auth.uid()` test ortamında temsil edilir. Bu, gerçek Supabase Auth veya telefon testi değildir.

## Canlı Supabase Doğrulaması · 6 Aralık

Proje: `rtxjpmlyjhgvglikodtw`. Katalog: **8 bölge, 9 kategori, 64 mekân, 175 aktivite ilişkisi**. Test öncesi mevcut **2 profil ve 1 admin** doğrulandı; mevcut kullanıcı rolleri değiştirilmedi.

- `202612060001_removed_posts.sql` SQL Editor'de uygulandı. Sonuç: `REMOVED_POST_GUARD_APPLIED`.
- Depodaki `access_rules.sql` senaryoları, psql'e özgü son `\echo` satırı çıkarılarak gerçek Supabase üzerinde çalıştırıldı. Sonuç: `GEZGIN_RLS_ACCEPTANCE_PASSED`.
- Ayrı temizlik sorgusu sonucu: **`test_users=0; test_posts=0; guard=true`**. Test kullanıcıları/yazıları ve geçici içerik değişiklikleri `ROLLBACK` ile geri alındı; migration kalıcıdır.
- Dashboard → Sign In / Providers: kayıt açık, Email açık, **Confirm email kapalı**. Ayar değiştirilmedi.
- SQL testinde gerçek Auth şeması ve PostgreSQL rolleri kullanıldı; JWT iddiaları test işlemi içinde ayarlandı. Parolayla Supabase Auth giriş/çıkışı veya cihaz testi olarak sayılmaz.

Migration mevcut projeye uygulandı; tekrar çalıştırma. Komut satırı/Node API istekleri ağ/DNS kısıtı nedeniyle `ENOTFOUND` verse de Dashboard sunucu kontrolleri ve tarayıcıdaki gerçek uygulama bağlantısı çalışır. Kullanıcı Metro'yu başlattı; uygulama `http://localhost:8081/` adresinde test edildi.

## Gerçek Uygulama / Auth Kabulü · 6 Aralık

Normal kullanıcı rolleriyle iki gerçek hesap oluşturuldu: **Gezgin Test A** ve **Gezgin Test B**. Geçerli e-posta/parola istekleri uygulama formundan gerçek Supabase Auth'a gönderildi; sahte oturum, Auth tablosuna elle kullanıcı ekleme veya rol yükseltme kullanılmadı. Mevcut admin rolü değiştirilmedi.

| Kontrol | Gözlenen sonuç |
| --- | --- |
| Misafir → blog kaydet → kayıt | Form açıldı; boş kayıt reddedildi. A kaydı gerçek oturum açtı ve bekleyen blog favorisi tamamlandı. |
| Üç koleksiyon | A'da blog=1, aktivite=1, mekân=1. Sayfa yeniden açıldıktan sonra aynı sayılar geri geldi. |
| Yanlış parola | Gerçek giriş isteği hata verdi; oturum oluşmadı. |
| Misafir → yaz → ikinci kayıt | B'nin gerçek kaydından sonra bekleyen hikâye formu açıldı. |
| Hesap izolasyonu | B ilk girişte blog=0/aktivite=0/mekân=0; A'nın kayıtları görünmedi. |
| B ekle/kaldır | Üsküdar blogu B'de eklendi; yeniden açılışta B hesabı geri geldi. Kaldırılıp yeniden açılınca üç koleksiyon da sıfırdı. |
| Gerçek parola girişi | A ve B çıkıştan sonra kendi parolalarıyla tekrar giriş yaptı; doğru profil ve doğru koleksiyon geldi. |
| Yazı formu | Boş form reddedildi; başlık/metin/Kadıköy/Bisiklet ile yayın isteği oluştu. |
| Yazı sahipliği/görünürlük | A'nın Yazılarım bölümünde Onay bekliyor; misafir ve B hesabında görünmedi. A formdan düzenleyip yeniden gönderdi. |

Test hikâyesi: **Gezgin Kabul Testi Mxcbfnb0**. İçerik açıkça test kaydı olarak işaretlidir; son durum **`removed`**, herkese açık değildir. UI testinin iki normal hesabı ve private test verileri tutuldu; SQL `ROLLBACK` temizlik kaydı yalnız SQL testinin ayrı fixture'ları içindir. Test parolaları belgeye veya Git'e yazılmadı. Bağımsız test oturumu çıkış yapılarak kapatıldı; kullanıcının mevcut admin oturumu açık bırakıldı.

## Gerçek Admin Ve İki Cihaz Kabulü · 7 Aralık

Mevcut admin hesabına kullanıcı giriş yaptı; parola asistanla paylaşılmadı. Admin uygulaması `localhost:8081`, bağımsız yazar/B istemcisi farklı origin olan `127.0.0.1:8081` üzerinden çalıştırıldı. Origin ayrımı adminin tarayıcı oturumunu test hesabıyla değiştirmeden eşzamanlı kontrol yapmayı sağladı; iki tarayıcı sekmesi fiziksel iki cihaz diye sayılmadı.

| Kontrol | Sonuç |
| --- | --- |
| Admin reddi | Yayın isteği listesi 1→0; yazarın Yazılarım bölümünde Reddedildi. |
| Ret sonrası yazar düzenlemesi | Formdan düzenlenip tekrar gönderildi; admin listesinde yeniden Onay bekliyor. |
| Admin onayı | Yazar istemcisi yenilendiğinde Yayında; B hesabında yazı okunabiliyor. |
| Başka yazarın arayüz yetkisi | B'nin yazı detayında kaydetme var; düzenleme/silme yok. Veritabanı düzeyindeki değiştirme/silme girişimleri ayrıca SQL/RLS'de reddedildi. |
| Yayımdaki yazının düzenlenmesi | A formdan değiştirdi; yazı açık listeden kalktı ve yeniden onaya gitti. |
| Farklı fiziksel cihaz | Tekrar onaylandıktan sonra kullanıcı **iPhone → Topluluk → Yenile** ile yazıyı gördüğünü doğruladı. |
| Adminin yayından kaldırması | Yazı admin/B'nin açık listesinden çıktı; B'nin kaydedilen blog sayısı 0'a düştü. |
| Kaldırılmış yazıda yazar yetkisi | A'da Yayından kaldırıldı; düzenleme/yeniden gönderme düğmesi yok, kendi yazısını silme düğmesi var. |
| Yazar silme | Silme/sahiplik ve bağlı favori temizliği gerçek SQL/RLS testinde geçti; kalıcı UI silme bu test yazısında yapılmadı. |

İPhone'da kaldırıldıktan sonraki yenileme de ek kontrol olarak kullanıcıya soruldu. T14'ün farklı cihazda yayın görünürlüğü koşulu önceki olumlu bildirimle geçti.

## Canlı API Kabulü

Ağ erişimi olan terminalde `npm run db:check` çalıştırılır. Ayrıntılı API testi için üç **ayrı test hesabı** gerekir: normal kullanıcı A, normal kullanıcı B ve admin. Hesapları uygulamadan oluştur; admin rolünü proje sahibi atar. Parolaları sohbete veya Git'e yazma. Proje kökündeki Git'in dışladığı `.env.acceptance` dosyasına şu alanları yerelde doldur:

```dotenv
GEZGIN_TEST_A_EMAIL=TEST_HESABI_A
GEZGIN_TEST_A_PASSWORD=TEST_PAROLASI_A
GEZGIN_TEST_B_EMAIL=TEST_HESABI_B
GEZGIN_TEST_B_PASSWORD=TEST_PAROLASI_B
GEZGIN_TEST_ADMIN_EMAIL=TEST_ADMIN_HESABI
GEZGIN_TEST_ADMIN_PASSWORD=TEST_ADMIN_PAROLASI
```

Ardından `npm run test:live` çalıştır. Script gerçek Auth kimliğini/rolleri, yanlış parolayı, token yenilemeyi, özel favorileri ve yayın yaşam döngüsünü API'de sınar. A'nın en az bir kaydetmediği mekân ve aktivite bulunmalı. Script UUID'li geçici yazı/favoriler oluşturur; `finally` içinde yalnız testin oluşturduğu kayıtları temizleyip test oturumlarından çıkar. Var olan içerik ve kullanıcı rollerini değiştirmez. Temizlik hatasında ilgili test kaydını bildirir. **Bu script henüz canlıda çalıştırılmadı.** UI kayıt, uygulamayı yeniden açma ve telefon sonuçları ayrıca kaydedilir.

## iPhone İçin İlk Kontrol

Terminalin hangi klasörde olduğundan bağımsız komut:

```sh
npm --prefix /Users/ahmetbahabuyukadem/Desktop/MyApp run mobile -- --clear
```

QR'ı iPhone kamerasıyla aç. Model, iOS ve Expo Go sürümünü kaydet. Açılış/beş sekme, yazı formu/klavye, dış harita ve dil/tema değiştirdikten sonra kapatıp açmayı dene. Ayrıntılı tablo [MOBILE_TESTING.md](MOBILE_TESTING.md) içindedir. Android sonucu olmadan T10 tamamlandı işaretlenmez.
