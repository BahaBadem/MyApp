# Gezgin · Veri Ve Hesap Kuralları

Bu dosya ortak verinin ve erişim yetkilerinin temel sözleşmesidir. Supabase PostgreSQL, Supabase Auth ve veritabanında satır düzeyinde erişim kuralları (RLS) kullanılır.

## Mevcut Kurulum Durumu

**Canlı Supabase bağlantısı ve şema/seed kurulumu tamamlandı.** `rtxjpmlyjhgvglikodtw` projesinde API üzerinden 8 bölge, 9 kategori, 64 mekân, 175 aktivite ilişkisi, 3 yayımlanmış örnek blog ve 1 ana sayfa kaydı doğrulandı. Uygulamanın ana sayfası, bölgeleri ve blogları gerçek servisten yüklediği tarayıcıda görüldü. Kayıt formu ve boş form doğrulaması kontrol edildi.

Misafir API isteklerinde profil, rol, favori ve moderasyon tablolarına erişim HTTP 401/42501 ile engellendi. Misafirin ana sayfa içeriğini değiştirme isteği reddedildi; yayımlanmamış blog sorgusu boş döndü. `npm run db:check` bu genel bağlantı ve misafir erişim sınırlarını yeniden denetler.

**6 Aralık kabulü:** TypeScript ve 28 uygulama testi geçti; üç platformun JavaScript paketleri üretildi. Şema/sahiplik/yayın kuralları yerel PGlite ve **gerçek Supabase SQL/RLS** testlerinden geçti. Ek migration canlıya uygulandı; SQL fixture'ları rollback ile temizlendi. Ardından gerçek uygulama arayüzünden iki ayrı normal test hesabı oluşturulup kayıt/giriş/çıkış, yanlış parola, oturum geri yükleme, bekleyen eylem ve kişisel favori izolasyonu doğrulandı. **T11–T14 tamamlandı.** Test öncesinde 2 profil/1 admin vardı; mevcut admin rolü değişmedi. UI testinin iki ek hesabı ve private test yazısı admin kabulü için tutuldu. Email/kayıt açık, Confirm email kapalıdır. **7 Aralık'ta admin arayüzünden ret/onay/kaldırma; bağımsız yazar/B istemcisinde durum geçişleri ve iPhone'da onaylı yazının görünmesi doğrulandı. Test yazısı sonunda yayından kaldırıldı. T10'un kalan native kontrolleri ve cihaz model/sürüm kaydı bekler.** Ayrıntılı kanıtlar [T14_ACCEPTANCE.md](docs/T14_ACCEPTANCE.md) içindedir.

Kurulum: [SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md). Şema: [migration](supabase/migrations/202612030001_shared_data.sql). Başlangıç verisi: [seed.sql](supabase/seed.sql). Veritabanı kabul senaryoları: [access_rules.sql](supabase/tests/access_rules.sql).

## Roller Ve Yetkiler

| İşlem | Misafir | User | Admin |
| --- | --- | --- | --- |
| Ana sayfa, bölgeler, kategoriler ve mekânları okuma | Evet | Evet | Evet |
| Yayımlanmış blogları okuma | Evet | Evet | Evet |
| Favori ekleme, kaldırma ve listeleme | Giriş gerekir | Yalnızca kendi hesabı | Yalnızca kendi hesabı |
| Toplulukta yazı hazırlayıp yayın isteği gönderme | Giriş gerekir | Evet | Evet; kendi yazısı da onaya gönderilir |
| Bekleyen/reddedilen/kaldırılmış yazıları okuma | Hayır | Yalnızca kendi yazıları | Tüm yazılar |
| Kendi yazısını düzenleme | Hayır | Evet; yayından kaldırılmış yazı hariç | Evet; içerik değişirse yeniden onay gerekir |
| Kendi yazısını kalıcı silme | Hayır | Evet | Evet |
| Başka yazarın metnini değiştirme veya yazarlığını üstlenme | Hayır | Hayır | Hayır |
| Yayın isteğini onaylama veya reddetme | Hayır | Hayır | Evet |
| Yayımlanmış blogu yayından kaldırma | Hayır | Hayır | Evet |
| Blogu yönetim amacıyla kalıcı silme | Hayır | Hayır | Veritabanı yönetiminden; uygulamada yayından kaldırma tercih edilir |
| Ana sayfa ve bölge/mekân içeriklerini değiştirme | Hayır | Hayır | Evet |
| Şehir/kategori/yer/kaynak/aktivite ekleme ve silme | Hayır | Hayır | Yönetim panelinden, ilişki kısıtları içinde |
| Yayın işlem geçmişini inceleme | Hayır | Hayır | Yönetim panelinden |
| Başka hesabın favorilerini okuma/değiştirme | Hayır | Hayır | Hayır |
| Kendine veya başka hesaba admin rolü verme | Hayır | Hayır | Mobil uygulama üzerinden hayır; proje sahibi SQL ile atar |

“Diğer admin özellikleri” içerik yönetimi, yayın moderasyonu ve işlem geçmişiyle sınırlanır. Toplu kullanıcı silme, özel favorileri görme veya parolaları okuma gibi yetkiler bu role eklenmez. Supabase proje sahibinin teknik yönetim erişimi, uygulamadaki admin rolünden ayrıdır.

## Veri Modeli

| Tablo | Sorumluluğu ve temel ilişkileri |
| --- | --- |
| `auth.users` | Supabase'in yönettiği kimlik doğrulama hesabı. Parola uygulama tablolarında veya cihazda tutulmaz. |
| `profiles` | Auth hesabının UUID'si, görünen ad, oluşturulma zamanı. Kullanıcı yalnızca kendi görünen adını değiştirebilir. |
| `user_roles` | Profil UUID'si → `user` veya `admin`. Yeni kayıt daima `user` olur. |
| `cities` | Başlangıç şehri İstanbul; ileride bölge-şehir ilişkisini korur. |
| `districts` | Şehir, kalıcı kimlik, ad, TR/EN kısa açıklama ve açıklama, kapak, renk ve sıralama. |
| `categories` | Kalıcı kimlik, TR/EN etiket, ikon, renk ve sıralama. |
| `places` | Bölge, ad, TR/EN açıklama/ziyaret notu, yaklaşık koordinat, araştırma tarihi, kapak. |
| `place_categories` | Mekân-kategori ilişkisi ve kategoriye özgü TR/EN aktivite önerisi. Bir mekân birden çok kategoriye bağlanabilir. |
| `content_sources` / `place_sources` | Resmî kaynak kaydı ve kaynak-mekân ilişkisi. |
| `district_category_notes` | Doğrulanmış nokta bulunmayan bölge/kategori için TR/EN açıklama. |
| `home_content` | Tek ana sayfa kaydı: TR/EN başlıklar, açıklamalar, öne çıkan bölge ve aktivite. |
| `posts` | Yazarlık, TR/EN gösterim alanları, özgün dil, bölge/kategori etiketleri, yayın durumu ve inceleyen admin. |
| `favorites` | Hesap UUID'si ve tam olarak bir hedef: mekân, kategori/aktivite veya blog. |
| `moderation_log` | Yazı kimliği, işlemi yapan hesap, önceki/yeni durum ve zaman. Uygulama hesapları bu kaydı değiştiremez. |

Başlangıç verisi 8 bölge, 9 kategori, 64 mekân, 175 mekân/kategori önerisi ve 3 örnek blog içerir. Örnek blogların `author_id` alanı boştur; gerçek kullanıcı hesabı olarak tanıtılmaz. Kalıcı kimlikler mevcut katalogla aynıdır. Seed yeniden çalıştırıldığında var olan kayıtların üzerine yazılmaz.

## Blog Yayın Akışı

```mermaid
stateDiagram-v2
    [*] --> pending: Yayın isteği
    pending --> published: Admin onayı
    pending --> rejected: Admin reddi
    rejected --> pending: Yazar düzenler
    published --> pending: Yazar düzenler
    published --> removed: Admin yayından kaldırır
```

- `pending`: yalnızca yazar ve admin görebilir. Yeni kullanıcı yazısı doğrudan `published` olamaz.
- `published`: misafirler ve tüm kullanıcılar okuyabilir; ana sayfa ve topluluk listesinde yer alabilir.
- `rejected`: herkese açık değildir. Yazar düzenleyip tekrar onaya gönderebilir.
- `removed`: herkese açık değildir. Yazar düzenleyerek yeniden yayımlanma sürecini başlatamaz; kendi yazısını silebilir.
- Yayımdaki yazı düzenlenirse önceki yayın onayı kaldırılır ve yeni içerik `pending` olur. Bu sürüm eski yayımlanmış metni ayrı bir revizyon olarak tutmaz.
- Admin onayı `reviewed_by` ve `published_at` alanlarını veritabanında belirler. Kullanıcı bunları belirleyemez.
- Durum değişiklikleri ve silme işlemleri `moderation_log` tablosuna veritabanı tetikleyicisiyle kaydedilir. Başlangıç seed eklemeleri moderasyon işlemi sayılmaz.
- Moderasyon işlemi beklenen eski durumla birlikte gönderilir. Başka admin önce işlem yaptıysa eski ekranın işlemi başarıyla tamamlanmış gibi gösterilmez.

## Zorunlu Veri Kuralları

1. Kullanıcı kimliği ekrandaki ad veya e-posta ile değil, Auth hesabının UUID'si ile eşleştirilir. Aynı görünen ad sahipliği değiştirmez.
2. Kayıt formu veya `user_metadata` içindeki `role` alanı yetki vermez. Roller yalnızca korunan `user_roles` tablosundan okunur.
3. Şehir, bölge, kategori, mekân, kaynak ve ana sayfa verileri herkese okunabilir; yazma işlemleri RLS ile adminle sınırlıdır.
4. Favori ekleme/listeleme/silme daima oturum sahibinin UUID'si ile sınırlıdır. Admin için özel erişim istisnası yoktur. Aynı hedef bir hesaba iki kez eklenemez. Favori sahibi `UPDATE` ile değiştirilemez.
5. Blog favorisi yalnızca yayımlanmış bir yazıya eklenebilir. Yazı yayından kalkarsa favori kaydı özel kalır; yazı açık listelerde ve favori kartlarında gösterilmez.
6. Bir blog en az bir geçerli bölge veya kategori etiketi içerir. Etiket kimlikleri veritabanında da doğrulanır. Başlık 5–100, metin 30–6000 karakterdir. TR/EN alanlar boş olamaz.
7. Kullanıcı yazısı özgün dilinde gösterilir. Arayüz değişince metin otomatik çevrilmez; aynı metin iki gösterim alanına yazılır. Başlangıç editoryal metinler iki dillidir.
8. Blog kimliği, yazarı ve oluşturulma zamanı güncelleme ile değiştirilemez. Yazar adı, gönderimde kullanıcının profilinden alınır.
9. Koordinatlar geçerli enlem/boylam aralıklarında olmalıdır. Mevcut konumların niteliği `approximate` olarak kalır. Yeni görsel adresleri `https://` ile başlamalıdır.
10. İlişkiler yabancı anahtarlarla korunur. Mekân silinince ilişkili kategori/kaynak bağları ve favorileri temizlenir. Kullanılan bölge/kategori silme işlemleri diğer ilişkiler nedeniyle engellenebilir; önce bağlı içerikler düzenlenir.
11. Yönetim anahtarı (`service_role`/secret key), veritabanı parolası ve Supabase kişisel erişim tokenı uygulamaya veya Git'e konmaz. Uygulama yalnızca Project URL ve publishable key kullanır.
12. `app_private` API'ye açık şemalar listesine eklenmez. Yetki yardımcıları sabit `search_path` kullanır. Yönetim rolü tablosuna uygulama rolleriyle yazma izni verilmez.

## Oturum Ve Cihaz Verileri

- Kayıt/giriş Supabase Auth'a HTTPS üzerinden yapılır. Kullanıcı isteğiyle demo aşamasında e-posta onayı istenmez: 6 Aralık'ta Dashboard'da Confirm email kapalı olarak doğrulandı. Sunucu gerçek oturum döndürdüğünde uygulama doğrudan giriş yapar; oturum dönmeyen kayıt yanıtı giriş yapılmış gibi kabul edilmez. Otomatik deep link ve parola sıfırlama bu adımda eklenmez.
- Kayıt ve onay e-postasını yeniden gönderme, `EXPO_PUBLIC_AUTH_REDIRECT_URL` adresini kullanır; aynı adres Supabase URL Configuration izin listesinde olmalıdır. Geliştirme değeri `http://localhost:8081/` olarak ayarlandı; bulut Site URL/izin listesi proje sahibi tarafından ayrıca kaydedilir. Mobil cihazdan e-posta bağlantısı açılırken localhost yerine erişilebilir bir adres gerekir.
- Onay hâlâ bekliyorsa giriş ekranından yeni e-posta istenebilir. Yeniden gönderme otomatik yapılmaz; kullanıcı düğmeye basar. İstekler arasında 60 saniye beklenir; gönderim hatası oturum oluşturmaz.
- Oturum cihazda ayrı bir alanda saklanır; native uygulamada uygulama dosya alanı, web'de localStorage kullanılır. Bu depolama ayrıca şifrelenmiş bir kasa olarak sunulmaz. Parola kaydedilmez.
- Süresi dolan token yenilenir; aynı anda birden fazla yenileme isteği gönderilmez. Uygulama ön plana geldiğinde veriler tazelenir.
- Çıkışta cihazdaki oturum, profil, rol ve favori görünümü temizlenir. Ağ yoksa sunucudaki çıkış isteği tamamlanamayabilir; cihazdan erişim yine kaldırılır.
- Hesap değişiminden önce başlayan veri istekleri yeni hesabın ekranına yazılamaz. Kullanıcılar arasında yerel favori aktarımı yapılmaz.
- Eski demo adı/yazıları/favorileri gerçek hesaba kendiliğinden taşınmaz. Dil ve tema tercihi korunur. Eski demo verileri sunucu verisi sayılmaz.
- Supabase ayarı yokken yalnızca açıkça etiketlenmiş, cihazdaki örnek katalog gösterilir. Gerçek giriş, favori kaydı veya yayın yapıldığı iddia edilmez. Bağlı serviste hata olursa eski yerel içerik sessizce güncel sunucu verisi yerine konmaz.
- Toplulukta yenileme düğmesi bulunur. Sekme değişiminde ve uygulama ön plana geldiğinde veri yenilenir; gerçek zamanlı push aboneliği bu sürüme dahil değildir.

## Uygulamadaki Yönetim Alanları

- Topluluk → **Yayın İstekleri**: bekleyen yazıyı aç → onayla/yayımla veya reddet.
- Yayımdaki blog detayı → **Yayından Kaldır**.
- Ana sayfa → **İçeriği Düzenle**: iki dilli başlık/açıklamalar, öne çıkan bölge ve aktivite.
- Bölge detayı → **İçeriği Düzenle**: ad, iki dilli açıklamalar ve kapak.
- Mekân detayı → **İçeriği Düzenle**: ad, iki dilli açıklama/ziyaret notu, kapak ve koordinatlar.
- Yeni içerik ekleme/silme, kategori/aktivite ilişkileri, kaynaklar ve moderasyon geçmişi Supabase Dashboard üzerinden yönetilir. Ayrı kapsamlı bir admin uygulaması kurulmaz.

## Kabul Koşulları

Şema ve seed gerçek test projesine uygulandıktan sonra `npm run test:db` çalıştırılır. Misafir, kullanıcı A, kullanıcı B ve admin ile okuma/yazma izolasyonu; rol yükseltme girişimi; onaysız yayın; yayımdaki yazıyı düzenleyerek onayı aşma; yayından kaldırma; favori tekrarı ve moderasyon geçmişi doğrulanır.

Ek olarak iki gerçek hesapla kayıt/giriş/çıkış, sunucu ayarına göre e-posta doğrulama, yeniden açılışta oturum, iki cihazda ortak içerik, kişisel favoriler ve admin ekranları denenir. T11'in SQL/RLS ve T12–T13'ün gerçek hesap/web kabulü tamamlandı. T14'ün admin/farklı cihaz kabulü de tamamlandı; T10'un kalan native kontrolleri ayrıca izlenir.
