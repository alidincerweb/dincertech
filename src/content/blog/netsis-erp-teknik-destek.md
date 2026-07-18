---
title: Netsis ERP Teknik Destek Hizmeti Nasıl Planlanır?
description: Netsis ERP destek kapsamı, SQL Server, yedekleme, performans ve kullanıcı yönetimini operasyon bakışıyla ele alan rehber.
slug: netsis-erp-teknik-destek
category: Netsis ERP
publishDate: 2026-07-16
coverImage: /images/blog/netsis-erp-teknik-destek.webp
coverAlt: ERP dashboard, veritaban?, finans, stok, sat?? ve raporlama s?re?leri ill?strasyonu
ogImage: /images/blog/netsis-erp-teknik-destek.webp
author: DincerTech Editör Ekibi
tags: [Netsis ERP, SQL Server, Teknik Destek, Yedekleme]
seoTitle: Netsis ERP Teknik Destek Hizmeti | DincerTech
seoDescription: Netsis ERP teknik destek hizmeti hangi konuları kapsar? SQL Server, istemci, yetki, yedekleme ve performans için operasyon rehberi.
faq:
  - question: Netsis ERP teknik destek neleri kapsar?
    answer: Kurulum, istemci bağlantısı, SQL altyapısı, yetki, güncelleme, yedekleme, performans ve hata analizi teknik kapsam içindedir.
  - question: Netsis desteği muhasebe danışmanlığı içerir mi?
    answer: Teknik destek ile mali mevzuat ve süreç danışmanlığı farklı uzmanlıklardır; hizmet kapsamı sözleşmede açıkça ayrılmalıdır.
  - question: Netsis veritabanı ne sıklıkla yedeklenmeli?
    answer: İşletmenin kabul edilebilir veri kaybı süresine göre belirlenir; kritik yapılarda gün içinde birden fazla yedek gerekebilir.
relatedServices:
  - label: Netsis ERP Hizmeti
    href: /hizmetler/netsis-erp
  - label: Sunucu Sistemleri
    href: /hizmetler/sunucu-sistemleri
draft: false
---

Netsis ERP teknik destek hizmeti, program ekranındaki bir hatayı gidermekten ibaret değildir. ERP'nin çalıştığı Windows Server, SQL Server, istemci bağlantıları, kullanıcı yetkileri, yedekleme ve güncelleme disiplini aynı hizmet zincirinin parçalarıdır. Bu katmanlardan biri ihmal edildiğinde sorun uygulama hatası gibi görünse de kök neden disk gecikmesi, ağ kesintisi veya yanlış SQL yapılandırması olabilir.

**Etkili Netsis desteği; uygulama, veritabanı ve altyapı sorumluluklarını netleştirir, kritik işlemler için geri dönüş planı oluşturur ve her müdahaleyi kayıt altına alır.**

## Teknik destek kapsamı

Destek kapsamı işletmenin kullandığı Netsis sürümüne, modüllere ve kurulum modeline göre belirlenmelidir. Genel teknik başlıklar şunlardır:

- Netsis istemci kurulumu ve bağlantı ayarları
- SQL Server servis ve veritabanı kontrolü
- Kullanıcı, rol ve erişim sorunları
- Sürüm güncelleme öncesi teknik hazırlık
- Veritabanı yedekleme ve geri dönüş testi
- Sunucu kaynak ve disk performansı
- Uzak bağlantı, VPN ve ağ erişimi
- Yazıcı, rapor çıktısı ve istemci bağımlılıkları

Muhasebe kaydının nasıl yapılacağı veya mevzuat yorumu teknik altyapı desteğinden farklıdır. Sözleşmede teknik ekip, uygulama danışmanı ve mali müşavir sorumlulukları ayrılmalıdır.

## SQL Server neden kritik?

Netsis verisi SQL Server üzerinde tutulur. Disk alanının dolması, transaction log büyümesi, başarısız yedek işleri veya yoğun sorgular kullanıcıya yavaşlık ve bağlantı hatası olarak yansır. Sunucuyu yeniden başlatmak geçici rahatlama sağlayabilir fakat kök nedeni çözmez.

| Kontrol           | Risk                              | Önerilen yaklaşım             |
| ----------------- | --------------------------------- | ----------------------------- |
| Disk boş alanı    | Veritabanı yazamaz hale gelebilir | Eşik bazlı izleme             |
| SQL backup işleri | Geri dönüş noktası oluşmaz        | İş sonucu ve dosya kontrolü   |
| Transaction log   | Disk tüketimi ve performans       | Recovery modeline uygun bakım |
| İndeksler         | Sorgu gecikmesi                   | Ölçüme dayalı bakım           |
| SQL yetkileri     | Veri güvenliği                    | En az yetki modeli            |

### Performans sorunu nasıl incelenir?

Önce problemin tüm kullanıcılarda mı, belirli işlemde mi ve belirli saatte mi oluştuğu kaydedilir. İstemci bilgisayar, ağ gecikmesi, sunucu CPU/RAM, disk latency ve SQL bekleme türleri birlikte değerlendirilir. Yalnız indeks rebuild çalıştırmak veya sunucuya RAM eklemek ölçüm yapılmadan doğru teşhis sayılmaz.

## Yedekleme ve geri dönüş

Başarılı görünen bir `.bak` dosyası tek başına güvence değildir. Dosyanın farklı bir konuma kopyalanması, bütünlük kontrolü ve periyodik test sunucusunda geri yükleme yapılması gerekir. RPO işletmenin kabul edeceği veri kaybını, RTO ise hizmetin ne sürede ayağa kalkacağını tanımlar.

Yedekleme planında tam, diferansiyel ve transaction log yedekleri iş ihtiyacına göre birleştirilebilir. Dosyalar aynı fiziksel sunucuda kalmamalı; erişim yetkileri fidye yazılımına karşı ayrıştırılmalıdır. [Veeam Backup nedir?](/blog/veeam-backup-nedir/) ve [bulut yedekleme avantajları](/blog/bulut-yedekleme-avantajlari/) yazıları altyapı seçeneklerini açıklar.

## Güncelleme yönetimi

Netsis veya bağımlı bileşen güncellemesi doğrudan canlı sistemde denenmemelidir. Sürüm notları, sistem gereksinimleri, SQL uyumluluğu, entegrasyonlar ve özel raporlar kontrol edilir. Güncelleme öncesi doğrulanmış yedek alınır; planlı kesinti ve geri dönüş kriteri belirlenir.

### Güncelleme kontrol listesi

1. Mevcut uygulama ve veritabanı sürümünü kaydedin.
2. Entegrasyon ve özel geliştirmeleri listeleyin.
3. Yedek alıp geri yüklenebilirliğini doğrulayın.
4. Pilot veya test ortamında temel senaryoları çalıştırın.
5. Kullanıcılara kesinti penceresini bildirin.
6. Güncelleme sonrası satış, fatura, stok ve rapor testlerini yapın.

## Kullanıcı ve yetki yönetimi

Ortak kullanıcı hesapları işlem izlenebilirliğini zayıflatır. Her çalışan kendi hesabıyla oturum açmalı, rolü için gerekli modül ve şirket erişimine sahip olmalıdır. İşten ayrılan hesabın kapatılması, yeni çalışanın yetki onayı ve ayrıcalıklı erişimlerin periyodik gözden geçirilmesi prosedür olmalıdır.

## Destek hizmetinde SLA

Her kayıt aynı öncelikte değildir. Sistemin tamamen durması ile tek rapordaki biçim sorunu farklı müdahale sürelerine sahip olmalıdır. SLA; yanıt süresi, müdahale kanalı, çalışma saatleri, kapsam dışı işler ve eskalasyon yöntemini tanımlar.

İyi bir destek kaydında hata ekranı, oluşma zamanı, etkilenen kullanıcılar, son değişiklik ve yeniden üretme adımları bulunur. Bu bilgiler tekrar eden olayların problem yönetimine dönüştürülmesini sağlar.

## Uzaktan ve yerinde destek dengesi

İstemci ayarı ve log incelemesi çoğunlukla uzaktan çözülebilir. Fiziksel sunucu, depolama, kablolama veya ağ cihazı müdahalesi yerinde çalışma gerektirebilir. Güvenli uzaktan erişim VPN ve kişisel hesaplarla sağlanmalı; kalıcı, paylaşılan uzak masaüstü parolaları kullanılmamalıdır.

## Sonuç

Netsis ERP teknik destek; uygulamanın arkasındaki SQL Server, sunucu, ağ ve yedekleme katmanlarını birlikte yönetmelidir. Düzenli bakım ve kayıt disiplini, acil müdahale ihtiyacını azaltır ve ERP'nin iş sürekliliğini güçlendirir. Mevcut sistemin teknik envanteri ve destek planı için [Netsis ERP hizmetimizi](/hizmetler/netsis-erp/) inceleyebilir veya [iletişime geçebilirsiniz](/iletisim/).
