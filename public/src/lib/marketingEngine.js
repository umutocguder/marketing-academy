/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

/**
 * Calculates full AARRR funnel metrics and unit economics (CAC, LTV, ROAS, Payback Period).
 * Identifies the primary funnel bottleneck to guide growth optimization.
 */
export function calculateUnitEconomics(params = {}) {
  const adSpend = Math.max(0, Number(params.monthlyAdSpend ?? params.adSpend ?? 3000));
  const cpc = Math.max(0.05, Number(params.cpc ?? 1.2));
  const landingPageCv = Math.min(
    100,
    Math.max(0.1, Number(params.landingPageCvr ?? params.landingPageConversionRate ?? 8))
  );
  const activationRate = Math.min(100, Math.max(0.1, Number(params.activationRate ?? 60)));
  const paidCv = Math.min(100, Math.max(0.1, Number(params.paidConversionRate ?? 12)));
  const arpu = Math.max(1, Number(params.monthlyArpu ?? params.arpu ?? 29));
  const grossMarginPercent = Math.min(100, Math.max(1, Number(params.grossMarginPercent ?? 100)));
  const monthlyChurnRate = Math.min(100, Math.max(0.5, Number(params.monthlyChurnRate ?? 5)));

  const visitors = Math.floor(adSpend / cpc);
  const signups = Math.floor(visitors * (landingPageCv / 100));
  const activatedUsers = Math.floor(signups * (activationRate / 100));
  const payingCustomers = Math.floor(activatedUsers * (paidCv / 100));

  const cac = payingCustomers > 0 ? Number((adSpend / payingCustomers).toFixed(2)) : adSpend;
  const avgLifespanMonths = Number((1 / (monthlyChurnRate / 100)).toFixed(1));
  const monthlyGrossProfitPerUser = arpu * (grossMarginPercent / 100);
  const ltv = Number((monthlyGrossProfitPerUser * avgLifespanMonths).toFixed(2));
  const ltvToCacRatio = cac > 0 && payingCustomers > 0 ? Number((ltv / cac).toFixed(2)) : 0;
  const paybackMonths =
    monthlyGrossProfitPerUser > 0 && payingCustomers > 0
      ? Number((cac / monthlyGrossProfitPerUser).toFixed(1))
      : 99.9;
  const firstMonthRevenue = Number((payingCustomers * arpu).toFixed(2));
  const lifetimeCohortRevenue = Number((payingCustomers * ltv).toFixed(2));
  const lifetimeRoas = adSpend > 0 ? Number((lifetimeCohortRevenue / adSpend).toFixed(2)) : 0;

  let healthStatus = 'critical';
  if (ltvToCacRatio >= 3) {
    healthStatus = 'excellent';
  } else if (ltvToCacRatio >= 1.5) {
    healthStatus = 'warning';
  }

  let bottleneck =
    'Huni metrikleri dengeli ve sağlıklı (LTV:CAC >= 3x). Reklam bütçesini kademeli olarak artırabilirsin.';

  if (monthlyChurnRate > 8) {
    bottleneck =
      'Retention Darboğazı: Aylık müşteri kaybı (Churn > %8) çok yüksek; delik kovaya su taşınıyor. Yeni müşteri aramadan önce mevcut kullanıcıların neden ayrıldığını çöz.';
  } else if (cpc > 3.5) {
    bottleneck =
      'Acquisition Darboğazı: Tıklama başı maliyet (CPC) çok yüksek. Reklam kreatiflerini (CTR) iyileştir veya daha niş anahtar kelimelere odaklan.';
  } else if (landingPageCv < 4) {
    bottleneck =
      'Landing Page Darboğazı: Ziyaretçiler sayfaya geliyor ama kayıt olmuyor (%4 altı). Başlık (H1) değer önerisini netleştir ve sosyal kanıt ekle.';
  } else if (activationRate < 35) {
    bottleneck =
      'Activation Darboğazı: Kullanıcılar kayıt oluyor ancak Aha! anına ulaşmadan çıkıyor. Onboarding adımlarını sadeleştir.';
  } else if (paidCv < 4) {
    bottleneck =
      'Revenue / Paywall Darboğazı: Aktif kullanıcılar ödeme adımına geçmiyor. Paywall fiyat çapalamasını ve deneme teklifini güçlendir.';
  } else if (ltvToCacRatio < 3) {
    bottleneck =
      'Birim Ekonomisi Uyarısı: LTV:CAC oranı 3x hedefinin altında. Fiyatı (ARPU) artırmayı veya dönüşüm oranlarını iyileştirmeyi dene.';
  }

  return {
    visitors,
    signups,
    activatedUsers,
    payingCustomers,
    cac,
    ltv,
    ltvToCacRatio,
    paybackMonths,
    avgLifespanMonths,
    firstMonthRevenue,
    lifetimeCohortRevenue,
    lifetimeRoas,
    healthStatus,
    bottleneck
  };
}

/**
 * Calculates Viral Coefficient (K-Factor) and multi-cycle organic user multiplication.
 */
export function calculateViralGrowth(params = {}) {
  const initialUsers = Math.max(10, Number(params.initialUsers ?? 1000));
  const invitesPerUser = Math.max(0, Number(params.invitesPerUser ?? 2.5));
  const inviteConversionRate = Math.min(100, Math.max(0, Number(params.inviteConversionRate ?? 25)));
  const cycles = Math.min(12, Math.max(1, Number(params.cycles ?? 5)));

  const kFactor = Number((invitesPerUser * (inviteConversionRate / 100)).toFixed(2));

  let totalUsers = initialUsers;
  let currentCohort = initialUsers;
  const history = [{ cycle: 0, newViralUsers: 0, totalUsers: initialUsers }];

  for (let c = 1; c <= cycles; c++) {
    const newViralUsers = Math.floor(currentCohort * kFactor);
    totalUsers += newViralUsers;
    currentCohort = newViralUsers;
    history.push({
      cycle: c,
      newViralUsers,
      totalUsers
    });
  }

  const organicAddedUsers = totalUsers - initialUsers;
  const isViral = kFactor >= 1.0;

  return {
    initialUsers,
    invitesPerUser,
    inviteConversionRate,
    kFactor,
    cycles,
    totalUsers,
    organicAddedUsers,
    isViral,
    history
  };
}

/**
 * Evaluates marketing copy (Headline, Subheadline, CTA, Social Proof) using conversion heuristics.
 */
export function evaluateCopywriting(copy = {}) {
  const headline = String(copy.headline || '').trim();
  const subheadline = String(copy.subheadline || '').trim();
  const socialProof = String(copy.socialProof ?? copy.proof ?? '').trim();
  const ctaText = String(copy.ctaText ?? copy.cta ?? '').trim();

  let clarity = 0;
  let specificity = 0;
  let urgency = 0;
  let ctaStrength = 0;
  const feedback = [];

  if (headline.length >= 20 && headline.length <= 95) {
    clarity += 18;
  } else if (headline.length > 0) {
    clarity += 8;
    feedback.push('Başlık (H1) 20 ile 95 karakter arasında olmalı; ne çok kısa ne çok karmaşık bırak.');
  } else {
    feedback.push('Ana başlık (H1) alanı boş bırakılamaz.');
  }

  if (subheadline.length >= 30) {
    clarity += 12;
  } else {
    feedback.push('Alt başlıkta (Subheadline) ürünün problemi nasıl çözdüğünü ve risk kırıcı vaadi açıkla.');
  }

  const hasNumbers = /\d+%?|\b(dakika|saniye|saat|gün|x|kat|tl|\$)\b/i.test(
    `${headline} ${subheadline}`
  );
  if (hasNumbers) {
    specificity += 25;
  } else {
    specificity += 8;
    feedback.push('Başlıkta somut rakam, süre veya yüzde (örn: "3 Dakikada", "%94", "2 Saat") kullanmak dönüşümü artırır.');
  }

  if (socialProof.length >= 12 && /\d+/.test(socialProof)) {
    urgency += 20;
  } else if (socialProof.length > 0) {
    urgency += 10;
    feedback.push('Sosyal kanıtta "birçok müşteri" yerine somut sayı ve hedef kitle belirt (örn: "4.200+ mühendis").');
  } else {
    feedback.push('Sosyal kanıt (Social Proof) alanı boş; kullanıcı sayısı veya puan ekle.');
  }

  const weakCtas = /^(gönder|tıkla|submit|click|kayıt ol|tamam)$/i;
  if (ctaText.length >= 10 && !weakCtas.test(ctaText)) {
    ctaStrength += 25;
  } else if (ctaText.length > 0) {
    ctaStrength += 8;
    feedback.push('CTA butonunda "Gönder / Kayıt Ol" yerine müşterinin alacağı değeri yaz (örn: "Ücretsiz Dene — 60 Saniyede CV Üret").');
  } else {
    feedback.push('Bir CTA buton metni gir.');
  }

  const totalScore = Math.min(100, clarity + specificity + urgency + ctaStrength);
  let grade = 'C (Zayıf — İyileştirilmeli)';
  if (totalScore >= 85) grade = 'A+ (Yüksek Dönüşümlü)';
  else if (totalScore >= 70) grade = 'B+ (İyi — Optimize Edilebilir)';

  if (feedback.length === 0) {
    feedback.push('Mükemmel! Başlığın somut metrik içeriyor, sosyal kanıtın sayısal ve CTA butonun doğrudan değer odaklı.');
  }

  return {
    totalScore,
    grade,
    breakdown: {
      clarity,
      specificity,
      urgency,
      ctaStrength
    },
    feedback
  };
}

/**
 * Returns the 8 structured Marketing & Growth Engineering curriculum modules.
 */
export function getCurriculumModules() {
  return [
    {
      id: 'mod-1',
      step: 1,
      title: 'AARRR Korsan Hunisi (Pirate Funnel) Mimarisi',
      category: 'Temel Mimari',
      mentalModel: 'Pazarlama "insanları kandırmak" değil; doğru problemi yaşayan doğru insana, doğru anda çözümü ulaştırma mühendisliğidir.',
      summary: 'Yazılımcı gözüyle kullanıcı yolculuğu 5 ölçülebilir adımdan oluşur: Acquisition (Ziyaretçi çekme), Activation (Aha! anı), Retention (Elde tutma), Revenue (Gelir) ve Referral (Tavsiye).',
      keyFormula: 'Growth = Acquisition × Activation × Retention × Revenue × Referral',
      realWorldExample: 'App Store\'dan 1.000 kişi uygulamanı indirip (Acquisition) sadece 40 kişi ilk ekranı geçiyorsa (Activation), sorunun reklamda değil Onboarding ekranındadır.',
      actionItem: 'Kendi projende kullanıcının "Aha! İşte aradığım şey bu" dediği ilk 60 saniyelik anı tek cümleyle tanımla.'
    },
    {
      id: 'mod-2',
      step: 2,
      title: 'Birim Ekonomisi: CAC, LTV, ROAS ve Churn',
      category: 'Finansal Metrikler',
      mentalModel: '1 dolar harcayıp 3 dolar kazanabildiğin bir makine kurduğunda, pazarlama bir gider değil para basan bir yatırıma dönüşür.',
      summary: 'Bir müşteriyi kazanmak için harcadığın para (CAC), o müşterinin abonelik ömrü boyunca bıraktığı değerin (LTV) en fazla üçte biri olmalıdır (LTV:CAC >= 3x).',
      keyFormula: 'LTV = ARPU / Monthly Churn Rate  |  CAC = Ad Spend / Paying Customers',
      realWorldExample: 'Aylık abonelik $25, aylık iptal (Churn) %5 ise müşteri ortalama 20 ay kalır (LTV = $500). Bu müşteriyi kazanmak için reklama $150\'a kadar güvenle harcayabilirsin.',
      actionItem: 'Simülatör sekmesine geçip Churn oranını %15\'ten %5\'e çektiğinde LTV\'nin nasıl 3 katına çıktığını test et.'
    },
    {
      id: 'mod-3',
      step: 3,
      title: 'Konumlandırma (ICP) & PAS Copywriting Formülü',
      category: 'Psikoloji & İkna',
      mentalModel: 'İnsanlar ürün özelliklerini (features) satın almaz; o özelliğin hayatlarında çözdüğü acıyı veya kazandırdığı hızı satın alır.',
      summary: 'Herkese satmaya çalışan kimseye satamaz. Önce en çok acı çeken dar hedef kitleyi (ICP) seç, ardından PAS (Problem - Agitate - Solution) formülüyle başlığını yaz.',
      keyFormula: 'Dönüşüm = (Arzulanan Sonuç × Kanıt) / (Zaman Gecikmesi × Harcanacak Çaba)',
      realWorldExample: '"Yapay zeka destekli semantik CV motoru" (Özellik - Sıkıcı) yerine "İş ilanına %95 uyumlu CV\'nizi 60 saniyede üretin" (Somut Sonuç - Satar).',
      actionItem: 'Copywriting Atölyesi sekmesinde kendi projen için 85+ puan alan bir Hero başlığı yaz.'
    },
    {
      id: 'mod-4',
      step: 4,
      title: 'Organik Büyüme: Teknik SEO, Programmatic SEO & GEO',
      category: 'Organik Trafik',
      mentalModel: 'Sosyal medya paylaşımı 24 saatte ölür; doğru kurgulanmış bir Programmatic SEO sayfası ise yıllarca 7/24 ücretsiz müşteri getirir.',
      summary: 'Yazılımcının en büyük pazarlama süper gücü kodla içerik ve ücretsiz mini araç (Side-Project Marketing) üretmektir. Yüzlerce uzun kuyruklu (long-tail) arama sorgusu için otomatik sayfalar oluştur.',
      keyFormula: 'Organik Trafik = Sayfa Sayısı × Arama Hacmi × Tıklama Oranı (CTR)',
      realWorldExample: 'Zapier, her iki uygulama kombinasyonu için ("Slack + Trello entegrasyonu") binlerce otomatik sayfa üreterek milyar dolarlık organik büyüme yakaladı.',
      actionItem: 'Projen için kayıt gerektirmeyen ücretsiz bir mini hesaplayıcı veya 50 sayfalık Programmatic SEO şablonu belirle.'
    },
    {
      id: 'mod-5',
      step: 5,
      title: 'Ücretli Reklamlar: Meta Ads, Google Search & ASA',
      category: 'Performans Pazarlaması',
      mentalModel: 'Google ve Apple Search Ads var olan talebi toplar (Pull); Instagram ve TikTok ise kanca (Hook) ile sıfırdan talep yaratır (Push).',
      summary: 'Niyetin yüksek olduğu aramalarda Google/ASA ile başla. Görsel/video odaklı kanallarda ise ilk 3 saniyede problemi yüzüne vuran 3-5 farklı reklam kreatifini A/B testine sok.',
      keyFormula: 'CPA (Satın Alma Maliyeti) = CPM / (1000 × CTR × CVR)',
      realWorldExample: 'Reklam tıklama oranını (CTR) %1\'den %2\'ye, sayfa dönüşümünü (CVR) %2\'den %4\'e çıkardığında müşteri edinme maliyetin (CAC) 4 kat düşer.',
      actionItem: 'Ürünün için 3 farklı reklam açısı (Zaman tasarrufu, Maliyet avantajı, Korku/Risk önleme) yaz.'
    },
    {
      id: 'mod-6',
      step: 6,
      title: 'Mobil Uygulama Pazarlaması: ASO, Onboarding & Paywall',
      category: 'App Store & Mobil',
      mentalModel: 'Mobil uygulamalarda gelirin %80\'i, kullanıcının uygulamayı indirdiği ilk 3 dakika içinde gördüğü Onboarding ve Paywall ekranında kazanılır.',
      summary: 'App Store başlığında en yüksek hacimli anahtar kelimeyi geçir, kullanıcıya 3 soruluk kişiselleştirme testi sun ve sonunda Yıllık planı çapalayarak şeffaf deneme süreli Paywall göster.',
      keyFormula: 'App MRR = İndirme × Onboarding % × Trial Başlatma % × Trial->Paid % × Fiyat',
      realWorldExample: '"7 Gün Ücretsiz Dene — 5. günde sana hatırlatma bildirimi göndereceğiz" şeffaflığı, deneme başlatma oranını %30\'dan fazla artırır.',
      actionItem: 'Mobil uygulamanda Paywall ekranını doğrudan açılışta mı yoksa kişiselleştirme sorularından sonra mı gösterdiğini kontrol et.'
    },
    {
      id: 'mod-7',
      step: 7,
      title: 'B2B Soğuk Erişim (Cold Outreach) & Fiyatlandırma Psikolojisi',
      category: 'Satış & Fiyatlama',
      mentalModel: 'Soğuk mesajda (Cold Email/LinkedIn) ilk mesajın amacı satış yapmak değil, karşı tarafta merak uyandırıp yanıt almaktır.',
      summary: 'B2B ürünlerde 4 cümlelik kişiselleştirilmiş soğuk mesaj kullan. Fiyatlandırmada ise 3 paket (Başlangıç, Pro, Kurumsal) sunarak ortadaki paketi "En Popüler" olarak konumlandır (Decoy Pricing).',
      keyFormula: 'Algılanan Değer > Ürün Fiyatı + Değişim Zahmeti (Switching Cost)',
      realWorldExample: 'Şantiye veya saha takip yazılımı satarken "14 gün ücretsiz kurulum + memnun kalmazsanız tek tıkla iptal" garantisi karar süresini yarıya indirir.',
      actionItem: 'Potansiyel bir B2B müşteriye göndereceğin 4 cümlelik LinkedIn/Email mesaj şablonunu hazırla.'
    },
    {
      id: 'mod-8',
      step: 8,
      title: 'Sıfırdan Lansman & Viral Döngüler (K-Factor)',
      category: 'Büyüme & Viralite',
      mentalModel: 'Başlangıçta ölçeklenmeyen şeyler yap (Paul Graham). İlk 50 kullanıcıyı topluluklardan tek tek elle bul, sonra viral döngüyü kur.',
      summary: 'İlk 100 kullanıcıyı Reddit, X, LinkedIn ve Product Hunt\'tan kazan. Ürünün çıktısına doğal bir paylaşım veya davet mekanizması ekleyerek her kullanıcının yeni kullanıcı getirmesini sağla.',
      keyFormula: 'K-Factor = Kullanıcı Başı Davet Sayısı × Davet Dönüşüm Oranı',
      realWorldExample: 'Ücretsiz planda oluşturulan raporların veya sayfaların altında yer alan şık bir "Created with [Ürünün]" rozeti, sıfır maliyetli viral büyüme motorudur.',
      actionItem: 'Simülatördeki Viral Döngü hesaplayıcısında K-Factor\'ü 0.5\'ten 1.1\'e çıkardığında oluşan farkı incele.'
    }
  ];
}

/**
 * Returns hands-on marketing homework challenges for self-paced mastery.
 */
export function getHomeworkChallenges() {
  return [
    {
      id: 'hw-1',
      title: 'Ödev 1: Birim Ekonomisi Krizi — "Neden Para Kaybediyoruz?"',
      difficulty: 'Başlangıç · Modül 1 & 2',
      scenario: 'Yeni bir SaaS çıkardın. Aylık $1.500 reklam harcıyorsun, CPC $1.50, Landing Page kayıt oranın %5, aktivasyon %40 ve ödeme dönüşümü %5. Aylık fiyatın $15 ama aylık Churn oranın %15!',
      checklist: [
        'Simülatörde bu değerleri girip CAC ($1.500) ve LTV ($100) arasındaki zararı tespit et',
        'Aylık Churn oranını %15\'ten %5\'e düşürdüğünde LTV\'nin 3 katına çıktığını doğrula',
        'LP CVR ve Paid CVR oranlarını iyileştirerek LTV:CAC oranını 3.0x üzerine taşı'
      ],
      hint: 'Churn oranını yarıya indirmek, LTV\'yi doğrudan iki katına çıkarır.',
      sampleSolution: 'Mevcut durumda 1.000 ziyaretçiden sadece 1 ödeme yapan müşteri çıkıyor (CAC = $1.500) ve %15 churn yüzünden LTV sadece $100 oluyor. Çözüm: 1) LP CVR %12\'ye, Paid CVR %10\'a çıkarılır (CAC $250\'a düşer), 2) Fiyat $29\'a çekilir ve Churn %3.5\'e indirilir (LTV = $828). Yeni LTV:CAC = 3.3x!'
    },
    {
      id: 'hw-2',
      title: 'Ödev 2: CV Tailor İçin A+ Seviyesinde Landing Page Hero Metni Yaz',
      difficulty: 'Orta · Modül 3',
      scenario: 'Geliştirdiğin "CV Tailor" (iş ilanına göre otomatik ATS uyumlu CV üreten proje) için ilk taslak başlığın: "Yeni Nesil Yapay Zeka CV Çözümü". Bu başlık ziyaretçiye hiçbir somut fayda söylemiyor.',
      checklist: [
        'Copywriting Atölyesi sekmesinde başlığa somut süre ve sonuç ekle (örn: "60 Saniyede %95 ATS Uyumlu CV")',
        'Alt başlıkta adayın yaşadığı acıyı (ATS reddi, saatlerce düzenleme) ve risk kırıcı vaadi ("Kredi kartı gerekmez") yaz',
        'En az 85/100 (A+) puan alana kadar CTA ve sosyal kanıtı optimize et'
      ],
      hint: 'Rakamlar ("3 Dakikada", "4.200+ mühendis") beynin dikkat filtresini anında geçer.',
      sampleSolution: 'H1: "Günde 2 Saat Harcadığınız İş Başvurularını 3 Dakikada Otomatikleştirin" | Alt Başlık: "İş ilanındaki anahtar kelimeleri analiz edip ATS uyumlu CV üreten büyüme motoru. Kredi kartı gerekmez." | Sosyal Kanıt: "4.200+ yazılım mühendisi kullanıyor (4.9/5)" | CTA: "Ücretsiz Dene — 60 Saniyede CV Üret"'
    },
    {
      id: 'hw-3',
      title: 'Ödev 3: Mobil Uygulama Onboarding & Çapalamalı Paywall Tasarımı',
      difficulty: 'Orta · Modül 6',
      scenario: 'App Store\'daki uygulaman ayda 3.000 kez indiriliyor ama sadece 12 kişi abone oluyor (%0.4 dönüşüm). Kullanıcılar uygulamayı açar açmaz düz bir "Aylık 199 TL" ekranı görüp kapatıyor.',
      checklist: [
        'Paywall öncesine kullanıcının hedefini soran 3 adımlık kişiselleştirme sorusu ekle',
        'Aylık 249 TL yanına Yıllık 999 TL ("Aylık sadece 83 TL — %66 İndirim") fiyat çapalaması kurgula',
        'Deneme başlatma korkusunu kıran "7 Gün Ücretsiz — 5. gün hatırlatma bildirimi" güvencesini yaz'
      ],
      hint: 'İnsanlar emek harcadıkları (3 soru cevapladıkları) bir kurulumun sonunda ödeme yapmaya %40 daha yatkındır.',
      sampleSolution: 'Akış: 1) "Hedefin ne?" (3 soru) -> 2) "Kişisel planın hazırlandı" (Aha! önizlemesi) -> 3) "7 Gün Ücretsiz Dene (Bitmeden 2 gün önce haber vereceğiz)" zaman çizelgeli Paywall -> 4) Yıllık 999 TL (%66 tasarruf) vurgusu ile dönüşüm %0.4\'ten %3.2\'ye çıkar.'
    },
    {
      id: 'hw-4',
      title: 'Ödev 4: Sıfır Bütçeyle Programmatic SEO & Ücretsiz Mini Araç Kurgusu',
      difficulty: 'İleri · Modül 4 & 8',
      scenario: 'Reklam bütçen $0. Ancak kod yazabiliyorsun. Google ve AI arama motorlarından (ChatGPT / Perplexity) her ay 10.000 organik ziyaretçi çekmek için mühendislik tabanlı bir büyüme sistemi kurmalısın.',
      checklist: [
        'Kayıt gerektirmeyen 1 adet ücretsiz mini araç (Lead Magnet) fikri tanımla',
        'En az 100 otomatik sayfa üretecek URL ve içerik şablonunu (`/[rol]-mulakat-sorulari-ve-cv-rehberi`) belirle',
        'Ücretsiz aracın çıktısına viral paylaşım veya ana ürüne geçiş kancası ekle'
      ],
      hint: 'Kullanıcının zaten Google\'da aradığı spesifik soruları kodla otomatik yanıtlayan sayfalar en kaliteli trafiği getirir.',
      sampleSolution: '1) Ücretsiz Araç: Kayıtsız çalışan "ATS CV Skor Testi" (kullanıcı ilan ve CV\'yi yapıştırır, % uyum skorunu görür). 2) Programmatic SEO: 150 farklı yazılım/iş pozisyonu için `/[pozisyon]-ats-anahtar-kelimeleri` sayfaları otomatik üretilir ve her sayfa ücretsiz test aracına bağlanır.'
    }
  ];
}

/**
 * Returns the 6-question Marketing Mastery Quiz.
 */
export function getQuizQuestions() {
  return [
    {
      id: 'q1',
      question: 'Bir SaaS veya mobil uygulamada LTV (Yaşam Boyu Değer) $120 ve CAC (Müşteri Edinme Maliyeti) $30 ise bu şirketin durumu nedir?',
      options: [
        'Şirket her müşteride zarar etmektedir, reklamlar hemen durdurulmalıdır.',
        'LTV:CAC oranı 4:1\'dir; birim ekonomisi çok sağlıklıdır ve reklam bütçesi güvenle artırılabilir.',
        'LTV:CAC oranı 0.25\'tir; fiyatlar yarı yarıya düşürülmelidir.',
        'Churn oranı %100\'dür.'
      ],
      correctIndex: 1,
      explanation: 'LTV:CAC oranı 120 / 30 = 4.0x\'tir. Sektör altın standardı 3:1 ve üzeridir; yatırılan her $1 karşılığında $4 değer üretilmektedir.'
    },
    {
      id: 'q2',
      question: 'Reklamdan sitene 5.000 kişi tıklayarak geldi (Yüksek CTR), ancak sadece 10 kişi ücretsiz kaydoldu (%0.2 dönüşüm). Ana darboğaz (bottleneck) nerededir?',
      options: [
        'Reklam görseli çok kötüdür, kimse tıklamıyordur.',
        'Sunucu veritabanı yavaştır.',
        'Landing Page değer önerisi belirsizdir, reklam vaadiyle sayfa içeriği uyuşmuyordur veya kayıt formu çok uzundur.',
        'Aylık Churn oranı çok yüksektir.'
      ],
      correctIndex: 2,
      explanation: 'Reklam tıklama görevini yapmıştır (5.000 ziyaretçi). Sorun ziyaretçiyi karşılayan Landing Page dönüşümündedir (Acquisition -> Signup).'
    },
    {
      id: 'q3',
      question: 'PAS (Problem - Agitate - Solution) metin yazarlığı formülünde "Agitate" adımının amacı nedir?',
      options: [
        'Ürünün teknik mimarisini ve kullanılan programlama dillerini listelemek.',
        'Problemin çözülmezse müşteriye kaybettireceği zamanı, parayı veya stresi somutlaştırarak çözüm aciliyetini hissettirmek.',
        'Şirketin kuruluş tarihini anlatmak.',
        'Fiyat sayfasını gizlemek.'
      ],
      correctIndex: 1,
      explanation: 'Agitate adımında mevcut sorunun devam etmesi halinde yaşanacak kayıp görünür kılınır; böylece hemen ardından gelen Solution çok daha değerli hale gelir.'
    },
    {
      id: 'q4',
      question: 'Aylık abonelik iptal oranı (Monthly Churn Rate) %5 olan bir ürünün ortalama müşteri ömrü kaç aydır?',
      options: ['5 ay', '10 ay', '20 ay', '50 ay'],
      correctIndex: 2,
      explanation: 'Ortalama müşteri ömrü = 1 / Churn Oranı = 1 / 0.05 = 20 aydır.'
    },
    {
      id: 'q5',
      question: 'Bir yazılımcının tek tek makale yazmak yerine, veritabanındaki verilerle yüzlerce niş arama kelimesi için otomatik optimize edilmiş sayfalar üretmesine ne ad verilir?',
      options: ['Cold Outreach', 'Programmatic SEO', 'Hard Paywall', 'Retargeting'],
      correctIndex: 1,
      explanation: 'Programmatic SEO, şablon + veri tabanı kullanarak yüzlerce uzun kuyruklu (long-tail) arama sorgusunu yakalayan sayfalar üretme stratejisidir.'
    },
    {
      id: 'q6',
      question: 'Hangisi dönüşüm oranı en yüksek CTA (Call-to-Action) butonu metnidir?',
      options: [
        'Gönder',
        'Formu Tamamla',
        'Kayıt Ol',
        'Ücretsiz CV Raporumu 60 Saniyede Oluştur'
      ],
      correctIndex: 3,
      explanation: 'Güçlü bir CTA, kullanıcının yapacağı zahmeti ("Kayıt ol / Gönder") değil, tıkladığında elde edeceği somut faydayı ve hızı vurgular.'
    }
  ];
}

/**
 * Evaluates user quiz submission against the ground-truth answers.
 */
export function evaluateQuizSubmission(userAnswers = {}) {
  const questions = getQuizQuestions();
  let correctCount = 0;

  const results = questions.map((q, idx) => {
    const selected = Array.isArray(userAnswers) ? userAnswers[idx] : userAnswers[q.id];
    const isCorrect = selected === q.correctIndex;
    if (isCorrect) correctCount++;
    return {
      id: q.id,
      selected,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation
    };
  });

  const scorePercent = Math.round((correctCount / questions.length) * 100);
  const passed = scorePercent >= 80;

  return {
    correctCount,
    totalQuestions: questions.length,
    scorePercent,
    passed,
    results
  };
}

/**
 * Returns project monetization models, pricing matrix, and practical outreach templates.
 */
export function getMonetizationPlaybook() {
  return [
    {
      id: 'basket-b2b',
      title: '1. Sepet: B2B Hazır Sistem Satışı (En Hızlı Nakit)',
      subtitle: 'Kurulum (10.000₺ – 50.000₺) + Düzenli Aylık Bakım (1.500₺ – 4.000₺ / ay)',
      targetProjects: [
        'gym-turnike-sistemi (FitPass / Spor Salonu Turnike & Üye Takip)',
        'temavip (Kurs & Özel Öğretim Merkezi Yönetimi)',
        'eleman-takip (Saha & Şantiye Personel Puantaj Takip)',
        'avukat-ajandasi & simay-hukuk (Hukuk Büroları & Dava Takip)',
        'sigorta-takip (Poliçe & Müşteri Yenileme CRM)',
        'dijital-taki-davetiye (Düğün & Takı LCV Platformu)',
        'boutique-platform (Butik & Özel E-Ticaret)'
      ],
      description: 'Bu projeler Google reklamıyla kendi kendine kredi kartından çekilerek satılmaz. Doğrudan işletme sahibine veya müdürüne "anahtar teslim kurulu çalışan sistem" olarak satılır.',
      stepByStep: [
        '1. Canlı Çalışan Demosuyla Git: "Size sistem yazayım" deme; elindeki canlı linki (ydyspor.com, temavip.11hopem.com vb.) tabletten açıp "Sektörünüz için çalışan hazır sistem bu, 48 saatte kendi logonuz ve alan adınızla teslim ediyorum" de.',
        '2. Fiyatlama Kurgusu: Tek seferlik satış yerine "Kurulum + Aylık Bakım (MRR)" modeli yap. Örn: 12.000₺ kurulum + aylık 1.500₺ sunucu/destek. 15 salon bağlasan ayda 22.500₺ pasif gelir olur.',
        '3. 45 Saniyelik Loom / Ekran Videosu: Bölgedeki işletmelerin sahibine veya Instagram/WhatsApp numarasına 45 saniyede turnike veya üye kaydının nasıl çalıştığını gösteren video gönder.'
      ],
      sampleTemplate: {
        channel: 'WhatsApp / Instagram DM / E-posta',
        subject: 'Spor Salonunuz İçin Donanımsız & QR Turnike / Üye Takip Sistemi',
        body: 'Merhaba [Yetkili İsmi], salonunuzdaki üye giriş çıkışları ve geciken aidat takipleri için geliştirdiğim hazır bulut sistemini incelemenizi istedim. Sıfır pahalı donanım maliyetiyle doğrudan cep telefonundan QR/Turnike okuma yapıyor. Canlı demoyu buradan 40 saniyede inceleyebilirsiniz: [Link]. İzniniz olursa bu hafta 10 dakikalık bir demo sunmak ve salonunuzda 14 gün ücretsiz denetmek isterim.'
      }
    },
    {
      id: 'basket-b2c',
      title: '2. Sepet: B2C & Micro-SaaS ($9 – $29 / Ay Otomatik Abonelik)',
      subtitle: 'Product-Led Growth (Ücretsiz Önizleme + Satın Alma Duvarı)',
      targetProjects: [
        'cv-tailor (İlana Özel 60 Saniyede ATS CV Üretici)',
        'jobapplybot & linkedin-easy-apply (Otonom İş Başvuru Botları)',
        'interview-app (Teknik & İK Mülakat Simülatörü)',
        'finans-asistani (Kişisel Finans & Bütçe Analitiği)',
        'social-studio (Sosyal Medya & İçerik Üretim Stüdyosu)',
        'friendzone (Sosyal Oyun & Tanışma Kartları Destesi)',
        'mathrise (LGS/YKS Matematik Eğitim Platformu)'
      ],
      description: 'Burada birebir satış yapılmaz; ürünün içindeki değer kancası (Freemium) ve ödeme duvarı (Paywall) ile kullanıcı kendi kartıyla satın alır.',
      stepByStep: [
        '1. Ücretsiz "Aha! Anı" (Lead Magnet): cv-tailor örneğinde ilanı ve CV\'yi yapıştıran adaya ücretsiz "%42 ATS Uyumu — Eksik 6 Kelime Var" analizini ver. "Tek tıkla %95 uyumlu PDF\'i indir" adımında 149₺ / $9 iste.',
        '2. Ödeme Altyapısını Bağla: LemonSqueezy veya Paddle (global vergi/faturayı çözer) ya da Türkiye için PayTR/Iyzico checkout linki koymadan satış gerçekleşmez.',
        '3. Kısa Video (Reels / TikTok / LinkedIn): "İş başvurusu yaparken saatlerimi kaybediyordum, ilana göre otomatik CV üreten motor yazdım" temalı 30 saniyelik gerçek ekran videosu paylaş.'
      ],
      sampleTemplate: {
        channel: 'LinkedIn Gönderisi & TikTok / Reels Kurgusu',
        subject: 'ATS Uyumlu CV Hazırlama Çilesi Bitti',
        body: 'Yüzlerce iş başvurusunda CV\'nizin elenmesinin sebebi insan kaynakları değil, ATS robotlarıdır. Her ilanın anahtar kelimeleri farklı. Bunu çözmek için ilanı analiz edip eksik yetkinlikleri tamamlayan cv-tailor motorunu geliştirdim. İlk analizi ücretsiz deneyip CV puanınızı görebilirsiniz: [Link]'
      }
    },
    {
      id: 'basket-oss',
      title: '3. Sepet: Açık Kaynak, Vitrin & Otorite Kaldıracı',
      subtitle: 'GitHub Yıldızı, Global Danışmanlık & Ücretli Ürünlere Ücretsiz Trafik',
      targetProjects: [
        'openclaw (AI Gateway & Multi-Channel Bot Hub)',
        'cross-agent-memory (Ortak Ajan Bellek Çerçevesi)',
        'cloud-logger (Merkezi Bulut & Telemetri Logger)',
        'mac-auto-topgrade & mac-anti-sleep (Mac Sistem Otomasyonları)',
        'task-agent & google-photos-backup'
      ],
      description: 'Bu projeleri doğrudan parayla satmaya çalışmak verimsizdir. Bunlar 11Hopem markasının ve yazılım mühendisliği uzmanlığının küresel vitrinidir.',
      stepByStep: [
        '1. Hacker News (Show HN) ve Reddit (r/LocalLLaMA, r/macapps) Paylaşımları: Teknik problemi nasıl çözdüğünü mimari şemayla paylaş.',
        '2. Ücretsiz Trafik Kancası: Açık kaynak projenin README ve arayüzünün altına 2. sepetteki ücretli Micro-SaaS ürünlerinin ve 11Hopem portföyünün linkini yerleştir.',
        '3. Global İş ve Danışmanlık: GitHub profilinde yüksek yıldızlı projeler bulunması saatlik $50-$120 arası uzaktan (remote) danışmanlık kapılarını açar.'
      ],
      sampleTemplate: {
        channel: 'Reddit & Hacker News Başlığı',
        subject: 'Show HN: OpenClaw — Zero-Dependency AI Multi-Channel Hub',
        body: 'I built OpenClaw because existing multi-agent bridges were bloated. It handles routing and cross-agent memory with zero external dependencies. Here is the architecture and live repo: [GitHub Link]. Feedback appreciated!'
      }
    }
  ];
}

