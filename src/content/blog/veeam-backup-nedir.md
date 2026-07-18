---
title: Veeam Backup Nedir? Kurumsal Yedekleme Rehberi
description: Veeam Backup'ın sanal ve fiziksel sistemleri nasıl koruduğunu, 3-2-1-1-0 yaklaşımını ve geri dönüş senaryolarını öğrenin.
slug: veeam-backup-nedir
category: Backup
publishDate: 2026-07-13
coverImage: /images/blog/veeam-backup-nedir.webp
coverAlt: Yerel depolama, bulut kopyas? ve do?rulanm?? veri geri y?kleme ak??? ill?strasyonu
ogImage: /images/blog/veeam-backup-nedir.webp
author: DincerTech Editör Ekibi
tags: [Veeam, Backup, VMware, Hyper-V, Felaket Kurtarma]
seoTitle: Veeam Backup Nedir? Yedekleme Rehberi | DincerTech
seoDescription: Veeam Backup nedir, nasıl çalışır, repository ve immutable backup nasıl planlanır? Kurumsal yedekleme için teknik rehber.
faq:
  - question: Veeam snapshot mıdır?
    answer: Hayır. Veeam hypervisor snapshotını geçici olarak kullanabilir ancak veriyi bağımsız yedek repository'sine taşır.
  - question: Veeam fidye yazılımına karşı korur mu?
    answer: Immutable repository, ayrılmış yetkiler ve offline kopya riski azaltır; tek başına hiçbir ürün tam koruma sağlamaz.
  - question: Yedek başarılıysa test gerekir mi?
    answer: Evet. Geri yükleme ve uygulama açılış testleri yapılmadan yedeğin iş hedefini karşıladığı doğrulanamaz.
relatedServices:
  - label: Sunucu Sistemleri
    href: /hizmetler/sunucu-sistemleri
draft: false
---

Veeam Backup, sanal makineler, fiziksel sunucular, iş istasyonları ve bazı bulut iş yükleri için yedekleme ve geri yükleme sağlayan bir veri koruma platformudur. En yaygın kullanım VMware ve Hyper-V sanal makinelerinin image-level yedeğini almak, değişen blokları izlemek ve farklı hedeflere kopyalamaktır.

**Veeam'in temel değeri yedek dosyası oluşturmak değil; sunucu, disk, dosya ve uygulama öğelerini farklı geri dönüş senaryolarıyla yönetilebilir hale getirmektir.**

## Veeam mimarisinin bileşenleri

Backup server işleri ve politikaları yönetir. Proxy, kaynak sistemden veriyi okur ve işler. Repository yedeklerin tutulduğu hedeftir. Büyük yapılarda bileşenler ayrılır; küçük yapılarda aynı sunucuda çalışabilir ancak güvenlik ve performans etkisi değerlendirilmelidir.

| Bileşen         | İşlev                 | Kritik karar                  |
| --------------- | --------------------- | ----------------------------- |
| Backup Server   | Merkezi yönetim       | Ayrıcalıklı erişim korunmalı  |
| Proxy           | Veri taşıma ve işleme | Kaynak ve storage'a yakınlık  |
| Repository      | Yedek saklama         | Kapasite, hız ve immutability |
| Backup Copy     | İkinci kopya          | Farklı hata alanı             |
| SureBackup/Test | Geri dönüş doğrulama  | Uygulama açılış testi         |

## 3-2-1-1-0 kuralı

Modern yaklaşım verinin en az üç kopyasını, iki farklı ortamda, bir kopyası farklı lokasyonda olacak şekilde tutmayı önerir. Ek “1” kopyanın offline veya immutable olmasını; “0” ise doğrulama testlerinde sıfır hata hedefini ifade eder.

Yedek repository'si production domain hesabıyla yönetiliyorsa saldırgan aynı kimlikle hem canlı sistemi hem yedekleri silebilir. Ayrı kimlik, hardened repository, MFA ve yönetim ağı segmentasyonu önemlidir.

## Backup job nasıl planlanır?

Tüm sistemlere aynı günlük politika uygulanmamalıdır. ERP veritabanının RPO hedefi ile arşiv dosya sunucusunun hedefi farklı olabilir. İş yükleri kritik seviyeye, değişim hızına ve geri dönüş süresine göre gruplandırılır.

### Planlama adımları

1. İş uygulamalarını ve veri sahiplerini belirleyin.
2. Her iş yükü için RPO ve RTO onayı alın.
3. Kaynak veri ve günlük değişim miktarını ölçün.
4. Saklama süresi ve aylık/yıllık kopyaları belirleyin.
5. Repository kapasitesini büyüme ve sıkıştırmayla hesaplayın.
6. Restore ve felaket senaryosunu test edin.

## Uygulama tutarlılığı

Çalışan bir sanal makinenin disk bloklarını kopyalamak dosya sistemi tutarlılığı sağlayabilir; ancak SQL Server gibi uygulamalarda transaction bütünlüğü için application-aware processing gerekir. VSS writer durumları izlenmeli ve kimlik bilgileri en az yetkiyle kullanılmalıdır.

## Geri yükleme seçenekleri

Veeam tüm sanal makineyi geri döndürebilir, anlık çalıştırma sağlayabilir veya tek dosya ve uygulama öğesi kurtarabilir. Seçenek bolluğu, prosedür yoksa fayda sağlamaz. Hangi olayda hangi restore yönteminin kullanılacağı ve hedef ağın nasıl izole edileceği belgelenmelidir.

## Sık yapılan hatalar

- Yedekleri production datastore üzerinde tutmak
- Repository kapasite alarmı kurmamak
- Tek yönetici hesabı kullanmak
- Backup copy ve offline kopya oluşturmamak
- Restore testi yapmadan başarı raporuna güvenmek
- Snapshotları uzun süre açık bırakmak
- Lisans ve sürüm uyumluluğunu güncelleme öncesi kontrol etmemek

## Veeam ve bulut yedekleme

Bulut object storage ikinci kopya veya kapasite katmanı olarak kullanılabilir. Maliyet hesabında yalnız depolama değil API işlemleri, veri çıkışı, saklama sınıfı ve minimum tutma süreleri değerlendirilir. [Bulut yedekleme avantajları](/blog/bulut-yedekleme-avantajlari/) bu kararın ayrıntılarını açıklar.

## Sonuç

Veeam Backup doğru repository, ayrılmış kimlikler, immutable kopya ve düzenli restore testiyle güçlü bir veri koruma platformudur. Lisans satın almak yedekleme stratejisinin yerine geçmez. Mevcut sunucu ve yedekleme altyapınızı değerlendirmek için [sunucu sistemleri hizmetimizi](/hizmetler/sunucu-sistemleri/) inceleyebilirsiniz.
