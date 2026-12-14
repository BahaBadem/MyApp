# Gezgin · Supabase Kurulumu

Kuralların temel kaynağı [ddd.md](../ddd.md) dosyasıdır. Proje `rtxjpmlyjhgvglikodtw` ve yerel bağlantı ayarları hazırdır. Katalogda 8 bölge, 9 kategori, 64 mekân ve 175 aktivite ilişkisi vardır. **6 Aralık test öncesi kontrolde 2 profil ve 1 admin doğrulandı; sonrasında iki normal UI test hesabı eklendi.** Misafir, normal kullanıcı ve admin erişim kuralları gerçek Supabase SQL/RLS testlerinden geçti. Şemayı mevcut projeye yeniden uygulama; aşağıdaki kurulum adımları yeni ortamlar içindir.

**6 Aralık güncellemesi:** `supabase/migrations/202612060001_removed_posts.sql` canlıya uygulandı. Ardından SQL Editor'de rol/sahiplik/favori/yayın testleri `GEZGIN_RLS_ACCEPTANCE_PASSED` sonucuyla geçti; geçici test kullanıcıları ve yazılarının geri alındığı ayrıca doğrulandı. Demo için **Confirm email kapalı**, Email ve kayıt açıktır. Yerel SQL testi `npm run test:db:local`, gerçek Auth hesaplarıyla API testi `npm run test:live` komutlarıdır. Komut satırının ağ erişimi kısıtlı olsa da çalışan web uygulaması üzerinden iki gerçek hesapla Auth ve favori kalıcılığı testleri geçti; T11–T14 tamamlandı. 7 Aralık'ta admin arayüzü ve iPhone'da ortak yayın görünürlüğü de geçti; T10’un son iPhone kontrolleri 13 Aralık’ta geçti; [kapanış kaydı](RELEASE_ACCEPTANCE.md). Ayrıntılar [T14_ACCEPTANCE.md](T14_ACCEPTANCE.md) içindedir.

## 1. Projeyi Oluştur

[Supabase Dashboard](https://supabase.com/dashboard) üzerinden hesabına giriş yap ve yeni proje oluştur. Proje adı `Gezgin` olabilir. Organizasyonu kendi hesabından seç; bölgeyi kullanıcıların çoğuna uygun Avrupa bölgesinden seçebilirsin. Ücretli plan veya ödeme gerektiren seçenekleri seçmek zorunda değilsin. Veritabanı parolasını kendi parola yöneticinde sakla; uygulamaya yazma.

## 2. Şemayı Ve Başlangıç Verisini Uygula

Proje klasöründe:

```sh
npm run db:prepare
```

Bu komut mevcut katalogdan `supabase/seed.sql` ve SQL Editor için tek dosya olarak `build/supabase-setup.sql` üretir.

Yeni projenin **SQL Editor** bölümünde `build/supabase-setup.sql` içeriğini çalıştır. Şema yalnızca ilk kurulumda uygulanır. Var olan şemaya ikinci kez migration çalıştırma; ilerideki değişiklikler yeni migration ile yapılır. `supabase/seed.sql` ise mevcut kayıtlara dokunmadan tekrar çalıştırılabilir.

Kontrol sorgusu:

```sql
select 'districts' as kind, count(*) from public.districts
union all select 'categories', count(*) from public.categories
union all select 'places', count(*) from public.places
union all select 'place_categories', count(*) from public.place_categories;
```

Beklenen sayılar: **8, 9, 64, 175**. Tam kurulum dosyasının en son sonucu `GEZGIN_KURULUM_TAMAMLANDI` olmalıdır. SQL Editor’de yalnızca seçili bir bölümü çalıştırma; dosyayı metin editöründe açıp tamamını aktar. `create table public.home_content (` satırında açılış parantezinden sonra noktalı virgül bulunmaz; tablo tanımı sütunların ardından `);` ile biter. Uygulamadaki bağlantıyı ayrıca `npm run db:check` ile doğrulayabilirsin.

## 3. Auth Ve Uygulama Bağlantısı

- Authentication → Email sağlayıcısını ve kayıt olmayı etkin tut.
- Kullanıcı kararıyla **demo aşamasında e-posta doğrulaması istenmiyor**. **6 Aralık'ta Authentication → Sign In / Providers altında Confirm email kapalı olarak doğrulandı.** Yeni ortamlarda aynı tercih yapılır; Email sağlayıcısı ve kayıt açık tutulur. Uygulama kayıt formunda parola alt sınırı 8 karakterdir.
- Authentication → URL Configuration altında geliştirme için **Site URL** değerini `http://localhost:8081/` yap ve **Redirect URLs** listesine aynı adresi ekle. Supabase varsayılanı `localhost:3000` iken Expo 8081 portunda çalıştığından eski ayar onay sonrası erişim hatası verir.
- `.env` içindeki `EXPO_PUBLIC_AUTH_REDIRECT_URL=http://localhost:8081/` değeri kayıt ve yeniden gönderme isteklerinde açık `redirect_to` olarak iletilir. Bu adres Dashboard izin listesinde de bulunmalıdır; uygulama ayarı tek başına Supabase ayarını değiştirmez.
- Önceden gönderilmiş e-postaların bağlantıları değişmez. Eski linkten sonra giriş yapmayı dene; onay hâlâ bekliyorsa giriş ekranındaki **Onay E-postasını Yeniden Gönder** düğmesini kullan. Düğme kayıt sonrası veya `email_not_confirmed` yanıtında görünür ve 60 saniye bekleme uygular.
- Bu sürüm doğrulama bağlantısından otomatik giriş yapmaz; doğruladıktan sonra uygulamaya dönüp e-posta/parolayla giriş yapılır. Telefonda `localhost` telefonun kendisini ifade eder: mobil e-posta açılışı için Mac'in erişilebilir LAN adresini veya yayımlanmış HTTPS dönüş adresini hem `.env` hem Supabase izin listesinde kullan.
- Project URL ve **publishable key** değerlerini projenin Connect/API Keys ekranından al.
- Depodaki `.env.example` dosyasını `.env` olarak kopyalayıp bu iki değeri doldur.

```dotenv
EXPO_PUBLIC_SUPABASE_URL=https://PROJECT_REF.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
EXPO_PUBLIC_AUTH_REDIRECT_URL=http://localhost:8081/
```

`EXPO_PUBLIC_` alanları uygulama paketinde görülebilir. Buraya secret key, legacy `service_role` anahtarı, kişisel erişim tokenı veya veritabanı parolası yazılmaz. `.env` Git tarafından dışlanır. Uygulama yalnızca yeni `sb_publishable_` anahtarını kabul eder.

Metro'yu durdurup yeniden başlat:

```sh
npm run mobile -- --clear
```

Uygulama Supabase Auth ve PostgREST uçlarına yerleşik `fetch` ile bağlanır. Ek bir auth SDK'sı gerekmez; parola saklama veya parola doğrulama uygulamada yapılmaz. Oturum ve yenileme davranışının testleri `tests/supabase.test.ts` içindedir.

## Demo İçin Onaysız Kayıt

Demo kararı: kayıt → gerçek Supabase oturumu → uygulama. Supabase Email sağlayıcısında **Confirm email** kapatıldığında `mailer_autoconfirm=true` olur. Kayıt yanıtındaki gerçek session mevcut kod tarafından saklanır; onay e-postası ekranına geçilmez. Bunun için uygulamada sahte oturum veya ayrı bir doğrulama atlatma bayrağı kullanılmaz.

Bu sunucu ayarı publishable key ile değiştirilemez; proje sahibi Dashboard'dan kaydeder. `npm run db:check` çıktısı **e-posta onayı kapalı** dediğinde değişiklik doğrulanmış olur. İstemcinin onaysız kayıt yanıtını doğrudan girişe dönüştürdüğü otomatik testle kontrol edildi. Yeniden e-posta onayı açılırsa mevcut onay/yeniden gönderme akışı devreye girer.

## 4. İlk Admini Ata

Yeni ortamda önce uygulamadan kendi gerçek hesabını oluştur ve giriş yap. E-posta onayı sunucuda açıksa önce adresini doğrula; demo için kapalıysa kayıt doğrudan oturum açar. Dashboard → Authentication → Users bölümünden bu hesabın UUID'sini al. SQL Editor'de yalnızca bu UUID'yi kullan:

```sql
update public.user_roles
set role = 'admin'
where user_id = 'KENDI_HESABININ_UUID_DEGERI';
```

Etkilenen satır sayısı **1** olmalı. Uygulamada topluluğu yenile veya sekme değiştir. Admin için yeni hesap/parola uydurulmaz; ilk kaydolan kişiye otomatik admin verilmez. Rol kullanıcı metadatasına yazılmaz.

Bir adminin rolünü kaldırmak için proje sahibi aynı UUID üzerinde `role = 'user'` yapabilir. Uygulama içindeki adminler rol tablosunu değiştiremez. Kullanıcıların özel favorileri admin ekranlarına açılmaz.

## 5. Yetki Ve Hesap Testleri

Ayrı bir test projesine aynı şema ve seed'i uygula. Bağlantı adresini terminalde, Git'e girmeyen `GEZGIN_TEST_DATABASE_URL` değişkenine kendi ortamında tanımlayıp:

```sh
npm run test:db
```

Komut `psql` gerektirir; adresi veya parolayı ekrana yazdırmaz. Test geçici kullanıcılarla gerçek PostgreSQL rollerine geçer ve bütün test verilerini `ROLLBACK` ile geri alır. Alternatif olarak `supabase/tests/access_rules.sql` dosyası test projesinin SQL Editor'ünde çalıştırılabilir.

Yerel PostgreSQL başlatılması paylaşımlı bellek izni nedeniyle engellendiğinden `npm run test:db:local` PGlite (PostgreSQL/Wasm) kullanır ve Auth şemasını temsil eder. **6 Aralık'ta aynı SQL/RLS senaryoları gerçek Supabase üzerinde de geçti:** misafir/A/B/admin, favori izolasyonu, rol yükseltme engeli ve yayın yaşam döngüsü. Canlı SQL testindeki JWT iddiaları işlem içinde ayarlanır; gerçek parola girişi, token yenileme, UI ve cihaz kabulü olarak yorumlanmaz. T12–T13'ün gerçek Auth ve web kalıcılığı kontrolleri daha sonra uygulama arayüzünde geçti. T14'ün admin/farklı cihaz kabulü 7 Aralık'ta tamamlandı. T10’un son iPhone kabulü 13 Aralık’ta tamamlandı; [kapanış kaydı](RELEASE_ACCEPTANCE.md).

| Senaryo | Beklenen |
| --- | --- |
| Misafir | Ana sayfa, bölgeler ve yalnızca yayımlanmış bloglar okunur. |
| Kullanıcı A → favori ekleme → kullanıcı B | B, A'nın favorisini göremez veya değiştiremez. |
| A → blog yayın isteği | A ve admin görür; B/misafir göremez. |
| User → kendini admin yapma / doğrudan yayımlama | Veritabanı reddeder. |
| Admin → onay | Yazı B ve misafirde yenilemeden sonra görünür. |
| A → yayımdaki yazıyı düzenleme | Yazı yeniden onaya gider ve açık listeden kalkar. |
| Admin → yayından kaldırma | Yazı açık listelerden kalkar; yazar yeniden gönderemez. |
| Admin → ana sayfa/bölge düzenleme | Diğer cihazda yenilemeden sonra yeni içerik görünür. |
| Çıkış/hesap değişimi/yeniden açılış | Özel veri başka hesapta görünmez; geçerli oturum geri yüklenir. |

Resmî başvurular: [Supabase Auth](https://supabase.com/docs/guides/auth), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [API anahtarları](https://supabase.com/docs/guides/api/api-keys), [REST API](https://supabase.com/docs/guides/api).
