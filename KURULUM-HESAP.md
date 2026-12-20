# Koreodans – Hesap ve bulut kaydı kurulumu (bir kez yapılır)

Bunu yapmazsanız uygulama eskisi gibi çalışır, sadece "Giriş yap" bölümü görünmez. Hepsi ücretsizdir.

## 1. Supabase projesi
1. https://supabase.com adresinde GitHub ile giriş yapın > **New project**. İsim: `koreodans`. Bir veritabanı şifresi belirleyin (not edin). Bölge: Frankfurt.
2. Sol menü **SQL Editor** > New query > `supabase-schema.sql` dosyasının içeriğini yapıştırın > **Run**. "Success" görmelisiniz.
3. **Project Settings > API** sayfasında iki şeyi kopyalayın: **Project URL** ve **anon / publishable key**. (service_role anahtarını ASLA kullanmayın.)

## 2. Google ile giriş
1. https://console.cloud.google.com > yeni proje (ör. Koreodans).
2. **APIs & Services > OAuth consent screen**: Uygulama adı Koreodans, destek e-postanız. Kullanıcı türü External. Yayımlama durumunu **In production** yapın (Testing'de sadece eklediğiniz kişiler girebilir).
3. **Credentials > Create credentials > OAuth client ID > Web application**.
   - **Authorized redirect URIs**: `https://PROJE_KODU.supabase.co/auth/v1/callback` (PROJE_KODU, Project URL içindeki koddur).
4. Oluşan **Client ID** ve **Client secret** değerlerini kopyalayın.
5. Supabase > **Authentication > Sign In / Providers > Google** > Enable, iki değeri yapıştırın > Save.
6. Supabase > **Authentication > URL Configuration**:
   - Site URL: `https://gunnes35.github.io/koreodans/`
   - Redirect URLs: aynı adresi ekleyin.

## 3. config.js
`config.js` dosyasını açıp iki değeri doldurun:
```js
window.KD_CONFIG={url:'https://PROJE_KODU.supabase.co',key:'anon-anahtariniz'};
```

## 4. Yükleme
GitHub'daki `koreodans` deposuna şu dosyaları yükleyin (aynı adlıların üzerine yazın): `index.html`, `sw.js`, `config.js`, `supabase.js`, `gizlilik.html`. Bir dakika sonra siteyi yenileyin; yan menüde "Google ile giriş yap" görünür.

## 5. Gizlilik
`gizlilik.html` içindeki e-posta yerini kendi adresinizle doldurun. Hesap eklediğiniz için Play Store'da "Veri güvenliği" formunda e-posta ve kullanıcı içeriğinin toplandığını belirtin.

## Not
- Android uygulamasında Google girişi Chrome üzerinden açılır; telefonda deneyip bana sonucu söyleyin. Sorun çıkarsa çözeriz.
- Ücretsiz Supabase planı 500 MB veritabanı verir, çok sayıda ekip için yeterlidir. 7 gün hiç kullanılmayan ücretsiz projeler duraklatılır; panelden tek tıkla açılır.
