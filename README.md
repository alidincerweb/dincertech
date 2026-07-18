# DincerTech Kurumsal Web Sitesi

DincerTech için Astro, TypeScript, Tailwind CSS ve Astro Content Collections ile geliştirilmiş; statik üretilen, Cloudflare Pages uyumlu kurumsal web sitesidir. Hizmet, çözüm ve proje detayları build sırasında oluşturulur. İletişim formu Cloudflare Pages Functions üzerinden `/api/contact` adresine gönderilir.

## Teknolojiler ve gereksinimler

- Node.js 22 veya üzeri, npm 10 veya üzeri
- Astro 7, TypeScript, Tailwind CSS 4, Markdown/MDX, Lucide Icons
- Statik çıktı: `dist`

## Kurulum ve komutlar

```bash
npm install
npm run dev
npm run check
npm run lint
npm run build
npm run preview
```

## İçerik yönetimi

- Firma adı, telefon, WhatsApp, e-posta, adres ve sosyal bağlantılar: `src/data/company.ts`
- Menü: `src/data/navigation.ts`
- Hizmet ekleme/düzenleme: `src/data/services.ts`
- Çözüm ekleme: `src/data/solutions.ts`
- Proje ekleme: `src/data/projects.ts`
- SSS, sektör, süreç ve yorumlar: ilgili `src/data` dosyaları
- Blog yazısı ekleme: `src/content/blog` altında mevcut frontmatter şemasına uyan yeni `.md` veya `.mdx` dosyası oluşturun. Şema `src/content.config.ts` içindedir.
- Görseller: `public/images`; veri kaydındaki yol ve alt metni birlikte güncelleyin. Boyutları bilinen AVIF/WebP dosyaları tercih edin.
- Logo ve kurumsal kimlik: site içindeki DT SVG componenti `src/components/redesign/BrandMark.astro`, favicon ise `public/favicon.svg` üzerinden yönetilir.

Telefon ve WhatsApp değerleri merkezi dosyada değiştirilince header, footer, iletişim araçları ve CTA bağlantıları güncellenir. Vergi dairesi ve numarası gerçek bilgiler netleşene kadar `Belirlenecek` durumundadır; yayından önce kontrol edilmelidir.

## İletişim formu

`functions/api/contact.ts` Cloudflare Pages Function olarak yalnız POST kabul eder; JSON, zorunlu alan, uzunluk, e-posta, KVKK ve honeypot kontrolü yapar. Production ortamında yalnızca Resend e-postayı kabul ettiğinde başarı yanıtı döndürür ve hassas veri loglamaz.

`.env.example` dosyasını yerel kullanım için `.env` olarak kopyalayın. Form varsayılan olarak kapalıdır; alanlar görünür kalır, gönderme butonu pasiftir ve kullanıcı WhatsApp, telefon veya e-posta kanallarına yönlendirilir.

Gerçek gönderimi açmak için Cloudflare Pages ortamında aşağıdaki değişkenlerin tamamını tanımlayın:

```env
PUBLIC_CONTACT_FORM_ENABLED=true
RESEND_API_KEY=re_...
CONTACT_FROM_EMAIL=DincerTech <iletisim@dogrulanmis-domain.example>
CONTACT_TO_EMAIL=alici@example.com
CONTACT_FORM_TEST_MODE=false
CONTACT_FORM_ENVIRONMENT=production
```

`CONTACT_FROM_EMAIL` Resend üzerinde doğrulanmış bir domaine ait olmalıdır. `PUBLIC_CONTACT_FORM_ENABLED` yalnız arayüzdeki butonu etkinleştirir; güvenlik kararı backend tarafından verilir. Üç mail değişkeninden biri eksikse `/api/contact` HTTP 503 döndürür ve hiçbir koşulda başarı mesajı üretmez. Resend isteği başarısız olursa da kullanıcıya başarı gösterilmez. Anahtarları repoya eklemeyin.

E-posta göndermeden yalnız yerel akışı sınamak için aşağıdaki iki değerin birlikte kullanılması gerekir:

```env
PUBLIC_CONTACT_FORM_ENABLED=true
CONTACT_FORM_TEST_MODE=true
CONTACT_FORM_ENVIRONMENT=development
```

Test modu `CONTACT_FORM_ENVIRONMENT=production` olduğunda devre dışıdır. Production ortamında `CONTACT_FORM_TEST_MODE=false` tutulmalıdır. Değişkenler güncellendikten sonra site yeniden build/deploy edilmelidir. Üretimde ayrıca Cloudflare WAF Rate Limiting ile IP tabanlı sınırlandırma eklenmesi önerilir.

## Cloudflare Pages yayınlama

1. Projeyi bir GitHub deposuna yükleyin (`git init`, commit ve uzak depo push).
2. Cloudflare Dashboard’a girin.
3. **Workers & Pages → Create application → Pages** yolunu izleyin.
4. GitHub hesabını ve repository’yi bağlayın.
5. Framework preset olarak **Astro** seçin.
6. Build command: `npm run build`
7. Build output directory: `dist`
8. Root directory: `/`
9. Gerekli environment variables değerlerini Settings bölümüne ekleyin.
10. İlk dağıtım tamamlandıktan sonra **Custom domains** bölümünden `www.dincertech.com` alan adını bağlayın.
11. Cloudflare’ın sunduğu DNS kaydını doğrulayın. Kök domain için yönlendirme veya CNAME flattening kullanın; HTTPS zorlamasını etkinleştirin.

GitHub bağlantısı otomatik deploy sağlar; ana dala her push yeni build başlatır. Build çıktısı `dist` klasörüdür. Pages Functions, repo kökündeki `functions` dizininden otomatik alınır.

## Bakım ve güvenlik

Bağımlılıkları düzenli aralıklarla kontrollü güncelleyin; her güncellemede `check`, `lint` ve `build` çalıştırın. İçerik ve yapılandırmayı sürüm kontrolünde tutun, Cloudflare environment değerlerini ayrıca güvenli biçimde yedekleyin. Form e-posta entegrasyonunda gönderen domain için SPF/DKIM yapılandırın.

## Hukuki uyarı

Yasal sayfalardaki metinler genel bilgilendirme şablonudur ve hukuki danışmanlık değildir. Yayın öncesinde şirketin gerçek faaliyetleri, saklama süreleri, kullanılan sağlayıcılar ve yürürlükteki mevzuat dikkate alınarak yetkin bir hukuk uzmanına inceletilmelidir.
