---
title: 'Kurumsal Mail Hosting Rehberi: Doğru Hizmet Nasıl Seçilir?'
description: Kurumsal e-posta hizmetini güvenlik, teslimat, arşiv, mobil erişim ve destek kriterleriyle değerlendirin.
slug: kurumsal-mail-hosting-rehberi
category: Microsoft 365
publishDate: 2026-07-14
coverImage: /images/blog/kurumsal-mail-hosting-rehberi.webp
coverAlt: G?venli mail sunucusu, spam filtresi ve ba?l? kurumsal cihazlar ill?strasyonu
ogImage: /images/blog/kurumsal-mail-hosting-rehberi.webp
author: DincerTech Editör Ekibi
tags: [Kurumsal Mail, Microsoft 365, SPF, DKIM, DMARC]
seoTitle: Kurumsal Mail Hosting Rehberi | DincerTech
seoDescription: Kurumsal mail hosting seçerken kapasite, güvenlik, SPF, DKIM, DMARC, arşiv, yedekleme ve teknik destek kriterleri.
faq:
  - question: Kurumsal mail ile ücretsiz e-posta arasındaki fark nedir?
    answer: Kurumsal mail şirket domainini, merkezi yönetimi, güvenlik politikalarını ve destek süreçlerini kullanır.
  - question: SPF ve DKIM yeterli midir?
    answer: Teslimat güvenliği için DMARC, hesap güvenliği için MFA ve kullanıcı farkındalığı da gerekir.
  - question: Mail hosting yedekleme içerir mi?
    answer: Sağlayıcının süreklilik ve saklama özellikleri bağımsız yedekleme ile aynı değildir; kapsam sözleşmede kontrol edilmelidir.
relatedServices:
  - label: Kurumsal Mail Hizmetleri
    href: /hizmetler/kurumsal-mail
draft: false
---

Kurumsal mail hosting, şirket alan adınızla e-posta gönderip almaktan daha geniş bir hizmettir. Kimlik yönetimi, spam koruması, mobil erişim, arşiv, yedekleme, teslimat itibarı ve teknik destek birlikte değerlendirilmelidir. Fiyatı en düşük posta kutusu, kesinti veya hesap ele geçirme olayında en pahalı seçeneğe dönüşebilir.

## Kurumsal mail hosting nedir?

Hizmet, `kullanici@sirketiniz.com` biçimindeki adreslerin bir sağlayıcı altyapısında çalıştırılmasıdır. Microsoft 365, Google Workspace ve yönetilen hosting platformları farklı özellik ve işletme modelleri sunar. Temel ihtiyaç yalnız posta kutusuysa sade paket yeterli olabilir; ortak takvim, dosya paylaşımı, uyumluluk ve cihaz yönetimi gerekiyorsa daha kapsamlı platform seçilir.

| Kriter            | Sorulması gereken soru                              |
| ----------------- | --------------------------------------------------- |
| Kullanılabilirlik | Sağlayıcının SLA ve kesinti iletişimi nedir?        |
| Güvenlik          | MFA, anti-spam ve oturum politikaları var mı?       |
| Teslimat          | SPF, DKIM ve DMARC yönetiliyor mu?                  |
| Veri              | Saklama, arşiv ve yedekleme kapsamı nedir?          |
| Destek            | Taşıma ve kullanıcı sorunlarında kim müdahale eder? |

## DNS ve teslimat güvenliği

MX kaydı e-postanın hangi sunucuya teslim edileceğini belirtir. SPF, domain adına gönderim yapabilecek sistemleri listeler. DKIM mesaja dijital imza ekler. DMARC ise SPF/DKIM sonuçlarına göre alıcı sistemin davranışını ve raporlamayı tanımlar.

Bu kayıtların yanlış yapılandırılması meşru mesajların spam'e düşmesine veya sahte gönderimlerin kolaylaşmasına yol açar. DMARC doğrudan `reject` ile başlatılmamalı; önce raporlar izlenip gerçek gönderim kaynakları belirlenmelidir.

## Güvenlik kriterleri

MFA, özellikle yönetici ve finans hesaplarında zorunlu olmalıdır. Eski protokoller ve uygulama parolaları sınırlandırılmalı, şüpheli oturumlar izlenmelidir. Kullanıcıların parola paylaşması veya ortak hesap kullanması olay incelemesini zorlaştırır.

### Temel kontrol listesi

- Her kullanıcı için kişisel hesap
- Yönetici rollerinde en az yetki
- MFA ve self-service parola sıfırlama
- Dış yönlendirme kurallarının izlenmesi
- Zararlı ek ve bağlantı koruması
- Ayrılan çalışan prosedürü

## Kapasite, arşiv ve saklama

Posta kutusu kotası ile arşiv aynı kavram değildir. Arşiv, eski mesajları politika ile ayrı alanda tutabilir; yedekleme ise silme veya bozulma sonrası belirli zamana geri dönmeyi hedefler. Hukuki saklama ihtiyacı varsa süre, erişim ve e-discovery yetenekleri değerlendirilmelidir.

[Microsoft 365 backup gerekli mi?](/blog/microsoft-365-backup-gerekli-mi/) yazısı bulut hizmeti sürekliliği ile bağımsız yedek arasındaki farkı açıklar.

## Mail taşıma planı

Taşıma öncesi kullanıcı, alias, grup ve posta kutusu boyutları envantere alınır. Pilot kullanıcılarla istemci ve veri aktarımı denenir. DNS TTL düşürülür; geçiş anında MX değiştirilir ve eski sistem bir süre salt okunur erişimde tutulabilir.

Taşıma sonrası dış/iç gönderim, mobil cihaz, Outlook, takvim, kişi ve ortak posta kutusu yetkileri test edilir. Kullanıcıya yeni oturum ve MFA adımları önceden bildirilmelidir.

## Sağlayıcı seçerken sözleşme

SLA yüzdesinin yanında planlı bakım, destek saatleri, veri dışa aktarma, hizmet sonlandırma ve olay bildirimi maddeleri okunmalıdır. Alan adı ve DNS kontrolü işletmede kalmalı; sağlayıcı değişiminde verinin standart formatta alınabilmesi güvence altına alınmalıdır.

## Sonuç

Doğru kurumsal mail hosting; güvenli kimlik, doğru DNS, ölçülebilir destek ve geri dönüş planının birleşimidir. Microsoft 365 kurulumu için [adım adım rehberi](/blog/microsoft-365-kurulumu/) ve [kurumsal mail hizmetimizi](/hizmetler/kurumsal-mail/) inceleyebilirsiniz.
