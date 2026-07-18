---
title: Microsoft 365 Backup Gerekli mi?
description: Microsoft 365 verilerinde saklama, geri dönüşüm kutusu ve bağımsız yedekleme farklarını; iş sürekliliği açısından doğru yaklaşımı öğrenin.
slug: microsoft-365-backup-gerekli-mi
category: Backup
publishDate: 2026-07-12
coverImage: /images/blog/microsoft-365-backup-gerekli-mi.webp
coverAlt: Bulut uygulamalar?ndan ba??ms?z yedekleme katman?na ve geri y?klemeye uzanan ill?strasyon
ogImage: /images/blog/microsoft-365-backup-gerekli-mi.webp
author: DincerTech Editör Ekibi
tags: [Microsoft 365, Backup, Exchange Online, SharePoint, OneDrive]
seoTitle: Microsoft 365 Backup Gerekli mi? | DincerTech
seoDescription: Exchange Online, OneDrive, SharePoint ve Teams verileri için Microsoft 365 yedekleme neden gerekir, hangi kriterlerle seçilir?
faq:
  - question: Microsoft 365 verileri otomatik yedekleniyor mu?
    answer: Platform yüksek erişilebilirlik ve bazı saklama özellikleri sağlar; bunlar her senaryoda bağımsız, uzun süreli ve noktasal geri yükleme sağlayan yedeklemenin karşılığı değildir.
  - question: Geri dönüşüm kutusu yedek yerine geçer mi?
    answer: Hayır. Saklama süresi ve kullanıcı işlemlerine bağlılığı nedeniyle bağımsız yedeklemenin sunduğu izolasyon ve kurtarma esnekliğini sağlamaz.
  - question: Hangi Microsoft 365 verileri yedeklenmeli?
    answer: İş ihtiyacına göre Exchange posta kutuları, OneDrive, SharePoint siteleri ve Teams ile ilişkili veriler kapsama alınmalıdır.
relatedServices:
  - label: Microsoft 365 Danışmanlığı
    href: /hizmetler/kurumsal-mail
  - label: Veri Yedekleme Çözümleri
    href: /hizmetler/sunucu-sistemleri
---

Microsoft 365 altyapının sürekliliğini güçlü biçimde yönetir; ancak bu durum kurumun yanlışlıkla silinen, saldırgan tarafından değiştirilen veya saklama süresi aşılmış verisini her koşulda geri alabileceği anlamına gelmez. Yedekleme kararı, sağlayıcı güveninden çok işletmenin kurtarma hedefleri ve veri sorumluluğu üzerinden verilmelidir.

> **Kısa cevap:** Kritik e-posta, OneDrive, SharePoint ve Teams verisinin belirli tarihlere dönmesi, uzun süre saklanması ve üretim hesabından bağımsız korunması gerekiyorsa Microsoft 365 backup gereklidir.

## Yüksek erişilebilirlik ile yedekleme aynı şey değildir

Yüksek erişilebilirlik, hizmetin donanım veya tesis arızasında çalışmaya devam etmesini hedefler. Yedekleme ise belirli bir verinin geçmişteki tutarlı kopyasını, silinme veya bozulma sonrasında geri getirmeyi amaçlar. Birincisi platform sürekliliğine, ikincisi veri kurtarmaya odaklanır.

| Özellik                         | Platform sürekliliği       | Bağımsız yedekleme          |
| ------------------------------- | -------------------------- | --------------------------- |
| Altyapı arızasına dayanıklılık  | Evet                       | Birincil amaç değil         |
| Eski bir tarihe noktasal dönüş  | Sınırlı/senaryoya bağlı    | Politika dahilinde          |
| Ayrı güvenlik alanında kopya    | Her zaman değil            | Tasarıma göre evet          |
| Uzun dönem saklama              | Lisans ve politikaya bağlı | Esnek politika              |
| Toplu ve ayrıntılı geri yükleme | Araca bağlı                | Yedek ürününün temel işlevi |

## Microsoft 365 içindeki koruma araçları ne sağlar?

Geri dönüşüm kutuları, sürüm geçmişi ve saklama politikaları birçok günlük hatada değerlidir. Kullanıcı silinen dosyayı geri alabilir, SharePoint belgesinin önceki sürümüne dönebilir veya uyumluluk amacıyla içeriğin silinmesini engelleyebilir. Fakat her aracın amacı, kapsamı ve süresi farklıdır.

Saklama politikası çoğunlukla veriyi hukuki veya kurumsal süre boyunca muhafaza etmeyi hedefler. Operasyon ekibinin yüzlerce öğeyi hızla özgün konumlarına döndürmesi için tasarlanmış bir yedek kataloğu değildir. Ayrıca yanlış yapılandırılan veya yetkili hesapla değiştirilen politika, beklenen korumayı zayıflatabilir.

### Paylaşılan sorumluluk neden önemlidir?

Bulut sağlayıcı hizmet platformunu işletir; müşteri ise kullanıcı kimlikleri, erişim politikaları, veri sınıflandırması ve saklama kararlarından sorumludur. Kullanıcının yanlış silmesi, kötü niyetli iç hareket, OAuth uygulamasına verilen aşırı yetki veya fidye yazılımının eşitlenen dosyaları şifrelemesi müşteri tarafında ele alınmalıdır.

## En sık veri kaybı senaryoları

Yanlışlıkla klasör silinmesi basit görünür, fakat silme eşitleme istemcisiyle buluta hızla yansıyabilir. Çalışanın ayrılışında hesabın lisansının erken kaldırılması, posta kutusunun veya OneDrive verisinin beklenen süreden önce erişilemez hale gelmesine yol açabilir.

Hesabı ele geçirilen saldırgan e-postaları silebilir, yönlendirme kuralı ekleyebilir veya SharePoint dosyalarını değiştirebilir. Olay haftalar sonra fark edilirse yerleşik kısa süreli kurtarma seçenekleri yetersiz kalabilir. Bağımsız yedek, olay öncesi temiz tarihe dönmek için ikinci bir veri kaynağı sunar.

### Fidye yazılımı bulut verisini etkiler mi?

OneDrive ile eşitlenen yerel klasörlerdeki şifrelenmiş dosyalar buluta yeni sürüm olarak çıkabilir. Sürüm geçmişi bazı olayları çözse de geniş veri kümesinin doğru sürümlerini toplu geri getirmek zaman alabilir. Kurtarma aracı, etkilenen kullanıcı ve tarih aralığına göre daha kontrollü dönüş sağlamalıdır.

## Hangi servisler kapsama alınmalı?

Exchange Online için kullanıcı ve paylaşılan posta kutuları, takvimler, kişiler ve arşiv posta kutuları değerlendirilmelidir. OneDrive kullanıcı çalışma dosyalarını; SharePoint ekip siteleri, listeler ve doküman kitaplıklarını barındırır. Teams sohbet ve kanal içeriği ise farklı Microsoft 365 servislerinde saklandığından ürün kapsamı özellikle doğrulanmalıdır.

Kapsam belirlerken şu sorular yanıtlanmalıdır:

- Ayrılan kullanıcının verisi ne kadar süre tutulacak?
- Paylaşılan posta kutuları ve arşivler lisansa dahil mi?
- Teams kanal dosyalarıyla mesajlar birlikte geri alınabiliyor mu?
- SharePoint izinleri, sürümleri ve metadata korunuyor mu?
- Geri yükleme özgün konuma ve alternatif konuma yapılabiliyor mu?

## RPO ve RTO nasıl belirlenir?

RPO, kabul edilebilir veri kaybı aralığıdır. Gün içinde yoğun e-posta ve belge üretimi olan kurum için günde tek yedek yetersiz olabilir. RTO ise verinin ne kadar sürede kullanılabilir hale gelmesi gerektiğini tanımlar. Terabaytlarca SharePoint verisini geri getirme süresi ağ ve servis limitlerine bağlıdır.

İş birimleriyle kritik kullanıcılar ve siteler sınıflandırılmalıdır. Üst yönetim, finans veya müşteri operasyonu için daha sık yedek ve öncelikli geri dönüş; arşiv niteliğindeki alanlar için farklı politika uygulanabilir.

## Yedekleme çözümü seçme kriterleri

Çözümün veri konumu, şifreleme, rol tabanlı erişim, MFA ve denetim kayıtları incelenmelidir. Yedek yöneticisinin üretim Microsoft 365 genel yöneticisinden ayrılması, aynı kimlik olayının iki sistemi birden etkilemesini zorlaştırır.

| Kriter       | Sorulacak soru                                                     |
| ------------ | ------------------------------------------------------------------ |
| Kapsam       | Exchange, OneDrive, SharePoint ve Teams hangi ayrıntıda korunuyor? |
| Saklama      | Süresiz, yıllık veya kademeli politika var mı?                     |
| Arama        | Kullanıcı, tarih, konu ve dosya adına göre bulunabiliyor mu?       |
| Geri yükleme | Özgün ve alternatif kullanıcıya dönüş destekleniyor mu?            |
| Güvenlik     | MFA, değiştirilemezlik ve ayrı yönetici rolleri var mı?            |
| Raporlama    | Başarısız işler ve lisanssız kullanıcılar alarm üretiyor mu?       |

### SaaS mı şirket içi mi?

SaaS yedekleme operasyon yükünü azaltabilir; depolama, güncelleme ve ölçek sağlayıcı tarafından yönetilir. Şirket içi çözüm veri konumu ve altyapı üzerinde daha fazla kontrol sunar, fakat kapasite, yazılım bakımı ve güvenliği kurum üstlenir. Hibrit seçenekler mevzuat ve maliyet dengesine göre değerlendirilebilir.

## Saklama ve hukuki ihtiyaçlar

Yedek saklama süresi “ne kadar uzun, o kadar iyi” yaklaşımıyla belirlenmemelidir. Gereğinden uzun tutulan kişisel veri hukuki risk ve maliyet oluşturabilir. Veri sınıfı, sözleşme, mevzuat ve iş gereksinimi birlikte değerlendirilerek imha takvimi hazırlanmalıdır.

E-keşif ve hukuki tutma işlemleri yedekten farklı amaç taşır. Hukuki süreç için özgünlük, erişim kaydı ve dışa aktarma zinciri gerekebilir. Yedek ürününün bu gereksinimleri destekleyip desteklemediği hukuk ve uyumluluk ekipleriyle doğrulanmalıdır.

## Kurulum ve işletim adımları

Önce Microsoft 365 tenant ve veri hacmi envanteri çıkarılır. Yetkilendirme mümkün olan en dar uygulama izinleriyle yapılır. İlk tam yedek tamamlandığında kullanıcı, posta kutusu, site ve veri sayıları kaynakla karşılaştırılır.

Sonrasında günlük başarısız iş alarmı, kapasite takibi ve yeni kullanıcı keşfi etkinleştirilir. En az üç ayda bir örnek posta, dosya, site ve izin geri yükleme testi yapılır. Sonuçlar tarih, süre ve doğrulayan kişiyle kaydedilir.

[Microsoft 365 kurulumu](/blog/microsoft-365-kurulumu) sırasında alan adı ve kimlik planı yapılırken yedekleme de tasarıma dahil edilmelidir. Sonradan eklemek mümkündür; ancak ilk günden koruma geçmişi oluşturmak daha sağlıklıdır.

## Sık sorulan sorular

### Sadece kritik kullanıcıları yedeklemek yeterli mi?

Bütçeyi koruyabilir; fakat paylaşılan alanlarda ve ayrılan kullanıcı hesaplarında kör nokta oluşturabilir. Kapsam, veri sahipleri ve iş etkisiyle belgelenmelidir.

### Yedekler ne kadar süre tutulmalı?

Tek bir evrensel süre yoktur. Operasyonel kurtarma, sözleşme, vergi, kişisel veri ve sektör yükümlülükleri birlikte ele alınmalıdır.

### Yedekleme kullanıcı performansını etkiler mi?

Bulut API'leri üzerinden çalışan çözümler genellikle kullanıcı cihazına yük bindirmez. İlk koruma ve geri dönüş süreleri Microsoft servis limitlerinden etkilenebilir.

## Sonuç: Sorumluluğu kurtarma hedefiyle değerlendirin

Microsoft 365 güvenilir bir üretkenlik platformudur; bağımsız yedek ihtiyacı bu güvenilirlikle çelişmez. İşletme, hangi veriyi ne kadar kaybedebileceğini ve ne kadar sürede döndürmesi gerektiğini belirlediğinde doğru karar netleşir. DincerTech, kapsam ve saklama politikasını birlikte tasarlamak için [veri yedekleme hizmeti](/hizmetler/sunucu-sistemleri) sunar. Teknik değerlendirme için [iletişime geçebilirsiniz](/iletisim).
