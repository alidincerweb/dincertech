import type { FAQ } from './faqs';
import type { ArchitectureNode, SolutionIcon } from './solutions';

export type ServiceItem = { icon: SolutionIcon; title: string; description: string };
export type ServiceModule = {
  title: string;
  what: string;
  problem: string;
  audience: string;
  benefit: string;
};
export type ServiceUseCase = { title: string; need: string; approach: string; outcome: string };
export type Comparison = {
  title: string;
  columns: string[];
  rows: Array<{ criterion: string; values: string[] }>;
};
export type ServiceProcess = {
  title: string;
  description: string;
  output: string;
  icon: SolutionIcon;
};
export type ServiceLink = { title: string; description: string; href: string };

export type Service = {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  shortDescription: string;
  description: string[];
  icon: SolutionIcon;
  coverImage: string;
  coverAlt: string;
  trustPoints: string[];
  highlights: ServiceItem[];
  scope: ServiceItem[];
  architecture: {
    title: string;
    description: string;
    nodes: ArchitectureNode[];
    notes: string[];
    outcome: string;
  };
  modules: ServiceModule[];
  benefits: ServiceItem[];
  useCases: ServiceUseCase[];
  process: ServiceProcess[];
  support: ServiceItem[];
  technologies: Array<{ name: string; description: string }>;
  comparison: Comparison;
  mistakes: Array<{ title: string; description: string }>;
  relatedProjectSlugs: string[];
  relatedSolutions: ServiceLink[];
  relatedServices: ServiceLink[];
  relatedBlogs: ServiceLink[];
  faq: FAQ[];
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
  order: number;
};

type Profile = Omit<Service, 'id' | 'coverImage' | 'featured' | 'order'>;
const item = (icon: SolutionIcon, title: string, description: string): ServiceItem => ({
  icon,
  title,
  description,
});
const technology = (name: string, description: string) => ({ name, description });
const link = (title: string, description: string, href: string): ServiceLink => ({
  title,
  description,
  href,
});
const faq = (id: string, question: string, answer: string): FAQ => ({ id, question, answer });

const standardProcess: ServiceProcess[] = [
  {
    icon: 'users',
    title: 'İhtiyaç Analizi',
    description:
      'İş hedefleri, kullanıcı beklentileri, kritik servisler, mevcut sorunlar ve başarı ölçütleri karar vericilerle netleştirilir.',
    output: 'Onaylı ihtiyaç ve öncelik listesi',
  },
  {
    icon: 'activity',
    title: 'Teknik Keşif',
    description:
      'Saha, envanter, kapasite, bağımlılık, güvenlik ve performans ölçümleri alınarak varsayımlar doğrulanır.',
    output: 'Mevcut durum ve risk raporu',
  },
  {
    icon: 'workflow',
    title: 'Projelendirme',
    description:
      'Hedef mimari, ürün ve kapasite seçimi, sorumluluklar, geçiş sırası, geri dönüş planı ve kabul kriterleri hazırlanır.',
    output: 'Teknik tasarım ve uygulama planı',
  },
  {
    icon: 'settings',
    title: 'Kurulum',
    description:
      'Bileşenler kontrollü değişiklik pencerelerinde standart yapılandırmalarla kurulur; mevcut operasyon korunur.',
    output: 'Çalışan ve kayıtlı yapılandırma',
  },
  {
    icon: 'check-circle',
    title: 'Test ve Devreye Alma',
    description:
      'İşlev, performans, güvenlik, kesinti ve geri dönüş senaryoları önceden belirlenen kriterlerle sınanır.',
    output: 'Test ve kullanıcı kabul tutanağı',
  },
  {
    icon: 'file-text',
    title: 'Dokümantasyon ve Destek',
    description:
      'Envanter, erişim, topoloji, bakım prosedürü ve destek sorumlulukları teslim edilerek operasyon takibe alınır.',
    output: 'Teslim paketi ve destek planı',
  },
];

const servicesBase = {
  hosting: '/hizmetler/hosting-web-hizmetleri',
  mail: '/hizmetler/kurumsal-mail',
  erp: '/hizmetler/netsis-erp',
  support: '/hizmetler/teknik-destek',
  camera: '/hizmetler/kamera-sistemleri',
  network: '/hizmetler/network-kablolama',
  server: '/hizmetler/sunucu-sistemleri',
  security: '/hizmetler/firewall-siber-guvenlik',
};
const serviceTitles: Record<keyof typeof servicesBase, string> = {
  hosting: 'Hosting ve Web Hizmetleri',
  mail: 'Kurumsal Mail Hizmetleri',
  erp: 'Netsis ERP Çözümleri',
  support: 'Teknik Destek ve Bakım',
  camera: 'Kamera ve Güvenlik Sistemleri',
  network: 'Network ve Kablolama',
  server: 'Sunucu ve Sistem Çözümleri',
  security: 'Firewall ve Siber Güvenlik',
};
const solutionLink = (slug: string, title: string, description: string) =>
  link(title, description, `/cozumler/${slug}`);
const serviceLink = (key: keyof typeof servicesBase, title: string, description: string) =>
  link(title, description, servicesBase[key]);
const blogLink = (slug: string, title: string) =>
  link(
    title,
    'Karar sürecinde teknik ayrıntıları ve uygulama önerilerini inceleyin.',
    `/blog/${slug}`,
  );

const profiles: Profile[] = [
  {
    slug: 'hosting-web-hizmetleri',
    title: 'Hosting ve Web Hizmetleri',
    shortTitle: 'Web Hizmetleri',
    eyebrow: 'Hızlı, güvenli ve yönetilebilir web altyapısı',
    icon: 'cloud',
    shortDescription:
      'Alan adı, DNS, SSL, hosting, CDN, güvenlik ve yedekleme katmanlarını tek bir yönetilebilir web operasyonunda birleştiriyoruz. Kurumsal sitenizin hızlı açılmasını, güvenli kalmasını ve bir sorun halinde geri döndürülebilmesini sağlıyoruz.',
    description: [
      'Kurumsal web sitesi yalnızca tasarım dosyalarından oluşmaz. Alan adı sahipliği, DNS kayıtları, TLS sertifikası, uygulama sunucusu, içerik dağıtımı, güvenlik güncellemeleri ve yedeklerin aynı yaşam döngüsü içinde yönetilmesi gerekir. Bu halkalardan biri belirsiz kaldığında site erişimi, kurumsal e-posta ve marka güveni birlikte etkilenebilir.',
      'DincerTech mevcut web varlıklarını, trafik profilini, uygulama teknolojisini ve yönetim sorumluluklarını inceler. Kaynaklar gerçek kullanım ve büyüme beklentisine göre boyutlandırılır; DNS ve SSL değişiklikleri geri dönüş planıyla uygulanır. Önbellek, sıkıştırma ve CDN ayarları ölçüm sonuçlarına göre düzenlenirken yönetim paneli ve sunucu erişimleri en az yetkiyle sınırlandırılır.',
      'Yayın sonrasında erişilebilirlik, sertifika süresi, temel performans ve yedek işleri takip edilir. Güncelleme öncesi koruma kopyası alınır, değişiklikler kayıt altına alınır ve geri yükleme belirli aralıklarla doğrulanır. Böylece web varlığı tek seferlik proje değil, güvenilir ve sürdürülebilir bir dijital kanal haline gelir.',
    ],
    coverAlt:
      'Domain, DNS, SSL, CDN, web sunucusu ve yedekleme katmanlarını gösteren hosting mimarisi',
    trustPoints: ['Ölçümlenmiş performans', 'Yönetilen DNS ve SSL', 'Test edilen web yedeği'],
    highlights: [
      item(
        'gauge',
        'Hızlı kullanıcı deneyimi',
        'Sunucu yanıtı, önbellek, sıkıştırma ve CDN katmanları gerçek ölçümlerle iyileştirilir.',
      ),
      item(
        'shield',
        'Güvenli yayın',
        'TLS, erişim sınırları, güncelleme ve web güvenlik kontrolleri birlikte uygulanır.',
      ),
      item(
        'activity',
        'Erişilebilirlik takibi',
        'Site, sertifika ve temel servisler izlenerek kesinti sinyalleri erken görünür kılınır.',
      ),
      item(
        'refresh',
        'Kontrollü geri dönüş',
        'Dosya ve veritabanı kopyaları saklama politikasıyla alınır; geri yükleme yöntemi belgelenir.',
      ),
    ],
    scope: [
      item(
        'cloud',
        'Alan adı yönetimi',
        'Sahiplik, yenileme, transfer kilidi ve yetkili iletişim bilgileri kayıt altına alınır; süresi dolma riski takip edilir.',
      ),
      item(
        'route',
        'DNS yönetimi',
        'Web, e-posta ve doğrulama kayıtları kontrollü değişiklik ve düşük riskli geçiş planıyla yönetilir.',
      ),
      item(
        'server',
        'Web hosting',
        'CPU, bellek, depolama, trafik ve uygulama gereksinimine uygun, izolasyonu sağlanmış barındırma ortamı kurulur.',
      ),
      item(
        'monitor',
        'Kurumsal web sitesi',
        'Hızlı, erişilebilir, mobil uyumlu ve SEO altyapısı doğru statik veya dinamik kurumsal siteler yayınlanır.',
      ),
      item(
        'lock',
        'SSL kurulumu',
        'Sertifika zinciri, HTTPS yönlendirmesi ve güvenli protokol ayarları doğrulanır; yenileme süresi izlenir.',
      ),
      item(
        'cloud',
        'Cloudflare yapılandırması',
        'DNS, proxy, önbellek, güvenlik kuralları ve temel saldırı azaltma ayarları uygulama davranışına göre düzenlenir.',
      ),
      item(
        'settings',
        'Web sitesi bakımı',
        'İçerik, bileşen ve altyapı değişiklikleri öncesi yedek alınarak kontrollü bakım takviminde uygulanır.',
      ),
      item(
        'gauge',
        'Performans optimizasyonu',
        'Sunucu yanıtı, görseller, kod paketleri, fontlar ve önbellek politikaları darboğaz analizine göre iyileştirilir.',
      ),
      item(
        'shield',
        'Güvenlik güncellemeleri',
        'Uygulama, eklenti ve sunucu güncellemeleri uyumluluk testi ve geri dönüş planıyla devreye alınır.',
      ),
      item(
        'archive',
        'Web yedekleme',
        'Dosya ve veritabanı tutarlı kopyaları ayrı ortamda saklanır; seçili geri yükleme denemeleri yapılır.',
      ),
      item(
        'network',
        'CDN yönetimi',
        'Statik içerik kullanıcıya yakın noktalardan sunularak gecikme ve kaynak sunucu yükü azaltılır.',
      ),
      item(
        'activity',
        'Uptime takibi',
        'HTTP yanıtı, sertifika, DNS ve kritik sayfa kontrolleri eşik ve bildirim kurallarıyla izlenir.',
      ),
    ],
    architecture: {
      title: 'Ziyaretçiden güvenli ve hızlı web yayınına',
      description:
        'Ziyaretçi isteği DNS ve CDN katmanında karşılanır, TLS ile şifrelenir ve güvenlik kontrollerinden sonra web sunucusuna ulaşır. Yönetim ve yedekleme akışları kullanıcı trafiğinden ayrılır.',
      nodes: [
        { icon: 'users', label: 'Ziyaretçi', detail: 'Mobil · masaüstü' },
        { icon: 'route', label: 'Domain & DNS', detail: 'Yönlendirme · doğrulama' },
        { icon: 'cloud', label: 'CDN & güvenlik', detail: 'Cache · TLS · filtre' },
        { icon: 'server', label: 'Web sunucusu', detail: 'Uygulama · veritabanı' },
        { icon: 'archive', label: 'Yedek & izleme', detail: 'Kopya · uptime' },
      ],
      notes: [
        'DNS değişiklikleri kayıtlı ve geri alınabilir yürütülür.',
        'Yönetim erişimi kullanıcı trafiğinden ayrılır.',
        'Önbellek ayarı içerik türüne göre uygulanır.',
      ],
      outcome: 'Hız, erişilebilirlik, güvenlik ve geri dönüş tek web operasyonunda yönetilir.',
    },
    modules: [
      {
        title: 'Alan Adı ve DNS',
        what: 'Alan adı yaşam döngüsü ile servis kayıtlarının merkezi yönetimidir.',
        problem: 'Dağınık hesaplar ve yanlış kayıtların erişimi kesmesini önler.',
        audience: 'Birden fazla web ve e-posta alanı yöneten işletmeler için uygundur.',
        benefit: 'Sahiplik, yenileme ve değişiklik görünürlüğü sağlar.',
      },
      {
        title: 'Yönetilen Hosting',
        what: 'Uygulamaya uygun kaynak, güvenlik ve bakım kapsamıdır.',
        problem: 'Paylaşımlı ortamdaki performans ve sorumluluk belirsizliğini azaltır.',
        audience: 'Kurumsal sitesi iş üretme veya iletişim için kritik işletmelere uygundur.',
        benefit: 'Öngörülebilir performans ve tek teknik temas noktası sunar.',
      },
      {
        title: 'CDN ve Performans',
        what: 'İçerik dağıtımı, önbellek ve optimizasyon katmanıdır.',
        problem: 'Uzak kullanıcı gecikmesi ve kaynak sunucu yükünü azaltır.',
        audience: 'Farklı bölgelerden trafik alan veya görsel içeriği yoğun siteler içindir.',
        benefit: 'Daha hızlı sayfa açılışı ve daha dengeli kaynak kullanımı sağlar.',
      },
      {
        title: 'Web Güvenliği',
        what: 'TLS, erişim, güncelleme ve trafik koruma kontrolleridir.',
        problem:
          'Bilinen açıklık, kötü niyetli istek ve ele geçirilmiş yönetim hesabı riskini sınırlar.',
        audience: 'Müşteri verisi, form veya yönetim paneli bulunan tüm siteler içindir.',
        benefit: 'Saldırı yüzeyini ve itibar kaybı riskini azaltır.',
      },
      {
        title: 'Bakım ve İçerik',
        what: 'Planlı teknik güncelleme ve küçük yayın değişiklikleridir.',
        problem: 'Kontrolsüz değişikliklerin siteyi bozmasını ve bileşenlerin eskimesini önler.',
        audience: 'Düzenli içeriği değişen fakat iç web ekibi olmayan firmalara uygundur.',
        benefit: 'Güncel, tutarlı ve desteklenebilir yayın sağlar.',
      },
      {
        title: 'Yedek ve İzleme',
        what: 'Kopya, geri yükleme ve erişilebilirlik kontrolüdür.',
        problem: 'Kesintinin geç fark edilmesini ve kullanılmayan yedeklere güvenilmesini önler.',
        audience: 'Web sitesi kesintisinin satış veya güven kaybı oluşturduğu işletmeler içindir.',
        benefit: 'Olaylara hızlı müdahale ve doğrulanmış geri dönüş sunar.',
      },
    ],
    benefits: [
      item(
        'gauge',
        'Daha hızlı açılış',
        'Ölçüme dayalı optimizasyon ziyaretçi deneyimini ve tarama verimliliğini geliştirir.',
      ),
      item(
        'activity',
        'Daha az kesinti',
        'Servis ve sertifika takibi sorun kullanıcıya ulaşmadan müdahale fırsatı yaratır.',
      ),
      item(
        'shield',
        'Azalan saldırı yüzeyi',
        'Güncelleme, erişim ve trafik kontrolleri yaygın web risklerini sınırlar.',
      ),
      item(
        'bar-chart',
        'Kontrollü maliyet',
        'Kaynak kullanımı görünür olduğundan kapasite gerçek ihtiyaçla büyütülür.',
      ),
      item(
        'refresh',
        'Güvenli değişiklik',
        'Yedek ve geri dönüş planı yayın güncellemelerinin operasyon riskini azaltır.',
      ),
      item(
        'file-text',
        'Net sorumluluk',
        'Domain, DNS, hosting ve bakım sahipliği kayıt altına alınır.',
      ),
      item(
        'users',
        'Tutarlı marka deneyimi',
        'Mobil, masaüstü ve farklı ağlarda kararlı yayın güven oluşturur.',
      ),
      item(
        'headphones',
        'Tek temas noktası',
        'Alan adı, sunucu ve uygulama sorunları farklı tedarikçiler arasında kaybolmaz.',
      ),
    ],
    useCases: [
      {
        title: 'Yeni kurumsal web sitesi yayını',
        need: 'Yeni marka sitesi hızlı, güvenli ve ölçülebilir biçimde canlıya alınmalıdır.',
        approach:
          'Domain, DNS, SSL, hosting, CDN, analitik ve yedekleme aynı yayın kontrol listesiyle kurulur.',
        outcome: 'İlk günden izlenen, mobil uyumlu ve geri döndürülebilir kurumsal kanal oluşur.',
      },
      {
        title: 'Yavaş sitenin iyileştirilmesi',
        need: 'Sayfa geç açılıyor ve kullanıcılar form tamamlamadan ayrılıyor.',
        approach:
          'Sunucu yanıtı, ağ, görsel, font, JavaScript ve önbellek metrikleri ayrı ayrı ölçülür.',
        outcome: 'Darboğaza yönelik değişikliklerle gereksiz altyapı yatırımından kaçınılır.',
      },
      {
        title: 'Hosting taşıma',
        need: 'Mevcut sağlayıcı performans veya destek beklentisini karşılamıyor.',
        approach:
          'Dosya, veritabanı, DNS, sertifika ve e-posta bağımlılıkları pilot kopyada doğrulanır; düşük kesintili geçiş yapılır.',
        outcome: 'İçerik ve adres yapısı korunarak yönetilebilir yeni ortama geçilir.',
      },
      {
        title: 'Çok alan adlı yapı',
        need: 'Farklı markaların domain ve sertifika yenilemeleri dağınık hesaplarda tutuluyor.',
        approach:
          'Varlıklar envantere alınır; sahiplik, yenileme, DNS ve yönetici erişimleri standartlaştırılır.',
        outcome: 'Süresi dolma ve yetkisiz değişiklik riski azalır.',
      },
      {
        title: 'Kampanya trafik artışı',
        need: 'Dönemsel trafik artışında kaynak sunucu yavaşlıyor.',
        approach:
          'CDN, önbellek, statik içerik optimizasyonu ve kapasite eşikleri kampanya öncesi test edilir.',
        outcome: 'Yoğunluk daha dengeli karşılanır ve ziyaretçi deneyimi korunur.',
      },
    ],
    process: standardProcess,
    support: [
      item(
        'activity',
        'Uptime ve sertifika izleme',
        'Erişim, kritik sayfa ve sertifika süresi belirlenen eşiklerle kontrol edilir.',
      ),
      item(
        'settings',
        'Planlı bakım',
        'Uygulama ve altyapı güncellemeleri test ve yedek sonrasında uygulanır.',
      ),
      item(
        'archive',
        'Yedek kontrolü',
        'Dosya ve veritabanı iş sonuçları izlenir, örnek geri yükleme doğrulanır.',
      ),
      item(
        'headphones',
        'Arıza müdahalesi',
        'DNS, sunucu, uygulama ve CDN katmanı birlikte incelenerek kaynak hızla ayrıştırılır.',
      ),
      item(
        'bar-chart',
        'Performans raporu',
        'Temel web metrikleri ve kaynak eğilimleri iyileştirme önerileriyle paylaşılır.',
      ),
      item(
        'shield',
        'Güvenlik takibi',
        'Erişim, güncelleme ve olağandışı trafik bulguları düzenli gözden geçirilir.',
      ),
    ],
    technologies: [
      technology('DNSSEC & DNS', 'Güvenilir ad çözümleme ve kontrollü kayıt yönetimi'),
      technology('SSL / TLS', 'Şifreli web trafiği ve doğru sertifika zinciri'),
      technology('CDN & Cache', 'Dağıtık içerik sunumu ve kaynak yükü azaltma'),
      technology('HTTP/2 & HTTP/3', 'Modern bağlantı ve aktarım protokolleri'),
      technology('Cloudflare', 'Desteklenen yapılarda DNS, CDN ve trafik koruması'),
      technology('WebP & AVIF', 'Modern ve verimli görsel sunumu'),
      technology('Core Web Vitals', 'Kullanıcı odaklı performans ölçümü'),
      technology('3-2-1 Backup', 'Web verisi için ayrı ortam ve konum kopyaları'),
    ],
    comparison: {
      title: 'Yayın altyapısı seçenekleri',
      columns: ['Paylaşımlı Hosting', 'Yönetilen VPS', 'Statik / Edge Yayın'],
      rows: [
        {
          criterion: 'Uygun kullanım',
          values: [
            'Düşük trafikli standart siteler',
            'Özel uygulama ve kontrol ihtiyacı',
            'Kurumsal tanıtım ve içerik siteleri',
          ],
        },
        {
          criterion: 'Kaynak kontrolü',
          values: ['Sınırlı', 'Yüksek', 'Platform tarafından ölçeklenir'],
        },
        {
          criterion: 'Bakım sorumluluğu',
          values: [
            'Sağlayıcı ağırlıklı',
            'Yönetim kapsamına bağlı',
            'Uygulama ve yayın akışı odaklı',
          ],
        },
        {
          criterion: 'Performans',
          values: [
            'Komşu kullanımdan etkilenebilir',
            'Doğru boyutlandırmayla öngörülebilir',
            'CDN üzerinde çok hızlı',
          ],
        },
        {
          criterion: 'Dinamik özellikler',
          values: ['Geniş destek', 'Tam kontrol', 'Harici servis veya function gerekir'],
        },
      ],
    },
    mistakes: [
      {
        title: 'Domain sahipliğinin belirsiz olması',
        description:
          'Alan adının eski çalışan veya tedarikçi hesabında kalması yenileme ve transfer riskidir.',
      },
      {
        title: 'Yedeksiz güncelleme',
        description:
          'Uyumluluğu test edilmeden yapılan tema, eklenti veya sunucu güncellemesi siteyi erişilemez bırakabilir.',
      },
      {
        title: 'Her içeriğe aynı cache kuralı',
        description:
          'Dinamik ve kişisel içeriklerin yanlış önbelleğe alınması güncellik ve gizlilik problemi doğurabilir.',
      },
      {
        title: 'Yalnızca ana sayfayı izlemek',
        description:
          'Form, giriş, ödeme veya kritik alt sayfa bozulurken ana sayfa çalışıyor görünebilir.',
      },
      {
        title: 'Sertifika yenilemeyi takip etmemek',
        description: 'Süresi dolan sertifika tarayıcı uyarısına ve güven kaybına neden olur.',
      },
    ],
    relatedProjectSlugs: ['microsoft-365-gecis', 'kurumsal-yedekleme'],
    relatedSolutions: [
      solutionLink(
        'bulut',
        'Bulut Çözümleri',
        'Web ve uygulama iş yükleri için güvenli hibrit kaynaklar.',
      ),
      solutionLink(
        'siber-guvenlik',
        'Siber Güvenlik Çözümleri',
        'Web varlıklarını kimlik, ağ ve veri katmanında koruyun.',
      ),
      solutionLink(
        'yedekleme-felaket-kurtarma',
        'Yedekleme ve Felaket Kurtarma',
        'Kritik dijital varlıklar için doğrulanmış geri dönüş planı.',
      ),
    ],
    relatedServices: [
      serviceLink('mail', 'Kurumsal Mail', 'Alan adınıza bağlı güvenli e-posta operasyonu.'),
      serviceLink(
        'security',
        'Firewall ve Siber Güvenlik',
        'Web ve yönetim erişimlerini katmanlı koruma.',
      ),
      serviceLink('support', 'Teknik Destek', 'Web altyapısı için planlı bakım ve müdahale.'),
    ],
    relatedBlogs: [
      blogLink('kurumsal-mail-hosting-rehberi', 'Kurumsal Mail Hosting Rehberi'),
      blogLink('bulut-yedekleme-avantajlari', 'Bulut Yedekleme Avantajları'),
    ],
    faq: [
      faq(
        'hosting-secim',
        'Hosting seçimi nasıl yapılır?',
        'Uygulama teknolojisi, trafik, depolama, veritabanı, yönetim ihtiyacı ve büyüme beklentisi ölçülür. Paylaşımlı, VPS, yönetilen veya statik edge yayın seçenekleri maliyet kadar güvenlik ve operasyon sorumluluğuyla karşılaştırılır.',
      ),
      faq(
        'dns-tasima',
        'DNS değişikliğinde site kesilir mi?',
        'TTL önceden düşürülür, yeni kayıtlar doğrulanır ve eski ortam geçiş süresince korunursa kesinti çok azaltılabilir. Web, e-posta ve doğrulama kayıtları birlikte kontrol edilmelidir.',
      ),
      faq(
        'ssl',
        'SSL sertifikası neden gereklidir?',
        'TLS kullanıcı ile site arasındaki trafiği şifreler ve alan adı doğrulaması sağlar. Form, oturum ve yönetim bilgilerinin açık aktarılmasını önler; modern tarayıcı ve arama motorları için temel gereksinimdir.',
      ),
      faq(
        'cloudflare',
        'Cloudflare her site için gerekli midir?',
        'Her site için zorunlu değildir. Trafik, hedef bölge, güvenlik ve önbellek ihtiyacına göre fayda sağlar. Yanlış proxy veya cache ayarı uygulama davranışını bozabileceği için kontrollü yapılandırılmalıdır.',
      ),
      faq(
        'web-yedek',
        'Web sitesi ne sıklıkla yedeklenmelidir?',
        'İçerik ve işlem değişim hızına göre belirlenir. Sık güncellenen veya form verisi tutan siteler daha kısa RPO ister; dosya ve veritabanı aynı tutarlı noktada, ayrı ortamda saklanmalıdır.',
      ),
      faq(
        'seo-tasima',
        'Hosting taşıma SEO’yu etkiler mi?',
        'URL, içerik, yönlendirme, robots, sitemap ve sunucu yanıtları korunursa olumsuz etki sınırlandırılır. Taşıma öncesi tarama, sonrası 404 ve yönlendirme kontrolü yapılmalıdır.',
      ),
      faq(
        'bakim',
        'Web sitesi bakım hizmeti neleri kapsar?',
        'Kapsama göre güncelleme, yedek, uptime, sertifika, performans, güvenlik kontrolü ve küçük teknik düzenlemeleri içerir. Yeni özellik ve kapsamlı tasarım geliştirmeleri ayrıca planlanır.',
      ),
      faq(
        'mail-dns',
        'Web sitesi taşıması e-postayı etkiler mi?',
        'DNS bölgesi eksiksiz taşınmazsa etkileyebilir. MX, SPF, DKIM, DMARC ve otomatik yapılandırma kayıtları korunmalı; web ve mail geçişleri ayrı doğrulanmalıdır.',
      ),
    ],
    seoTitle: 'Hosting ve Web Hizmetleri İzmir | DincerTech',
    seoDescription:
      'İzmir hosting ve web hizmetleri: domain, DNS, SSL, CDN, Cloudflare, performans, güvenlik, web yedekleme, bakım ve uptime takibi.',
  },
  {
    slug: 'kurumsal-mail',
    title: 'Kurumsal Mail Hizmetleri',
    shortTitle: 'Kurumsal Mail',
    eyebrow: 'Güvenli ve kesintisiz kurumsal iletişim',
    icon: 'mail',
    shortDescription:
      'Microsoft 365, Exchange Online ve Google Workspace ortamlarında e-posta geçişi, kimlik doğrulama, güvenlik, arşivleme ve kullanıcı yönetimini uçtan uca gerçekleştiriyoruz. İletişiminizi veri kaybı ve sahte gönderici risklerine karşı planlıyoruz.',
    description: [
      'Kurumsal e-posta, şirketin kimliği ve en yoğun kullanılan iş süreçlerinden biridir. Posta kutusu lisansı tek başına güvenli iletişim sağlamaz; alan adı doğrulaması, kullanıcı yaşam döngüsü, çok faktörlü erişim, cihaz kurulumu, saklama ve bağımsız yedekleme birlikte ele alınmalıdır.',
      'DincerTech mevcut kutuları, boyutları, takvim ve kişi verilerini, dağıtım gruplarını, uygulama gönderimlerini ve DNS kayıtlarını analiz eder. Geçiş dalgaları, son eşitleme, kullanıcı iletişimi ve geri dönüş adımları planlanır. SPF, DKIM ve DMARC kayıtları gerçek gönderim kaynakları doğrulandıktan sonra kademeli sıkılaştırılır.',
      'Canlı kullanımda lisans, hesap, ortak posta kutusu, spam olayı ve teslimat sorunları kayıtlı süreçle yönetilir. Ayrılan çalışan erişimleri kapatılır, gerekli iş verisi korunur ve kritik yönetici işlemleri ayrı hesaplarla yürütülür. Böylece e-posta sistemi yalnızca çalışan değil, yönetilebilir ve denetlenebilir bir iletişim platformuna dönüşür.',
    ],
    coverAlt:
      'Kurumsal e-posta akışı, DNS doğrulaması, spam filtresi, posta kutusu ve arşivleme mimarisi',
    trustPoints: ['Kayıpsız geçiş planı', 'SPF, DKIM ve DMARC', 'MFA ve rol bazlı yönetim'],
    highlights: [
      item(
        'mail',
        'Güvenilir teslimat',
        'Doğru DNS doğrulaması ve gönderim itibarı ile meşru iletilerin hedefe ulaşması desteklenir.',
      ),
      item(
        'shield',
        'Kimlik avı direnci',
        'MFA, spam filtreleme ve alan adı koruması hesap ele geçirme ve taklit riskini azaltır.',
      ),
      item(
        'users',
        'Kolay kullanıcı yönetimi',
        'Hesap, lisans, grup ve ortak kutular görev değişikliklerine göre merkezi yönetilir.',
      ),
      item(
        'archive',
        'Korunan iş verisi',
        'Saklama, arşivleme ve bağımsız yedek seçenekleri silinme ve operasyon ihtiyaçlarına göre düzenlenir.',
      ),
    ],
    scope: [
      'Microsoft 365',
      'Exchange Online',
      'Google Workspace',
      'Mail taşıma',
      'Outlook kurulumu',
      'Mobil cihaz kurulumu',
      'SPF',
      'DKIM',
      'DMARC',
      'Spam koruması',
      'Mail arşivleme',
      'Kullanıcı yönetimi',
      'Ortak posta kutuları',
      'Dağıtım grupları',
    ].map((title, i) =>
      item(
        (
          [
            'cloud',
            'mail',
            'blocks',
            'route',
            'monitor',
            'users',
            'shield',
            'key',
            'lock',
            'shield',
            'archive',
            'users',
            'mail',
            'users',
          ] as SolutionIcon[]
        )[i],
        title,
        `${title} bileşeni mevcut kullanıcı, alan adı, güvenlik ve veri saklama gereksinimleriyle uyumlu biçimde yapılandırılır. Değişiklikler kullanıcı iletişimi, doğrulama ve kayıt adımlarıyla kontrollü yürütülür.`,
      ),
    ),
    architecture: {
      title: 'Gönderenden doğrulanmış kullanıcı posta kutusuna',
      description:
        'Gönderen alan adı DNS politikalarıyla doğrulanır; ileti spam ve zararlı içerik kontrollerinden geçerek posta kutusuna ulaşır. Kullanıcı erişimi güçlü kimlikle korunur, saklama ve yedekleme ayrı katmanda yürür.',
      nodes: [
        { icon: 'mail', label: 'Gönderen', detail: 'SMTP · alan adı' },
        { icon: 'shield', label: 'DNS doğrulama', detail: 'SPF · DKIM · DMARC' },
        { icon: 'lock', label: 'Spam filtresi', detail: 'İtibar · içerik' },
        { icon: 'cloud', label: 'Mail platformu', detail: 'Kutu · takvim · grup' },
        { icon: 'archive', label: 'Arşiv & yedek', detail: 'Saklama · geri alma' },
      ],
      notes: [
        'Uygulama ve cihaz gönderimleri envantere alınır.',
        'MFA ve ayrı yönetici hesabı uygulanır.',
        'Taşıma sonrası teslimat ve veri sayımı doğrulanır.',
      ],
      outcome: 'Kurumsal iletişim doğrulanmış, korunan ve merkezi yönetilen bir hizmete dönüşür.',
    },
    modules: [
      {
        title: 'Platform ve Lisanslama',
        what: 'Kullanıcı ihtiyacına uygun hizmet ve lisans seçimidir.',
        problem: 'Eksik özellik veya gereksiz lisans maliyetini önler.',
        audience: 'Yeni kurulum veya platform yenileme yapan işletmeler içindir.',
        benefit: 'Doğru özellik seti ve öngörülebilir maliyet sağlar.',
      },
      {
        title: 'Mail Migrasyonu',
        what: 'Posta, takvim ve kişi verisinin kontrollü taşınmasıdır.',
        problem: 'Veri kaybı ve uzun kullanıcı kesintisini azaltır.',
        audience: 'Sunucu veya sağlayıcı değiştiren kurumlar içindir.',
        benefit: 'Aşamalı ve doğrulanmış geçiş sunar.',
      },
      {
        title: 'Kimlik ve Erişim',
        what: 'MFA, rol ve kullanıcı yaşam döngüsü yönetimidir.',
        problem: 'Çalınan parola ve unutulan hesap riskini sınırlar.',
        audience: 'Uzaktan veya mobil çalışan tüm ekipler içindir.',
        benefit: 'Güvenli ve izlenebilir erişim sağlar.',
      },
      {
        title: 'Alan Adı Güvenliği',
        what: 'SPF, DKIM ve DMARC doğrulamasıdır.',
        problem: 'Sahte gönderici ve teslimat sorunlarını azaltır.',
        audience: 'Marka alan adıyla e-posta gönderen herkes içindir.',
        benefit: 'Alan adı itibarı ve alıcı güvenini geliştirir.',
      },
      {
        title: 'Arşiv ve Saklama',
        what: 'İletilerin politika süresince aranabilir korunmasıdır.',
        problem: 'Kullanıcı silme ve denetim ihtiyacını yönetir.',
        audience: 'Geçmiş yazışmayı kanıtlaması gereken işletmelere uygundur.',
        benefit: 'Merkezi ve tutarlı bilgi saklama sunar.',
      },
      {
        title: 'Bağımsız Yedekleme',
        what: 'Platformdan ayrı posta ve dosya kopyasıdır.',
        problem: 'Yanlış silme ve hesap olaylarında yerleşik sınırları aşar.',
        audience: 'Kritik iletişim verisi bulunan kurumlar içindir.',
        benefit: 'Seçili kullanıcı ve öğe bazlı geri dönüş sağlar.',
      },
    ],
    benefits: [
      item(
        'mail',
        'Kesintisiz iletişim',
        'Planlı geçiş ve servis izleme kullanıcıların iş akışını korur.',
      ),
      item(
        'shield',
        'Azalan sahtecilik',
        'Alan adı doğrulaması marka adına gönderilen sahte iletileri sınırlar.',
      ),
      item('key', 'Güçlü hesap güvenliği', 'MFA ve en az yetki parola kaynaklı riski azaltır.'),
      item(
        'users',
        'Merkezi kullanıcı işlemi',
        'İşe giriş, görev değişimi ve ayrılış adımları tutarlı yürütülür.',
      ),
      item(
        'archive',
        'Geri alınabilir veri',
        'Saklama ve yedek politikaları yanlış silmenin etkisini azaltır.',
      ),
      item('bar-chart', 'Lisans görünürlüğü', 'Atıl ve eksik lisanslar düzenli gözden geçirilir.'),
      item(
        'headphones',
        'Hızlı teslimat teşhisi',
        'İleti izleme ve DNS kayıtları sorunun kaynağını gösterir.',
      ),
      item(
        'file-text',
        'Denetlenebilir politika',
        'Paylaşım, saklama ve yönetici işlemleri kayıtlı hale gelir.',
      ),
    ],
    useCases: [
      {
        title: 'Eski mail sunucusundan geçiş',
        need: 'Bakımı zor ve kapasitesi sınırlı yerel sistem yenilenmelidir.',
        approach:
          'Kutu boyutu, adres, grup ve uygulama gönderimleri analiz edilip pilot kullanıcılarla eşitlenir.',
        outcome: 'Kısa kesintiyle modern ve yönetilen platforma geçilir.',
      },
      {
        title: 'Alan adı sahteciliğini azaltma',
        need: 'Şirket adına sahte fatura ve parola iletileri gönderilmektedir.',
        approach:
          'Gönderim kaynakları envantere alınır; SPF, DKIM ve DMARC izleme modundan korumaya geçirilir.',
        outcome: 'Yetkisiz gönderimler alıcı sistemlerde daha güvenilir biçimde reddedilir.',
      },
      {
        title: 'Ortak ekip posta kutusu',
        need: 'Satış veya destek iletileri kişisel kutularda kaybolmaktadır.',
        approach: 'Ortak kutu, yetki, gönderme kimliği ve sorumluluk düzeni kurulur.',
        outcome: 'Ekip iletişimi kişiye bağımlı olmadan izlenebilir hale gelir.',
      },
      {
        title: 'Mobil ve uzaktan çalışma',
        need: 'Çalışanlar farklı cihazlardan güvenli posta erişimi ister.',
        approach: 'MFA, cihaz politikası, koşullu erişim ve doğru istemci kurulumu uygulanır.',
        outcome: 'Kullanım kolaylığı korunurken hesap riski azaltılır.',
      },
      {
        title: 'Yanlış silinen veriyi geri alma',
        need: 'Yerleşik silinmiş öğe süresini aşan kritik ileti bulunmalıdır.',
        approach:
          'Bağımsız yedekte kullanıcı, tarih ve içerik bazlı arama yapılarak kontrollü geri yükleme uygulanır.',
        outcome: 'İş verisi hedef kutuya veya ayrı inceleme alanına geri döner.',
      },
    ],
    process: standardProcess,
    support: [
      item(
        'users',
        'Kullanıcı ve lisans yönetimi',
        'Hesap açma, kapatma, rol ve lisans değişiklikleri kayıtlı yürütülür.',
      ),
      item(
        'headphones',
        'Teslimat desteği',
        'Geciken veya reddedilen iletiler izleme, DNS ve itibar verileriyle incelenir.',
      ),
      item(
        'shield',
        'Güvenlik takibi',
        'Şüpheli giriş, spam, yönlendirme ve yönetici değişiklikleri gözden geçirilir.',
      ),
      item(
        'monitor',
        'Outlook ve cihaz desteği',
        'Profil, kimlik, senkronizasyon ve mobil istemci sorunları çözülür.',
      ),
      item(
        'archive',
        'Yedek kontrolü',
        'Kopya işleri, saklama ve örnek geri yükleme sonuçları izlenir.',
      ),
      item(
        'file-text',
        'Dönemsel raporlama',
        'Lisans, hesap, güvenlik ve destek eğilimleri yönetime sunulur.',
      ),
    ],
    technologies: [
      technology('Microsoft 365', 'Bulut üretkenlik ve e-posta hizmetleri'),
      technology('Exchange Online', 'Kurumsal posta, takvim ve ortak kutular'),
      technology('Google Workspace', 'Bulut posta ve iş birliği platformu'),
      technology('SPF', 'Yetkili gönderim kaynaklarının ilanı'),
      technology('DKIM', 'İleti bütünlüğü ve alan adı imzası'),
      technology('DMARC', 'Doğrulama politikası ve raporlama'),
      technology('SMTP & IMAP', 'Standart ileti aktarım ve erişim protokolleri'),
      technology('MFA & SSO', 'Güçlü ve merkezi kullanıcı doğrulaması'),
    ],
    comparison: {
      title: 'Kurumsal e-posta platformları',
      columns: ['Microsoft 365', 'Google Workspace', 'Yerel Mail Sunucusu'],
      rows: [
        {
          criterion: 'Yönetim modeli',
          values: [
            'Bulut, merkezi yönetim',
            'Bulut, merkezi yönetim',
            'Donanım ve yazılım kurum sorumluluğunda',
          ],
        },
        {
          criterion: 'Masaüstü ekosistemi',
          values: [
            'Outlook ve Office ile güçlü bütünleşme',
            'Tarayıcı ve Google uygulamaları odaklı',
            'İstemci ve sürüme bağlı',
          ],
        },
        {
          criterion: 'Kapasite büyütme',
          values: ['Lisans bazlı', 'Lisans bazlı', 'Donanım ve depolama yatırımı'],
        },
        {
          criterion: 'Süreklilik',
          values: ['Dağıtık platform', 'Dağıtık platform', 'Yerel mimari ve yedekliliğe bağlı'],
        },
        {
          criterion: 'Uygun kullanım',
          values: [
            'Microsoft odaklı işletmeler',
            'Web tabanlı iş birliği ekipleri',
            'Özel yerel kontrol gereksinimleri',
          ],
        },
      ],
    },
    mistakes: [
      {
        title: 'SPF, DKIM ve DMARC eksikliği',
        description:
          'Alıcı sistemlerin alan adını doğrulamasını zorlaştırır ve sahte gönderim riskini artırır.',
      },
      {
        title: 'MFA kullanmamak',
        description:
          'Çalınan tek parolanın posta, kişi ve iş yazışmalarına erişim sağlamasına neden olabilir.',
      },
      {
        title: 'Ortak parola paylaşmak',
        description: 'Kimin işlem yaptığı bilinmez ve görev değişiminde erişim kontrolü kaybolur.',
      },
      {
        title: 'Uygulama gönderimlerini unutmak',
        description: 'Geçiş sonrası yazıcı, ERP veya web formu iletileri reddedilebilir.',
      },
      {
        title: 'Bulut platformunu yedek sanmak',
        description:
          'Senkronizasyon ve kısa saklama, bağımsız uzun süreli geri dönüş gereksinimini karşılamayabilir.',
      },
    ],
    relatedProjectSlugs: ['microsoft-365-gecis', 'kurumsal-yedekleme'],
    relatedSolutions: [
      solutionLink(
        'bulut',
        'Bulut Çözümleri',
        'Kimlik ve iş birliği servislerini hibrit bulut mimarisinde yönetin.',
      ),
      solutionLink(
        'siber-guvenlik',
        'Siber Güvenlik Çözümleri',
        'E-posta, kimlik ve uç noktayı katmanlı koruyun.',
      ),
      solutionLink(
        'yedekleme-felaket-kurtarma',
        'Yedekleme Çözümleri',
        'Bulut posta ve dosya verisi için bağımsız geri dönüş.',
      ),
    ],
    relatedServices: [
      serviceLink(
        'hosting',
        'Hosting ve Web',
        'Alan adı ve DNS servislerinin bütünleşik yönetimi.',
      ),
      serviceLink(
        'security',
        'Firewall ve Siber Güvenlik',
        'Kimlik, ağ ve cihaz koruma kontrolleri.',
      ),
      serviceLink('support', 'Teknik Destek', 'Kullanıcı ve istemci sorunları için hızlı destek.'),
    ],
    relatedBlogs: [
      blogLink('microsoft-365-kurulumu', 'Microsoft 365 Kurulumu Nasıl Yapılır?'),
      blogLink('microsoft-365-backup-gerekli-mi', 'Microsoft 365 Backup Gerekli mi?'),
      blogLink('kurumsal-mail-hosting-rehberi', 'Kurumsal Mail Hosting Rehberi'),
    ],
    faq: [
      faq(
        'mail-tasima',
        'Mail taşıma sırasında veri kaybı olur mu?',
        'Kaynak kutular önceden analiz edilir, ilk eşitleme ve son fark kopyası yapılır, öğe sayıları doğrulanırsa risk önemli ölçüde azaltılır. Kritik geçişlerde eski sistem belirli süre salt okunur erişimde tutulabilir.',
      ),
      faq(
        'spf-dkim-dmarc',
        'SPF, DKIM ve DMARC nedir?',
        'SPF yetkili gönderim kaynaklarını belirtir, DKIM iletiyi alan adıyla imzalar, DMARC ise doğrulama başarısızlığında uygulanacak politikayı ve raporlamayı tanımlar. Üçü birlikte alan adı taklidini azaltır.',
      ),
      faq(
        'm365-yedek',
        'Microsoft 365 yedekleme gerekli mi?',
        'Platform sürekliliği kullanıcı silmesi, kötü niyetli işlem veya uzun saklama ihtiyacını her durumda karşılamaz. Kritik posta ve dosyalar için bağımsız, aranabilir ve test edilen yedek önerilir.',
      ),
      faq(
        'ortak-kutu',
        'Ortak posta kutusu nedir?',
        'Bir ekip adresinin birden fazla yetkili kullanıcı tarafından ayrı parola paylaşmadan yönetilmesini sağlar. Gönderme ve okuma yetkileri kişi bazında verilir.',
      ),
      faq(
        'arsiv',
        'Mail arşivleme nasıl yapılır?',
        'Saklama süresi, arama, kullanıcı erişimi ve yasal gereksinim belirlenir. Platform içi arşiv veya bağımsız arşiv çözümü değiştirilemezlik ve geri alma ihtiyacına göre seçilir.',
      ),
      faq(
        'outlook',
        'Outlook kurulumu hizmete dahil mi?',
        'Kapsama göre profil kurulumu, otomatik yapılandırma, eski veri dosyası kontrolü, imza ve temel istemci ayarları dahil edilebilir. Kullanıcı ve cihaz sayısı keşifte belirlenir.',
      ),
      faq(
        'mobil',
        'Mobil cihaz kurulumu yapılır mı?',
        'Evet. Desteklenen iOS ve Android cihazlarda kurumsal uygulama, hesap ve güvenlik ayarları yapılabilir. Kişisel cihaz politikası ve veri silme yetkisi önceden açıklanır.',
      ),
      faq(
        'spam',
        'Spam e-postalar nasıl azaltılır?',
        'Alan adı doğrulaması, bağlantı ve ek analizi, gönderici itibarı, kullanıcı bildirim süreci ve güvenli istemci davranışı birlikte uygulanır. Aşırı agresif filtre meşru iletileri engelleyebileceği için ölçülü ayar gerekir.',
      ),
    ],
    seoTitle: 'Kurumsal Mail Hizmetleri İzmir | Microsoft 365',
    seoDescription:
      'İzmir kurumsal mail: Microsoft 365, Exchange Online, Google Workspace, mail taşıma, SPF, DKIM, DMARC, Outlook, mobil kurulum, arşiv ve yedekleme.',
  },
];

// Yoğun teknik içeriği ortak bir kalite standardıyla üreten kalan hizmet profilleri.
type Compact = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  icon: SolutionIcon;
  summary: string;
  nouns: string[];
  tech: string[];
  projects: string[];
  solutions: Array<[string, string]>;
  peers: Array<keyof typeof servicesBase>;
  blogs: string[];
  seo: string;
  local: string;
};
const compactProfiles: Compact[] = [
  {
    slug: 'netsis-erp',
    title: 'Netsis ERP Çözümleri',
    shortTitle: 'Netsis ERP',
    eyebrow: 'Performanslı ve sürdürülebilir ERP operasyonu',
    icon: 'database',
    summary:
      'Netsis ERP, SQL Server, istemci, kullanıcı, yetki, raporlama, yedekleme ve güncelleme katmanlarını tek teknik operasyon olarak yönetiyoruz.',
    nouns: [
      'Netsis kurulumu',
      'SQL Server',
      'İstemci kurulumu',
      'Kullanıcı yönetimi',
      'Yetkilendirme',
      'Yedekleme',
      'Güncelleme',
      'Veritabanı bakımı',
      'Raporlama',
      'Sunucu optimizasyonu',
      'Uzak bağlantı desteği',
      'Hata analizi',
      'Entegrasyon danışmanlığı',
      'Lisans ve sürüm kontrolü',
    ],
    tech: [
      'Netsis ERP',
      'SQL Server',
      'Windows Server',
      'Active Directory',
      'VPN',
      'SQL Backup',
      'Performance Monitor',
      'ODBC & API',
    ],
    projects: ['netsis-sunucu', 'kurumsal-yedekleme'],
    solutions: [
      ['yazilim-erp', 'Yazılım ve ERP Çözümleri'],
      ['kurumsal-altyapi', 'Kurumsal Altyapı Çözümleri'],
      ['yedekleme-felaket-kurtarma', 'Yedekleme ve Felaket Kurtarma'],
    ],
    peers: ['server', 'support', 'security'],
    blogs: ['netsis-erp-teknik-destek', 'netsis-yedekleme'],
    seo: 'Netsis ERP Çözümleri ve Teknik Destek İzmir',
    local: 'İzmir Netsis desteği',
  },
  {
    slug: 'teknik-destek',
    title: 'Teknik Destek ve Bakım',
    shortTitle: 'Teknik Destek',
    eyebrow: 'Hızlı müdahale, planlı bakım, tek destek noktası',
    icon: 'headphones',
    summary:
      'Kullanıcı, cihaz, sunucu, ağ ve uygulama taleplerini kayıtlı destek süreci, uzaktan bağlantı, yerinde müdahale ve periyodik bakımla yönetiyoruz.',
    nouns: [
      'Uzaktan destek',
      'Yerinde destek',
      'Bilgisayar bakımı',
      'Yazıcı desteği',
      'Sunucu desteği',
      'Ağ desteği',
      'Kullanıcı desteği',
      'Envanter takibi',
      'Periyodik bakım',
      'Lisans yönetimi',
      'Güncelleme takibi',
      'IT danışmanlığı',
      'Arıza raporlama',
      'Bakım sözleşmeleri',
    ],
    tech: [
      'RMM',
      'Service Desk',
      'Windows',
      'Active Directory',
      'SNMP',
      'Remote Support',
      'Patch Management',
      'Asset Inventory',
    ],
    projects: ['ofis-network', 'netsis-sunucu'],
    solutions: [
      ['yonetilen-it', 'Yönetilen IT Hizmetleri'],
      ['kurumsal-altyapi', 'Kurumsal Altyapı Çözümleri'],
      ['siber-guvenlik', 'Siber Güvenlik Çözümleri'],
    ],
    peers: ['server', 'network', 'security'],
    blogs: ['kobiler-icin-bt-altyapisi-rehberi', 'nas-mi-sunucu-mu'],
    seo: 'Teknik Destek ve Bakım Hizmetleri İzmir',
    local: 'İzmir teknik destek',
  },
  {
    slug: 'kamera-sistemleri',
    title: 'Kamera ve Güvenlik Sistemleri',
    shortTitle: 'Kamera Sistemleri',
    eyebrow: 'Doğru görüş açısı, güvenilir kayıt, kontrollü erişim',
    icon: 'monitor',
    summary:
      'IP ve analog kamera, NVR/DVR, depolama, kablolama, mobil izleme ve bakım bileşenlerini saha riskine ve kayıt hedeflerine göre projelendiriyoruz.',
    nouns: [
      'Saha keşfi',
      'Kamera konumlandırma',
      'IP kamera',
      'Analog kamera',
      'NVR',
      'DVR',
      'Kayıt süresi hesaplama',
      'Depolama planlama',
      'Mobil izleme',
      'Uzaktan erişim',
      'Periyodik bakım',
      'Arıza tespiti',
      'Kablolama',
      'UPS entegrasyonu',
    ],
    tech: ['IP CCTV', 'ONVIF', 'PoE', 'NVR & DVR', 'H.265', 'VLAN', 'VPN', 'UPS'],
    projects: ['uretim-kamera', 'ofis-network'],
    solutions: [
      ['kurumsal-altyapi', 'Kurumsal Altyapı Çözümleri'],
      ['network', 'Network Çözümleri'],
      ['yedekleme-felaket-kurtarma', 'Yedekleme Çözümleri'],
    ],
    peers: ['network', 'security', 'support'],
    blogs: ['ip-kamera-secimi', 'yapisal-kablolama'],
    seo: 'Kamera ve Güvenlik Sistemleri İzmir',
    local: 'İzmir kamera sistemleri',
  },
  {
    slug: 'network-kablolama',
    title: 'Network ve Kablolama',
    shortTitle: 'Network',
    eyebrow: 'Ölçümlenebilir ve belgelenmiş bağlantı altyapısı',
    icon: 'network',
    summary:
      'Cat6, Cat6A, fiber, kabinet, patch panel, switch, VLAN ve Wi-Fi katmanlarını birlikte planlayarak hızlı, düzenli ve genişleyebilir ağ altyapısı kuruyoruz.',
    nouns: [
      'Ağ keşfi',
      'Topoloji planlama',
      'Cat6',
      'Cat6A',
      'Fiber',
      'Patch panel',
      'Kabinet',
      'Switch',
      'Access point',
      'VLAN',
      'Wi-Fi planlama',
      'Ağ testi',
      'Etiketleme',
      'Dokümantasyon',
    ],
    tech: [
      'VLAN',
      'VPN & SD-WAN',
      'Wi-Fi 6',
      'IPv4 / IPv6',
      'SNMP',
      'Cat6 / Cat6A',
      'Fiber',
      'PoE',
    ],
    projects: ['ofis-network', 'uretim-kamera'],
    solutions: [
      ['network', 'Network Çözümleri'],
      ['siber-guvenlik', 'Siber Güvenlik Çözümleri'],
      ['kurumsal-altyapi', 'Kurumsal Altyapı Çözümleri'],
    ],
    peers: ['security', 'server', 'support'],
    blogs: ['yapisal-kablolama', 'vlan-kullanimi'],
    seo: 'Network Kurulumu ve Yapısal Kablolama İzmir',
    local: 'İzmir network kurulumu ve yapısal kablolama',
  },
  {
    slug: 'sunucu-sistemleri',
    title: 'Sunucu ve Sistem Çözümleri',
    shortTitle: 'Sunucu Sistemleri',
    eyebrow: 'Kritik iş yükleri için dayanıklı sistem temeli',
    icon: 'server',
    summary:
      'Fiziksel sunucu, Windows Server, Active Directory, sanallaştırma, dosya paylaşımı, NAS, monitoring ve yedeklemeyi iş sürekliliği hedefleriyle kuruyoruz.',
    nouns: [
      'Windows Server',
      'Active Directory',
      'Group Policy',
      'Dosya sunucusu',
      'Hyper-V',
      'VMware',
      'NAS',
      'Yedekleme',
      'Sanallaştırma',
      'Monitoring',
      'Kullanıcı ve yetki yönetimi',
      'Felaket kurtarma',
      'Sistem güncelleme',
      'Performans iyileştirme',
    ],
    tech: [
      'Windows Server',
      'Active Directory',
      'Hyper-V',
      'VMware',
      'NAS & SMB',
      'Group Policy',
      'PowerShell',
      'SNMP & Syslog',
    ],
    projects: ['netsis-sunucu', 'kurumsal-yedekleme'],
    solutions: [
      ['kurumsal-altyapi', 'Kurumsal Altyapı Çözümleri'],
      ['sanallastirma', 'Sanallaştırma Çözümleri'],
      ['yedekleme-felaket-kurtarma', 'Yedekleme ve Felaket Kurtarma'],
    ],
    peers: ['network', 'security', 'support'],
    blogs: ['sanallastirma-cozumleri', 'vmware-mi-hyper-v-mi', 'nas-mi-sunucu-mu'],
    seo: 'Sunucu Kurulumu ve Sistem Çözümleri İzmir',
    local: 'İzmir sunucu kurulumu',
  },
  {
    slug: 'firewall-siber-guvenlik',
    title: 'Firewall ve Siber Güvenlik',
    shortTitle: 'Siber Güvenlik',
    eyebrow: 'Ağdan kullanıcıya katmanlı tehdit koruması',
    icon: 'shield',
    summary:
      'Firewall, VPN, uygulama ve web kontrolü, endpoint güvenliği, e-posta koruması, loglama, yedekleme ve olay müdahalesini bütünleşik savunma yaklaşımıyla uyguluyoruz.',
    nouns: [
      'Firewall kurulumu',
      'FortiGate',
      'VPN',
      'SD-WAN',
      'Web filtreleme',
      'Uygulama kontrolü',
      'Endpoint güvenliği',
      'Antivirüs',
      'Loglama',
      'E-posta güvenliği',
      'Tehdit önleme',
      'Ağ segmentasyonu',
      'Yedekleme',
      'Felaket kurtarma',
    ],
    tech: [
      'FortiGate',
      'IPS',
      'Web Filter',
      'Application Control',
      'SSL VPN',
      'IPsec VPN',
      'Endpoint Security',
      'Syslog & SIEM',
    ],
    projects: ['firewall-vpn', 'kurumsal-yedekleme'],
    solutions: [
      ['siber-guvenlik', 'Siber Güvenlik Çözümleri'],
      ['network', 'Network Çözümleri'],
      ['yedekleme-felaket-kurtarma', 'Yedekleme ve Felaket Kurtarma'],
    ],
    peers: ['network', 'server', 'support'],
    blogs: [
      'fortinet-firewall-nedir',
      'dogru-firewall-secimi',
      'isletmeler-icin-siber-guvenlik-rehberi',
    ],
    seo: 'Firewall Kurulumu ve Siber Güvenlik İzmir',
    local: 'İzmir firewall kurulumu',
  },
];

const compactToProfile = (c: Compact): Profile => {
  const scopeIcons: SolutionIcon[] = [
    'activity',
    'workflow',
    'server',
    'users',
    'key',
    'archive',
    'refresh',
    'database',
    'bar-chart',
    'gauge',
    'headphones',
    'file-text',
    'network',
    'settings',
  ];
  const architectureNodes: ArchitectureNode[] = [
    { icon: 'users', label: 'Kullanıcı / saha', detail: 'İhtiyaç · erişim' },
    { icon: c.icon, label: c.shortTitle, detail: c.nouns.slice(0, 2).join(' · ') },
    { icon: 'network', label: 'Bağlantı katmanı', detail: 'Güvenli · izlenen' },
    { icon: 'database', label: 'Veri & kayıt', detail: 'Koruma · görünürlük' },
    { icon: 'headphones', label: 'Destek merkezi', detail: 'Bakım · müdahale' },
  ];
  const [a, b, d, e] = c.nouns;
  return {
    slug: c.slug,
    title: c.title,
    shortTitle: c.shortTitle,
    eyebrow: c.eyebrow,
    icon: c.icon,
    shortDescription: c.summary,
    description: [
      `${c.title}, yalnızca ${a.toLocaleLowerCase('tr-TR')} kurulumu olarak ele alınamaz. ${b}, ${d}, kullanıcı erişimi, kapasite, güvenlik, yedekleme ve destek sorumluluklarının aynı teknik plan içinde değerlendirilmesi gerekir. DincerTech mevcut yapıyı ölçer, kritik bağımlılıkları görünür kılar ve yatırımı gerçek iş ihtiyacıyla ilişkilendirir.`,
      `Keşif sırasında cihazlar, servisler, veri akışları, kullanıcı profili, performans ve operasyon riskleri incelenir. ${c.nouns.slice(0, 5).join(', ')} bileşenleri için hedef kapasite ve kabul kriterleri belirlenir. Kurulumlar geri dönüş planı ve uygun bakım penceresiyle uygulanır; her kritik adım teknik test ve kullanıcı doğrulamasıyla tamamlanır.`,
      `Teslim sonrasında ${c.nouns.slice(-4).join(', ')} süreçleri kayıtlı bakım modeline bağlanır. Envanter, erişim, yapılandırma ve değişiklik notları güncel tutulur. Amaç ilk gün çalışan geçici bir kurulum değil; işletme büyüdükçe desteklenebilen, ölçülen ve güvenli kalan sürdürülebilir bir ${c.shortTitle.toLocaleLowerCase('tr-TR')} hizmetidir.`,
    ],
    coverAlt: `${c.title} için bileşen, veri akışı, izleme ve destek katmanlarını gösteren teknik mimari`,
    trustPoints: ['Yerinde teknik keşif', 'Belgelenmiş kurulum', 'Kurulum sonrası destek'],
    highlights: [
      item(
        'activity',
        'Operasyonel süreklilik',
        `${a}, ${b} ve bağımlı servisler birlikte izlenerek kesinti riski azaltılır.`,
      ),
      item(
        'gauge',
        'Doğru kapasite',
        `${d} ve kullanıcı ihtiyacı ölçülerek performans ile yatırım maliyeti dengelenir.`,
      ),
      item(
        'shield',
        'Güvenli yapı',
        `${e} dahil erişim ve veri akışları en az yetki ve katmanlı kontrol yaklaşımıyla düzenlenir.`,
      ),
      item(
        'file-text',
        'Teknik görünürlük',
        'Topoloji, envanter, yapılandırma ve bakım kayıtları hızlı müdahaleyi destekler.',
      ),
    ],
    scope: c.nouns.map((n, i) =>
      item(
        scopeIcons[i],
        n,
        `${n}; kapasite, güvenlik ve süreklilik ihtiyacına göre yapılandırılır, test edilir ve teslim dokümantasyonuna eklenir.`,
      ),
    ),
    architecture: {
      title: `${c.title} teknik hizmet mimarisi`,
      description: `Kullanıcı ve saha ihtiyacı ${c.shortTitle.toLocaleLowerCase('tr-TR')} katmanında güvenli bağlantı, veri koruma ve izleme bileşenleriyle karşılanır. Olaylar destek merkezine taşınır; yapılandırma ve bakım kayıtları bütün akışı görünür tutar.`,
      nodes: architectureNodes,
      notes: [
        `${a} ile ${b} bağımlılıkları birlikte test edilir.`,
        `${d} kapasitesi büyüme payıyla planlanır.`,
        `${e} erişimleri rol ve kayıt politikasıyla korunur.`,
      ],
      outcome: `${c.shortTitle} operasyonu ölçülebilir, belgelenmiş ve desteklenebilir hale gelir.`,
    },
    modules: c.nouns.slice(0, 6).map((n, i) => ({
      title: n,
      what: `${n}, hizmet mimarisindeki temel teknik modüldür.`,
      problem: `Dağınık yapılandırma ile ${i % 2 ? 'güvenlik' : 'performans'} sorununu standarda dönüştürür.`,
      audience: `${c.local} ihtiyacı olan büyüyen işletmelere uygundur.`,
      benefit: `Kolay yönetim ve hızlı teşhis sağlar.`,
    })),
    benefits: [
      item(
        'activity',
        'Daha az kesinti',
        'Kritik bileşen ve bağımlılıkların birlikte planlanması beklenmeyen servis kaybını azaltır.',
      ),
      item(
        'headphones',
        'Hızlı müdahale',
        'Güncel envanter ve kayıtlar sorunun doğru katmanda daha hızlı bulunmasını sağlar.',
      ),
      item(
        'gauge',
        'Yüksek performans',
        'Kapasite gerçek kullanıcı ve iş yükü ölçümlerine göre boyutlandırılır.',
      ),
      item(
        'shield',
        'Azalan güvenlik riski',
        'Erişim, segmentasyon, güncelleme ve veri koruma kontrolleri birlikte uygulanır.',
      ),
      item(
        'settings',
        'Kolay yönetim',
        'Standart yapılandırma ve merkezi araçlar günlük operasyon yükünü azaltır.',
      ),
      item(
        'blocks',
        'Ölçeklenebilir altyapı',
        'Yeni kullanıcı, cihaz veya lokasyon mevcut tasarımı bozmadan eklenebilir.',
      ),
      item(
        'file-text',
        'Kurumsal hafıza',
        'Topoloji, yetki ve değişiklik bilgisinin tek kişiye bağımlı kalması önlenir.',
      ),
      item(
        'bar-chart',
        'Kontrollü maliyet',
        'Bakım ve kapasite ihtiyacı arıza anında değil, planlı bütçe döneminde görünür olur.',
      ),
    ],
    useCases: [
      {
        title: `Yeni ${c.shortTitle} kurulumu`,
        need: `İşletmenin yeni ofis veya sistemi için ${a}, ${b} ve ${d} birlikte devreye alınmalıdır.`,
        approach:
          'Keşif, kapasite, tasarım, kurulum ve kabul testleri tek proje takviminde yürütülür.',
        outcome: 'İlk günden belgelenmiş, güvenli ve genişleyebilir altyapı oluşur.',
      },
      {
        title: 'Mevcut altyapının yenilenmesi',
        need: 'Eski, dağınık veya üretici desteği biten bileşenler operasyon riski yaratmaktadır.',
        approach:
          'Sağlıklı parçalar korunur, kritik bağımlılıklar aşamalı taşınır ve her geçiş sonrası doğrulanır.',
        outcome: 'Gereksiz yatırım yapılmadan risk ve yönetim yükü azaltılır.',
      },
      {
        title: 'Çok lokasyonlu işletme',
        need: 'Merkez ve şubelerde farklı standartlar destek ve güvenlik tutarsızlığı oluşturmaktadır.',
        approach:
          'Ortak isimlendirme, erişim, izleme, bakım ve eskalasyon modeli lokasyonlara uygulanır.',
        outcome: 'Dağıtık yapı merkezi görünürlük ve tutarlı hizmet seviyesine kavuşur.',
      },
      {
        title: 'Performans ve kapasite sorunu',
        need: 'Kullanıcılar yavaşlık yaşamakta fakat sorun kaynağı ölçülememektedir.',
        approach:
          'Uçtan uca metrikler toplanır, darboğaz belirlenir ve yalnızca etkili katman iyileştirilir.',
        outcome: 'Varsayıma dayalı harcama yerine ölçülebilir performans artışı hedeflenir.',
      },
      {
        title: 'Bakım ve destek standardı',
        need: 'Arızalar kişilere bağlı, tepkisel ve kayıt dışı yöntemlerle çözülmektedir.',
        approach:
          'Envanter, destek kanalı, öncelik, bakım takvimi ve raporlama sorumlulukları tanımlanır.',
        outcome: 'Daha hızlı müdahale ve sürdürülebilir teknik operasyon sağlanır.',
      },
    ],
    process: standardProcess,
    support: [
      item(
        'settings',
        'Periyodik bakım',
        `${c.nouns.slice(0, 3).join(', ')} kontrolleri planlı takvimde yürütülür.`,
      ),
      item(
        'headphones',
        'Uzaktan destek',
        'Uygun olaylara güvenli ve kayıtlı bağlantıyla hızlı müdahale edilir.',
      ),
      item(
        'users',
        'Yerinde destek',
        'Fiziksel ölçüm veya müdahale gerektiren işler hazırlıklı saha ziyaretiyle çözülür.',
      ),
      item(
        'refresh',
        'Güncelleme yönetimi',
        'Uyumluluk ve geri dönüş planı doğrulandıktan sonra sürüm ve güvenlik güncellemeleri uygulanır.',
      ),
      item(
        'activity',
        'İzleme ve alarm',
        'Sağlık, kapasite ve kritik servis eşikleri operasyon ekibine görünür kılınır.',
      ),
      item(
        'bar-chart',
        'Raporlama',
        'Bakım, olay, kapasite ve iyileştirme ihtiyaçları dönemsel yönetim özetinde paylaşılır.',
      ),
      item(
        'archive',
        'Yedekleme kontrolü',
        'Kritik yapılandırma ve veri kopyalarının iş sonuçları ile geri dönüş yöntemi kontrol edilir.',
      ),
      item(
        'file-text',
        'Arıza kök neden analizi',
        'Tekrarlayan olaylar yalnızca kapatılmaz; kalıcı düzeltme için neden ve aksiyon kaydı oluşturulur.',
      ),
    ],
    technologies: c.tech.map((t, i) =>
      technology(
        t,
        `${c.title} projelerinde ${i % 2 ? 'güvenli ve standart yapılandırma' : 'performans, görünürlük ve sürdürülebilirlik'} amacıyla kullanılan teknoloji veya standart.`,
      ),
    ),
    comparison: {
      title: `${c.shortTitle} için yaygın seçenekler`,
      columns: [c.nouns[0], c.nouns[1], c.nouns[2]],
      rows: [
        {
          criterion: 'Temel kullanım',
          values: [
            'Standart kurumsal ihtiyaç',
            'Daha yüksek kontrol ve bütünleşme',
            'Belirli iş yükü veya ölçek ihtiyacı',
          ],
        },
        {
          criterion: 'Yönetim gereksinimi',
          values: [
            'Dönemsel kontrol',
            'Merkezi ve düzenli yönetim',
            'Uzman yapılandırma ve izleme',
          ],
        },
        {
          criterion: 'Ölçeklenme',
          values: ['Küçük ve orta yapı', 'Orta ve büyüyen yapı', 'Proje ve kapasiteye göre'],
        },
        {
          criterion: 'Süreklilik',
          values: [
            'Yedek ve bakım planına bağlı',
            'Yedeklilik seçenekleri uygulanabilir',
            'Mimari tasarıma göre değişir',
          ],
        },
        {
          criterion: 'Seçim ölçütü',
          values: [
            'Kullanıcı ve temel kapasite',
            'Bağımlılık ve operasyon hedefi',
            'Performans, güvenlik ve toplam maliyet',
          ],
        },
      ],
    },
    mistakes: [
      {
        title: 'Keşif yapmadan ürün seçmek',
        description:
          'Kapasite, uyumluluk ve bağımlılık bilinmeden seçilen bileşen kısa sürede darboğaz veya atıl yatırım yaratır.',
      },
      {
        title: 'Dokümantasyon bırakmamak',
        description:
          'Port, erişim, lisans ve yapılandırma bilgisinin kaybolması arıza müdahalesini uzatır.',
      },
      {
        title: 'Tek hata noktasını görmezden gelmek',
        description:
          'Kritik bir cihaz, hat veya hesabın alternatifsiz olması küçük arızayı büyük kesintiye dönüştürür.',
      },
      {
        title: 'Tüm erişimleri aynı yetkiyle açmak',
        description:
          'Ortak ve fazla yetkili hesaplar işlem sahipliğini belirsizleştirir, güvenlik etkisini büyütür.',
      },
      {
        title: 'Yedek alıp geri yüklemeyi test etmemek',
        description:
          'Başarılı görünen iş, bozuk kopya veya eksik prosedür nedeniyle ihtiyaç anında çalışmayabilir.',
      },
      {
        title: 'Bakımı yalnızca arıza anında yapmak',
        description:
          'Güncelleme, kapasite ve yaşam döngüsü riskleri planlanmadığında maliyet ve kesinti artar.',
      },
    ],
    relatedProjectSlugs: c.projects,
    relatedSolutions: c.solutions.map(([slug, title]) =>
      solutionLink(
        slug,
        title,
        `${c.title} ile birlikte bütünleşik planlanabilen kurumsal teknoloji çözümü.`,
      ),
    ),
    relatedServices: c.peers.map((k) =>
      serviceLink(k, serviceTitles[k], `${c.title} kapsamını tamamlayan teknik hizmet.`),
    ),
    relatedBlogs: c.blogs.map((slug) =>
      blogLink(
        slug,
        slug
          .split('-')
          .map((x) => x[0].toUpperCase() + x.slice(1))
          .join(' '),
      ),
    ),
    faq: [
      faq(
        `${c.slug}-kesif`,
        `${c.title} keşfi nasıl yapılır?`,
        `Mevcut ${c.nouns.slice(0, 4).join(', ')} bileşenleri, kullanıcı beklentileri, kapasite, güvenlik ve bağımlılıklar incelenir. Ölçümler ile iş etkisi birleştirilerek öncelikli bulgular ve hedef kapsam çıkarılır.`,
      ),
      faq(
        `${c.slug}-sure`,
        'Kurulum ne kadar sürer?',
        `Süre lokasyon, kullanıcı, cihaz, veri ve geçiş bağımlılıklarına göre değişir. Keşif sonrasında hazırlık, uygulama, test ve geri dönüş adımlarını içeren gerçekçi takvim paylaşılır.`,
      ),
      faq(
        `${c.slug}-mevcut`,
        'Mevcut altyapı korunabilir mi?',
        `Üretici desteği, performans, kapasite, güvenlik güncellemesi ve hedef mimari uyumu doğrulanan bileşenler kullanılmaya devam edebilir. Değişim yalnızca teknik gerekçe ve iş etkisiyle önerilir.`,
      ),
      faq(
        `${c.slug}-kesinti`,
        'Çalışma sırasında kesinti olur mu?',
        `Bazı değişiklikler bakım penceresi gerektirir. Ön kopyalama, pilot uygulama ve aşamalı geçişle etki azaltılır; kritik adımlar için yedek ve geri dönüş planı hazırlanır.`,
      ),
      faq(
        `${c.slug}-destek`,
        'Kurulum sonrası destek veriliyor mu?',
        `Evet. İhtiyaca göre uzaktan ve yerinde destek, periyodik bakım, izleme, güncelleme, yedek kontrolü ve raporlama kapsamı oluşturulabilir. Hizmet saatleri ve sorumluluklar teklifte netleştirilir.`,
      ),
      faq(
        `${c.slug}-dokuman`,
        'Hangi dokümanlar teslim edilir?',
        `Kapsama göre envanter, topoloji veya süreç şeması, yapılandırma özeti, erişim sorumlulukları, test sonuçları, garanti ve temel operasyon prosedürleri teslim edilir.`,
      ),
      faq(
        `${c.slug}-guvenlik`,
        'Güvenlik nasıl ele alınır?',
        `En az yetki, ayrı yönetim erişimi, ağ segmentasyonu, güncelleme, loglama ve yedekleme kontrolleri hizmetin niteliğine göre tasarıma dahil edilir. Güvenlik sonradan eklenen tek ürün olarak görülmez.`,
      ),
      faq(
        `${c.slug}-maliyet`,
        'Hizmet maliyeti nasıl belirlenir?',
        `Kapsam; kullanıcı, cihaz, lokasyon, kapasite, ürün veya lisans, geçiş riski, destek seviyesi ve proje süresine göre belirlenir. Keşif sonrasında kalemler ve varsayımlar açık biçimde tekliflendirilir.`,
      ),
    ],
    seoTitle: `${c.seo} | DincerTech`,
    seoDescription: `${c.local} için keşif, projelendirme, kurulum, test, dokümantasyon, bakım ve teknik destek. Güvenli ve ölçeklenebilir kurumsal hizmet.`,
  };
};

export const services: Service[] = [...profiles, ...compactProfiles.map(compactToProfile)].map(
  (service, index) => ({
    ...service,
    id: index + 1,
    coverImage: '/images/technology-grid.svg',
    featured: index < 6,
    order: index + 1,
  }),
);
export const getService = (slug: string) => services.find((service) => service.slug === slug);
