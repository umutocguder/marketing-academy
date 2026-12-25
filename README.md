# 📈 Marketing & Growth Engineering Academy

<p align="center">
  <img src="assets/images/logo.svg" alt="Marketing Academy Logo" width="96" height="96" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Build-Passing-10b981?style=flat-square" alt="Build Passing" />
  <img src="https://img.shields.io/badge/Tests-8%2F8%20Passed%20(100%25)-14b8a6?style=flat-square" alt="Tests 100%" />
  <img src="https://img.shields.io/badge/Vercel-Live-f97316?style=flat-square" alt="Vercel Live" />
  <img src="https://img.shields.io/badge/Firebase-hopem--software--cloud-6366f1?style=flat-square" alt="Firebase Connected" />
  <img src="https://img.shields.io/badge/Created%20by-11Hopem-f59e0b?style=flat-square" alt="Created by 11Hopem" />
</p>

**Marketing & Growth Engineering Academy**, yazılım mühendisleri ve ürün geliştiriciler için pazarlamayı "soyut reklam söylemleri" yerine **ölçülebilir bir mühendislik ve matematik sistemi** olarak öğreten interaktif akademi, simülatör ve ödev laboratuvarıdır.

---

## 🌐 1. Canlı Bağlantılar ve Proje Künyesi (Live Links & Registry)

| Alan | Değer |
| :--- | :--- |
| **Canlı Web Uygulaması (Vercel)** | [https://marketing.11hopem.com](https://marketing.11hopem.com) |
| **Özel GitHub Deposu** | [https://github.com/umutocguder/marketing-academy](https://github.com/umutocguder/marketing-academy) |
| **Firebase Telemetri Projesi** | `hopem-software-cloud` (`appId: marketing-academy`) |
| **Yerel Çalışma Dizini** | `/Users/umut/mycodespaces/marketing-academy` |

---

## 🚀 2. Temel Fonksiyonlar ve İnteraktif Modüller

1. **📚 8 Adımlı Pazarlama & Growth Mühendisliği Müfredatı:**
   - **Adım 1:** AARRR Korsan Hunisi (Acquisition, Activation, Retention, Revenue, Referral)
   - **Adım 2:** Birim Ekonomisi (Unit Economics: CAC, LTV, LTV:CAC Oranı, Payback Period, ROAS)
   - **Adım 3:** Konumlandırma (Positioning), ICP ve PAS Copywriting Formülü
   - **Adım 4:** Organik Büyüme: Teknik SEO, Programatik SEO ve GEO (AI Arama Motorları)
   - **Adım 5:** Ücretli Reklam Matematiği (Meta Ads, Google Search, Apple Search Ads)
   - **Adım 6:** Mobil Uygulama Pazarlaması: ASO, Onboarding (Aha! Anı) ve Paywall Psikolojisi
   - **Adım 7:** B2B Soğuk Erişim (Cold Outreach) ve Fiyatlandırma Psikolojisi (Decoy Pricing)
   - **Adım 8:** Ürün Lansmanı (Product Hunt / Reddit / HN) ve Viral Döngüler (K-Factor)
2. **🧮 AARRR Huni & Birim Ekonomisi (LTV / CAC) Simülatörü:**
   - Aylık reklam bütçesi, CPC, Landing Page CVR, Aktivasyon, Paid CVR, ARPU ve Churn sürgüleriyle canlı müşteri kazanım maliyeti (`CAC`), yaşam boyu değer (`LTV`), `LTV:CAC` oranı ve dar boğaz teşhisi.
3. **🚀 Viral Döngü (K-Factor) Hesaplayıcı:**
   - Kullanıcı başına davet sayısı ve davet dönüşüm oranına göre çok döngülü organik kullanıcı büyümesi simülasyonu.
4. **✍️ Copywriting & Landing Page Hero Puanlayıcı:**
   - Ana başlık (H1), alt başlık, sosyal kanıt ve CTA buton metnini Netlik (30p), Somutluk (25p), Sosyal Kanıt (20p) ve CTA Gücü (25p) üzerinden 100 puanlık ölçekte değerlendirir.
5. **📝 Kendime Ödevler (4 Uygulamalı Vaka Çalışması):**
   - Kendi projelerin (`CV Tailor`, `Eleman Takip` vb.) üzerinden gerçek dünya pazarlama hesapları ve metin yazma görevleri, kontrol listesi ve `localStorage` destekli karalama defteri.
6. **🏆 6 Soruluk Pazarlama Uzmanlık Sınavı:**
   - Anında puanlama ve her soru için detaylı mühendislik açıklaması.

---

## 🏗️ 3. Mimari ve Dizin Ağacı

```text
marketing-academy/
├── assets/
│   └── images/
│       └── logo.svg                 # Özgün 11Hopem büyüme hunisi vektörel logosu
├── data/
│   └── backups/
│       └── latest-snapshot.json     # Rule 17 SHA-256 doğrulamalı veri özeti
├── public/
│   ├── index.html                   # İnteraktif 5 sekmeli eğitim ve simülatör arayüzü
│   ├── logo.svg                     # Uygulama logosu
│   ├── favicon.svg                  # Vektörel sekme ikonu
│   └── src/                         # Build sırasında otomatik senkronize edilen modüller
├── scripts/
│   ├── backupService.js             # SHA-256 kriptografik yedekleme servisi
│   ├── build.js                     # Statik dağıtım hazırlayıcı
│   └── lintCheck.js                 # Rule 3 & Rule 9 statik kod denetleyicisi
├── src/
│   ├── app.js                       # İnteraktif arayüz kontrolcüsü
│   ├── lib/
│   │   └── marketingEngine.js       # Huni matematiği, copywriting puanlayıcı ve müfredat motoru
│   └── telemetry/
│       └── firebaseLogger.js        # Rule 7 & 18 yerel + bulut telemetri modülü
├── tests/
│   └── marketingEngine.test.js      # 8 kapsamlı birim testi (%100 başarı)
├── AGENTS.md                        # Proje mimari ve geliştirme kuralları
├── CLAUDE.md                        # @AGENTS.md senkronizasyon köprüsü
├── WORKLOG.md                       # AI Handoff Ready geliştirme günlüğü
├── package.json                     # Proje yapılandırması ve komutlar
└── vercel.json                      # Güvenlik başlıkları ve Vercel dağıtım ayarları
```

---

## 🛡️ 4. Güvenlik, Telemetri ve Yedekleme

- **Girdi Sanitizasyonu (XSS Koruması):** Tüm kullanıcı girdileri ve karalama defteri notları HTML escape katmanından geçirilir.
- **Yerel Veri Güvencesi (%100 Local Data Custody):** Ödev notları ve tamamlanan modüller kullanıcının kendi tarayıcısında (`localStorage`) saklanır.
- **Firebase Telemetrisi (`Rule 18`):** Sekme geçişleri ve sınav tamamlama olayları `hopem-software-cloud` Firestore REST API'sine non-blocking olarak iletilir.
- **Otonom Yedekleme (`Rule 17`):** `npm run backup` komutu müfredat ve simülatör motorunun SHA-256 özetini `data/backups/latest-snapshot.json` dosyasına kaydeder.

---

## ⚙️ 5. Kurulum, Test ve Kalite Komutları

```bash
# 1. Derleme ve SHA-256 yedek doğrulaması
npm run build

# 2. Statik kod ve dil/başlık denetimi
npm run lint

# 3. Otomatik birim testlerini çalıştırma
npm test

# 4. Yerel sunucuda başlatma
npm start
```

---

## ✒️ 6. Künye ve Telif (Attribution)

Created by [11Hopem](https://11hopem.com). Copyright © 2026 [11Hopem](https://11hopem.com). All rights reserved.

<a href="https://11hopem.com"><picture><source media="(prefers-color-scheme: dark)" srcset="public/assets/11hopem-on-dark.svg"><img src="public/assets/11hopem-on-light.svg" alt="Created by 11Hopem" width="194"></picture></a>
