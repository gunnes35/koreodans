# Koreodans – Halk Oyunları Koreografi Aracı

Halk oyunları ekipleri için ücretsiz, açık kaynaklı sahne dizilimi aracı. Dansçıları sahnede yerleştirir, kareler (formasyonlar) oluşturur, müzikle ve ölçüye göre senkron oynatırsınız. Tarayıcıda çalışır, telefona ve Windows'a uygulama olarak kurulabilir (PWA).

## Özellikler
- Çember, yarım çember, sıra, iki sıra, dörtlü/beşli/altılı sıra dizilimleri
- Dansçılara isim verme, el ele çizgisi
- Müzik yükleme ve zaman çizelgesi ile senkron oynatma
- Ölçüler: 4/4, 6/4, 6/8, 7/4, 7/8, 7/16, 9/2, 9/4, 9/8, 9/16, 10/8, düzenlenebilir gruplama ve sayım göstergesi
- Geçiş süresi ayarı, proje kaydetme/açma (.json), çevrimdışı çalışma

## Bilgisayarda deneme
Bir yerel sunucu gerekir (servis çalışanı için), örneğin:

    python3 -m http.server 8080

ardından http://localhost:8080 adresini açın.

## Yayınlama (ücretsiz, GitHub Pages)
1. Bu klasörü bir GitHub deposuna yükleyin (ana dal: `main`).
2. Depoda Settings > Pages > Source: **GitHub Actions** seçin.
3. `.github/workflows/pages.yml` her yüklemede siteyi otomatik yayınlar.

## Uygulama olarak kurma
- **Android (Chrome):** siteyi açın, menüden "Uygulamayı yükle" / "Ana ekrana ekle".
- **Windows (Edge veya Chrome):** adres çubuğundaki yükle simgesi veya sayfadaki "Uygulamayı yükle" düğmesi.
- APK / Windows paketi için https://www.pwabuilder.com adresine yayın adresinizi girin.

## Lisans
Önerilen: AGPL-3.0. GitHub'da depoya "Add file > Create new file" ile `LICENSE` yazıp şablon olarak AGPL-3.0'ı seçin. Dışarıdan katkı kabul etmeden önce bir katkı sözleşmesi (CLA) ve gerekirse hukuki danışmanlık düşünün.
