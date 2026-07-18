import type { FAQ } from './faqs';

export type SolutionIcon =
  | 'activity'
  | 'archive'
  | 'bar-chart'
  | 'blocks'
  | 'check-circle'
  | 'cloud'
  | 'database'
  | 'file-text'
  | 'gauge'
  | 'git-branch'
  | 'hard-drive'
  | 'headphones'
  | 'key'
  | 'layers'
  | 'lock'
  | 'mail'
  | 'monitor'
  | 'network'
  | 'refresh'
  | 'route'
  | 'server'
  | 'settings'
  | 'shield'
  | 'users'
  | 'wifi'
  | 'workflow';

export type SolutionItem = { icon: SolutionIcon; title: string; description: string };
export type ArchitectureNode = { icon: SolutionIcon; label: string; detail: string };
export type UseCase = { sector: string; title: string; need: string; solution: string };
export type Technology = { name: string; description: string };
export type RelatedService = { title: string; description: string; href: string };

export type Solution = {
  slug: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  description: string[];
  icon: SolutionIcon;
  trustPoints: string[];
  highlights: SolutionItem[];
  scope: SolutionItem[];
  architecture: {
    title: string;
    description: string;
    nodes: ArchitectureNode[];
    outcome: string;
  };
  benefits: SolutionItem[];
  useCases: UseCase[];
  process: Array<{ title: string; description: string }>;
  technologies: Technology[];
  relatedServices: RelatedService[];
  faq: FAQ[];
  seoTitle: string;
  seoDescription: string;
};

const standardProcess = (subject: string): Solution['process'] => [
  {
    title: 'İhtiyaç Analizi',
    description: `İş hedefleri, kullanıcı beklentileri, kritik uygulamalar ve ${subject} için başarı ölçütleri karar vericilerle birlikte netleştirilir.`,
  },
  {
    title: 'Teknik Keşif',
    description:
      'Mevcut envanter, bağımlılıklar, kapasite, riskler ve darboğazlar ölçülür; varsayımlar yerine doğrulanabilir bir başlangıç tablosu çıkarılır.',
  },
  {
    title: 'Tasarım ve Planlama',
    description:
      'Hedef mimari, güvenlik kontrolleri, geçiş sırası, test kriterleri, sorumluluklar ve geri dönüş planı ayrıntılı biçimde dokümante edilir.',
  },
  {
    title: 'Kurulum ve Test',
    description:
      'Bileşenler kontrollü değişiklik pencerelerinde devreye alınır; işlev, performans, güvenlik ve kesinti senaryoları kabul kriterlerine göre sınanır.',
  },
  {
    title: 'İzleme ve Destek',
    description:
      'Teslim sonrası metrikler izlenir, yapılandırmalar kayıt altında tutulur ve ortaya çıkan kapasite ya da güvenlik ihtiyaçları düzenli olarak iyileştirilir.',
  },
];

const related = {
  systems: {
    title: 'Sunucu ve Sistem Çözümleri',
    description:
      'Sunucu, depolama, sanallaştırma ve işletim sistemi katmanlarını birlikte planlayın.',
    href: '/hizmetler/sunucu-sistemleri',
  },
  network: {
    title: 'Network ve Kablolama',
    description:
      'Aktif ağ cihazlarından yapısal kablolamaya kadar uçtan uca bağlantı altyapısı kurun.',
    href: '/hizmetler/network-kablolama',
  },
  security: {
    title: 'Firewall ve Siber Güvenlik',
    description: 'Ağ, kullanıcı, uç nokta ve veriyi katmanlı güvenlik kontrolleriyle koruyun.',
    href: '/hizmetler/firewall-siber-guvenlik',
  },
  support: {
    title: 'Teknik Destek ve Bakım',
    description:
      'Altyapınızı planlı bakım, uzaktan destek ve yerinde müdahale ile sürdürülebilir kılın.',
    href: '/hizmetler/teknik-destek',
  },
  erp: {
    title: 'Netsis ERP Hizmetleri',
    description: 'Finans, stok, satış ve raporlama süreçlerinde teknik ERP desteği alın.',
    href: '/hizmetler/netsis-erp',
  },
  mail: {
    title: 'Kurumsal E-posta',
    description:
      'Güvenli, yönetilebilir ve iş sürekliliğini destekleyen kurumsal e-posta yapısı kurun.',
    href: '/hizmetler/kurumsal-mail',
  },
};

export const solutions: Solution[] = [
  {
    slug: 'kurumsal-altyapi',
    title: 'Kurumsal Altyapı Çözümleri',
    eyebrow: 'Bütünleşik teknoloji temeli',
    shortDescription:
      'Sunucu, ağ, depolama, kullanıcı ve güvenlik katmanlarını tek bir yönetilebilir mimaride buluşturuyoruz. Bugünkü operasyonu aksatmadan büyümeye hazır, belgelenmiş ve ölçülebilir bir altyapı kuruyoruz.',
    description: [
      'Kurumsal BT altyapısı yalnızca satın alınmış cihazların toplamı değildir. İş uygulamalarının hangi kaynaklara bağlı olduğu, kullanıcıların nereden eriştiği, verinin nasıl korunduğu ve bir arıza sırasında operasyonun nasıl devam edeceği aynı tasarımın parçalarıdır. DincerTech; envanter, kapasite ve bağımlılık analizini birlikte ele alarak teknoloji yatırımını iş hedefleriyle ilişkilendirir.',
      'İzmir merkezli işletmelerden çok lokasyonlu yapılara kadar her projede mevcut ortamı ölçer, kritik servisleri sınıflandırır ve öncelikleri risk ile iş etkisine göre sıralarız. Böylece gereğinden büyük yatırımlar yerine doğru kapasiteye, açık sorumluluklara ve kontrollü bir geçiş planına dayanan altyapı ortaya çıkar.',
      'Teslimat; mimari çizimler, ağ ve sistem envanteri, yönetim erişimleri, yedekleme politikaları ve bakım notlarıyla tamamlanır. Kurulan yapının yalnızca ilk gün çalışması değil, yeni kullanıcılar ve uygulamalar eklendiğinde de güvenli, izlenebilir ve desteklenebilir kalması hedeflenir.',
    ],
    icon: 'layers',
    trustPoints: ['Ölçüme dayalı kapasite', 'Belgelenmiş mimari', 'Kesintiyi azaltan geçiş'],
    highlights: [
      {
        icon: 'workflow',
        title: 'Tek mimari',
        description:
          'Sunucu, ağ, güvenlik ve kullanıcı katmanları birbirinden kopuk değil; bağımlılıkları tanımlanmış tek yapı olarak tasarlanır.',
      },
      {
        icon: 'gauge',
        title: 'Doğru kapasite',
        description:
          'İş yükleri ve büyüme beklentisi ölçülerek atıl yatırım ile yetersiz kaynak riski arasında dengeli kapasite oluşturulur.',
      },
      {
        icon: 'file-text',
        title: 'Operasyonel görünürlük',
        description:
          'Envanter, topoloji, erişim ve değişiklik kayıtlarıyla teknik ekiplerin müdahale süresi kısaltılır.',
      },
      {
        icon: 'shield',
        title: 'Temelden güvenlik',
        description:
          'Yetkilendirme, segmentasyon, güncelleme ve yedekleme kontrolleri sonradan eklenen parçalar değil, tasarım girdileridir.',
      },
    ],
    scope: [
      {
        icon: 'activity',
        title: 'Altyapı envanteri',
        description:
          'Fiziksel ve sanal sistemler, lisanslar, ağ cihazları, kullanıcı servisleri ve kritik bağımlılıklar kayıt altına alınır.',
      },
      {
        icon: 'server',
        title: 'Sunucu mimarisi',
        description:
          'İş yüklerine uygun işlemci, bellek, depolama ve yüksek erişilebilirlik seçenekleri planlanır.',
      },
      {
        icon: 'network',
        title: 'Ağ topolojisi',
        description:
          'Merkez, şube, kablosuz ağ ve uzak erişim ihtiyaçları performans ve güvenlik birlikte gözetilerek tasarlanır.',
      },
      {
        icon: 'database',
        title: 'Depolama planı',
        description:
          'Kapasite, IOPS, gecikme, büyüme ve yedekleme gereksinimleriyle uyumlu veri katmanı oluşturulur.',
      },
      {
        icon: 'users',
        title: 'Kimlik ve erişim',
        description:
          'Kullanıcı, yönetici ve servis hesapları için rol tabanlı, izlenebilir ve en az yetki ilkesine uygun erişim düzenlenir.',
      },
      {
        icon: 'refresh',
        title: 'İş sürekliliği',
        description:
          'Kritik servislerin kabul edilebilir kesinti ve veri kaybı hedeflerine göre yedekleme ve geri dönüş yöntemleri belirlenir.',
      },
      {
        icon: 'settings',
        title: 'Standart yapılandırma',
        description:
          'Adlandırma, IP planı, güncelleme, izleme ve değişiklik yönetimi için sürdürülebilir teknik standartlar kurulur.',
      },
      {
        icon: 'file-text',
        title: 'Teslim dokümantasyonu',
        description:
          'Topoloji, envanter, garanti, yapılandırma özeti ve operasyon prosedürleri güncel bir teslim paketi haline getirilir.',
      },
    ],
    architecture: {
      title: 'Birbirini tamamlayan kurumsal altyapı katmanları',
      description:
        'Kullanıcı talepleri güvenli ağ katmanından geçer, uygun uygulama ve veri kaynaklarına yönlendirilir. İzleme ile yedekleme servisleri bütün katmanlardan telemetri ve koruma kopyası alır.',
      nodes: [
        { icon: 'users', label: 'Kullanıcılar', detail: 'Ofis · uzak erişim' },
        { icon: 'shield', label: 'Güvenli ağ', detail: 'Firewall · segmentasyon' },
        { icon: 'server', label: 'İş yükleri', detail: 'Fiziksel · sanal' },
        { icon: 'database', label: 'Veri katmanı', detail: 'Hızlı · yedekli' },
        { icon: 'activity', label: 'Operasyon', detail: 'İzleme · raporlama' },
      ],
      outcome: 'Sonuç: ölçülebilir performans, merkezi yönetim ve kontrollü büyüme',
    },
    benefits: [
      {
        icon: 'check-circle',
        title: 'Daha az kesinti',
        description:
          'Tek hata noktaları ve kapasite darboğazları önceden görülür; bakım çalışmaları iş etkisi dikkate alınarak planlanır.',
      },
      {
        icon: 'bar-chart',
        title: 'Öngörülebilir yatırım',
        description:
          'Teknik envanter ve büyüme verisi, hangi yatırımın ne zaman gerekli olduğunu karar vericiler için görünür kılar.',
      },
      {
        icon: 'settings',
        title: 'Kolay yönetim',
        description:
          'Standartlaştırılmış yapılandırmalar, merkezi araçlar ve güncel dokümantasyon günlük operasyon yükünü azaltır.',
      },
      {
        icon: 'shield',
        title: 'Azalan risk',
        description:
          'Güvenlik, erişim, yedekleme ve izleme kontrollerinin birlikte uygulanması kör noktaları sınırlar.',
      },
      {
        icon: 'blocks',
        title: 'Esnek büyüme',
        description:
          'Yeni şube, kullanıcı veya uygulama eklenirken mevcut sistemi baştan kurmayı gerektirmeyen modüler bir temel sağlanır.',
      },
      {
        icon: 'headphones',
        title: 'Hızlı müdahale',
        description:
          'Bağımlılıkların ve sorumlulukların bilinmesi, sorun kaynağının bulunmasını ve doğru ekibe aktarılmasını hızlandırır.',
      },
    ],
    useCases: [
      {
        sector: 'Büyüyen işletme',
        title: 'Yeni merkez ofis kurulumu',
        need: 'Yeni ekiplerin kısa sürede güvenli ve kesintisiz çalışmaya başlaması gerekir.',
        solution:
          'Kablolama, ağ, sunucu, kullanıcı servisleri ve yedekleme tek proje planında devreye alınır; kapasite büyüme payıyla tasarlanır.',
      },
      {
        sector: 'Üretim',
        title: 'Eski altyapının yenilenmesi',
        need: 'Plansız cihazlar ve belgesiz bağlantılar üretim uygulamalarında kesinti riski oluşturur.',
        solution:
          'Bağımlılıklar ölçülür, kritik servisler aşamalı taşınır ve operasyonu durdurmadan standart bir hedef mimariye geçilir.',
      },
      {
        sector: 'Çok lokasyonlu yapı',
        title: 'Merkez ve şube standardizasyonu',
        need: 'Farklı lokasyonlarda farklı güvenlik ve yönetim seviyeleri destek maliyetini artırır.',
        solution:
          'Ortak IP, erişim, güvenlik, izleme ve dokümantasyon standartları uygulanarak lokasyonlar merkezi görünür hale getirilir.',
      },
      {
        sector: 'Profesyonel hizmet',
        title: 'Denetim ve uyumluluk hazırlığı',
        need: 'Varlık, erişim ve yedekleme kayıtlarının kanıtlanabilir olması beklenir.',
        solution:
          'Envanter, yetki matrisi, loglama, güncelleme ve geri yükleme kayıtları düzenli raporlanabilecek bir yapıya dönüştürülür.',
      },
    ],
    process: standardProcess('kurumsal altyapı'),
    technologies: [
      { name: 'Active Directory', description: 'Merkezi kimlik, cihaz ve politika yönetimi' },
      { name: 'Hypervisor', description: 'Kaynakların verimli ve izole kullanımı' },
      { name: 'RAID & SAN/NAS', description: 'Performans ve veri sürekliliği odaklı depolama' },
      { name: 'VLAN & VPN', description: 'Segmentasyon ve güvenli uzak erişim' },
      { name: 'SNMP & Syslog', description: 'Merkezi durum ve olay görünürlüğü' },
      { name: '3-2-1 Yedekleme', description: 'Ayrı ortam ve konumlarda koruma kopyaları' },
    ],
    relatedServices: [related.systems, related.network, related.security, related.support],
    faq: [
      {
        id: 'altyapi-kesif',
        question: 'Kurumsal altyapı keşfi ne kadar sürer?',
        answer:
          'Süre; lokasyon, cihaz ve kritik uygulama sayısına bağlıdır. İlk görüşmede kapsam belirlenir; yerinde inceleme, envanter çıkarma ve ölçümler tamamlandıktan sonra bulgular ile öncelikli aksiyonlar paylaşılır.',
      },
      {
        id: 'mevcut-koruma',
        question: 'Mevcut cihazlarımız kullanılmaya devam edebilir mi?',
        answer:
          'Performans, üretici desteği, güvenlik güncellemeleri ve iş yükü uygunluğu doğrulanır. Sağlıklı bileşenler hedef mimariye dahil edilir; yalnızca risk veya kapasite gerekçesi bulunan parçalar için yenileme önerilir.',
      },
      {
        id: 'kesinti',
        question: 'Geçiş sırasında iş sürekliliği nasıl korunur?',
        answer:
          'Bağımlılıklar ve bakım pencereleri belirlenir, yedek alınır, pilot geçiş yapılır ve her kritik adım için geri dönüş planı hazırlanır. Kullanıcı iletişimi ile teknik doğrulama aynı takvimde yürütülür.',
      },
      {
        id: 'dokuman',
        question: 'Proje sonunda hangi belgeler teslim edilir?',
        answer:
          'Kapsama göre envanter, mantıksal ve fiziksel topoloji, IP planı, yapılandırma özeti, garanti bilgileri, erişim sorumlulukları ve temel operasyon prosedürleri teslim edilir.',
      },
      {
        id: 'olcek',
        question: 'Altyapının ölçeklenebilir olduğu nasıl doğrulanır?',
        answer:
          'İş yükü ölçümleri, kapasite eşikleri ve büyüme senaryoları birlikte değerlendirilir. İşlemci, bellek, depolama, port ve lisans genişleme seçenekleri tasarım sırasında belgelenir.',
      },
      {
        id: 'destek',
        question: 'Kurulum sonrasında bakım ve destek sağlanıyor mu?',
        answer:
          'Evet. İhtiyaca göre uzaktan destek, yerinde müdahale, periyodik bakım, izleme ve raporlama kapsamı oluşturulabilir; sorumluluk ve hizmet saatleri teklif aşamasında netleştirilir.',
      },
    ],
    seoTitle: 'Kurumsal Altyapı Çözümleri İzmir | DincerTech',
    seoDescription:
      'Sunucu, ağ, depolama ve güvenliği tek mimaride buluşturan ölçeklenebilir kurumsal altyapı çözümleri. İzmir’de keşif, tasarım, kurulum ve destek.',
  },
  {
    slug: 'bulut',
    title: 'Bulut Çözümleri',
    eyebrow: 'Güvenli ve esnek kaynaklar',
    icon: 'cloud',
    shortDescription:
      'Uygulama ve verilerinizi iş gereksinimine uygun özel, genel veya hibrit bulut mimarisine taşıyoruz. Kapasiteyi esnek kullanırken erişim, maliyet ve veri koruma politikalarını kontrol altında tutuyoruz.',
    description: [
      'Buluta geçiş, sunucuları başka bir veri merkezine taşımaktan daha kapsamlıdır. Uygulama bağımlılıkları, veri sınıfları, erişim modeli, lisanslar ve geri dönüş beklentileri anlaşılmadan yapılan geçişler maliyet ve performans sürprizleri doğurur. DincerTech önce hangi iş yükünün neden taşınacağını belirler; yerinde kalması gereken sistemlerle buluta uygun servisleri aynı yol haritasında değerlendirir.',
      'Genel, özel ve hibrit bulut seçenekleri; güvenlik, gecikme, mevzuat, operasyon yetkinliği ve toplam maliyet üzerinden karşılaştırılır. Kimlik doğrulama, şifreli bağlantı, yedekleme, loglama ve kaynak sınırları tasarımın başında tanımlanır. Böylece kullanıcılar ihtiyaç duydukları servise güvenli biçimde ulaşırken teknik ekip kaynak tüketimini ve olayları merkezi olarak izler.',
      'Geçiş sonrasında kapasite, kullanılabilirlik ve maliyet göstergeleri düzenli takip edilir. Atıl kaynaklar, beklenmeyen trafik ve eksik koruma noktaları raporlanır. Bulut altyapısı tek seferlik kurulum değil, iş yükleri değiştikçe ölçülüp iyileştirilen yönetilebilir bir işletim modeli haline gelir.',
    ],
    trustPoints: ['İş yükü bazlı geçiş', 'Maliyet görünürlüğü', 'Şifreli hibrit erişim'],
    highlights: [
      {
        icon: 'cloud',
        title: 'Esnek kapasite',
        description:
          'İş yükünün dönemsel ihtiyacına göre kaynak büyütülür veya küçültülür; donanım tedarik süresi beklenmez.',
      },
      {
        icon: 'key',
        title: 'Güvenli erişim',
        description:
          'Kimlik, çok faktörlü doğrulama ve en az yetki politikaları kullanıcı erişiminin merkezine yerleştirilir.',
      },
      {
        icon: 'bar-chart',
        title: 'Maliyet kontrolü',
        description:
          'Kaynak etiketleri, bütçe eşikleri ve kullanım raporlarıyla bulut harcamalarının hangi servisten doğduğu izlenir.',
      },
      {
        icon: 'refresh',
        title: 'İş sürekliliği',
        description:
          'Yedekleme ve coğrafi kopya seçenekleri kritik sistemlerin kabul edilebilir geri dönüş hedeflerine göre seçilir.',
      },
    ],
    scope: [
      {
        icon: 'activity',
        title: 'Bulut uygunluk analizi',
        description:
          'Uygulamalar; bağımlılık, gecikme, veri hassasiyeti, lisans ve kaynak kullanımı açısından sınıflandırılır.',
      },
      {
        icon: 'route',
        title: 'Geçiş yol haritası',
        description:
          'Hızlı kazanımlar, kritik bağımlılıklar, pilot iş yükleri ve geri dönüş adımları öncelikli bir takvime dönüştürülür.',
      },
      {
        icon: 'cloud',
        title: 'Hibrit mimari',
        description:
          'Yerel servislerle bulut kaynakları arasında güvenli bağlantı, ad çözümleme ve kimlik bütünlüğü sağlanır.',
      },
      {
        icon: 'server',
        title: 'Sanal sunucu kurulumu',
        description:
          'İş yüküne uygun işlem, bellek, disk, ağ ve kullanılabilirlik seçenekleri standart şablonlarla devreye alınır.',
      },
      {
        icon: 'users',
        title: 'Kimlik entegrasyonu',
        description:
          'Merkezi kullanıcı yaşam döngüsü, güçlü doğrulama ve koşullu erişim kuralları uygulanır.',
      },
      {
        icon: 'archive',
        title: 'Bulut yedekleme',
        description:
          'Saklama süresi, değişmez kopya, şifreleme ve geri yükleme testleri veri önemine göre yapılandırılır.',
      },
      {
        icon: 'shield',
        title: 'Güvenlik sertleştirme',
        description:
          'Açık servisler, ağ kuralları, yönetim erişimleri, anahtarlar ve log kaynakları güvenli temel standarda getirilir.',
      },
      {
        icon: 'gauge',
        title: 'Kapasite ve maliyet izleme',
        description:
          'Performans eşikleri, bütçe uyarıları ve kaynak sahipliği düzenli raporlama için tanımlanır.',
      },
    ],
    architecture: {
      title: 'Yerel sistem ile bulut arasında kontrollü hibrit akış',
      description:
        'Kullanıcı kimliği merkezi olarak doğrulanır; trafik şifreli bağlantı üzerinden uygun yerel ya da bulut iş yüküne yönlenir. Veriler bağımsız koruma katmanına kopyalanır.',
      nodes: [
        { icon: 'users', label: 'Kullanıcı', detail: 'MFA · rol bazlı erişim' },
        { icon: 'server', label: 'Yerel sistem', detail: 'Kritik iş yükleri' },
        { icon: 'lock', label: 'Güvenli bağlantı', detail: 'VPN · şifreleme' },
        { icon: 'cloud', label: 'Bulut servisleri', detail: 'Esnek kaynaklar' },
        { icon: 'archive', label: 'Koruma kopyası', detail: 'Yedek · geri dönüş' },
      ],
      outcome:
        'Sonuç: doğru iş yükü doğru platformda, tek görünürlük ve güvenlik modeliyle çalışır',
    },
    benefits: [
      {
        icon: 'gauge',
        title: 'Hızlı kaynak sağlama',
        description:
          'Yeni proje ve test ortamları uzun donanım süreçleri olmadan standartlara uygun biçimde devreye alınır.',
      },
      {
        icon: 'bar-chart',
        title: 'Şeffaf tüketim',
        description:
          'Birim, uygulama veya proje bazında tüketim izlenerek bütçe sapmalarına erken müdahale edilir.',
      },
      {
        icon: 'refresh',
        title: 'Esnek süreklilik',
        description:
          'Yedek ve ikincil bölge seçenekleri, kritik servislerin hedeflenen sürelerde geri dönmesini destekler.',
      },
      {
        icon: 'users',
        title: 'Her yerden çalışma',
        description:
          'Kullanıcılar uygun kimlik ve cihaz kontrolleriyle ofis dışından da kurumsal kaynaklara güvenle ulaşır.',
      },
      {
        icon: 'shield',
        title: 'Standart güvenlik',
        description:
          'Kaynakların ortak güvenli şablonlarla açılması yanlış yapılandırma ve kontrolsüz internet erişimi riskini azaltır.',
      },
      {
        icon: 'blocks',
        title: 'Kolay ölçeklenme',
        description:
          'Yeni lokasyon, kullanıcı ve servis talepleri mevcut mimariyi bozmayacak modüler bileşenlerle karşılanır.',
      },
    ],
    useCases: [
      {
        sector: 'Profesyonel hizmet',
        title: 'Güvenli uzaktan çalışma',
        need: 'Dağıtık ekiplerin dosya ve uygulamalara farklı cihazlardan erişmesi gerekir.',
        solution:
          'Merkezi kimlik, çok faktörlü doğrulama, koşullu erişim ve yönetilen dosya servisleriyle güvenli çalışma alanı kurulur.',
      },
      {
        sector: 'Perakende',
        title: 'Şubeler için merkezi uygulama',
        need: 'Çok sayıda lokasyonda ayrı sunucu yönetmek maliyet ve tutarsızlık oluşturur.',
        solution:
          'Uygulama merkezi bulut ortamında çalıştırılır; şubeler şifreli bağlantı ve izlenen erişim politikalarıyla aynı servisi kullanır.',
      },
      {
        sector: 'Üretim',
        title: 'Hibrit iş yükü',
        need: 'Üretime yakın sistemler yerelde kalırken raporlama ve yedek kapasitesinin esnek olması beklenir.',
        solution:
          'Gecikmeye duyarlı uygulamalar yerelde tutulur, seçilen veri ve servisler güvenli hat üzerinden buluta genişletilir.',
      },
      {
        sector: 'Proje ekibi',
        title: 'Geçici yüksek kapasite',
        need: 'Kısa süreli analiz veya geliştirme işi için kalıcı donanım yatırımı uygun değildir.',
        solution:
          'Süre ve bütçe sınırları tanımlanmış bulut kaynakları açılır; proje sonunda veri koruma planına göre kaynaklar kapatılır.',
      },
    ],
    process: standardProcess('bulut dönüşümü'),
    technologies: [
      { name: 'IaaS & PaaS', description: 'İş yüküne göre altyapı veya yönetilen servis seçimi' },
      { name: 'Site-to-Site VPN', description: 'Yerel ağ ile şifreli bulut bağlantısı' },
      { name: 'MFA & SSO', description: 'Güçlü ve merkezi kullanıcı doğrulama' },
      { name: 'Object Storage', description: 'Ölçeklenebilir dosya ve yedek saklama' },
      { name: 'Encryption', description: 'Aktarımda ve saklamada veri şifreleme' },
      { name: 'Cost Monitoring', description: 'Bütçe, etiket ve tüketim görünürlüğü' },
    ],
    relatedServices: [related.systems, related.security, related.mail, related.support],
    faq: [
      {
        id: 'bulut-tur',
        question: 'Hangi bulut modeli işletmemiz için uygundur?',
        answer:
          'Veri hassasiyeti, uygulama gecikmesi, mevzuat, mevcut yatırım ve operasyon kapasitesi değerlendirilir. Bazı iş yükleri genel buluta, bazıları özel veya yerel ortama daha uygundur; çoğu işletmede hibrit model dengeli sonuç verir.',
      },
      {
        id: 'bulut-maliyet',
        question: 'Bulut her zaman daha ekonomik midir?',
        answer:
          'Hayır. Ekonomi; doğru boyutlandırma, çalışma süresi, veri trafiği, lisans ve yönetim giderlerine bağlıdır. Kaynaklar sürekli açık ve gereğinden büyükse maliyet artabilir; bu nedenle kullanım ve bütçe düzenli izlenmelidir.',
      },
      {
        id: 'bulut-guvenlik',
        question: 'Bulutta veri güvenliği nasıl sağlanır?',
        answer:
          'Sorumluluklar servis modeline göre paylaşılır. Güçlü kimlik doğrulama, en az yetki, şifreleme, ağ kısıtları, loglama, yedekleme ve yapılandırma denetimi müşteri tarafında planlanması gereken temel kontrollerdir.',
      },
      {
        id: 'bulut-gecis',
        question: 'Geçiş sırasında uygulamalar durur mu?',
        answer:
          'Kesinti süresi uygulamanın mimarisine bağlıdır. Replikasyon, aşamalı veri kopyalama, pilot kullanıcı ve planlı son eşitleme yöntemleriyle iş etkisi azaltılır; kritik geçişler için geri dönüş planı hazırlanır.',
      },
      {
        id: 'bulut-yedek',
        question: 'Bulutta çalışan sistem ayrıca yedeklenmeli mi?',
        answer:
          'Evet. Platform sürekliliği, yanlış silme veya fidye yazılımı gibi mantıksal veri kayıplarını her zaman karşılamaz. Saklama, değişmezlik ve bağımsız geri yükleme hedeflerine uygun ayrı yedek politikası gerekir.',
      },
      {
        id: 'bulut-yonetim',
        question: 'Geçişten sonra kaynakları kim yönetir?',
        answer:
          'Sorumluluk modeli proje başında belirlenir. İşletmenin ekibi yönetebilir veya izleme, güncelleme, yedek kontrolü, maliyet takibi ve olay müdahalesi için yönetilen hizmet kapsamı oluşturulabilir.',
      },
    ],
    seoTitle: 'Bulut Çözümleri ve Hibrit Bulut Altyapısı | DincerTech',
    seoDescription:
      'İş yükü analizi, hibrit bulut tasarımı, güvenli geçiş, yedekleme ve maliyet yönetimi. İzmir işletmeleri için ölçeklenebilir bulut çözümleri.',
  },
  {
    slug: 'sanallastirma',
    title: 'Sanallaştırma Çözümleri',
    eyebrow: 'Kaynak verimliliği ve süreklilik',
    icon: 'blocks',
    shortDescription:
      'Fiziksel sunucu kaynaklarını güvenli biçimde paylaştıran, kolay yönetilen ve büyüyebilen sanal platformlar kuruyoruz. İş yüklerini izole ederken kapasiteyi verimli kullanıyor, bakım ve geri dönüş süreçlerini hızlandırıyoruz.',
    description: [
      'Sanallaştırma, tek fiziksel sunucu üzerinde birden fazla işletim sistemi çalıştırmaktan ibaret değildir. İş yüklerinin kaynak profili, depolama gecikmesi, ağ ayrımı, lisanslama ve yüksek erişilebilirlik beklentisi birlikte planlanmalıdır. DincerTech mevcut sunucuları ölçerek hangi uygulamanın ne kadar CPU, bellek, disk ve ağ kaynağı tükettiğini görünür hale getirir.',
      'Hedef platform; tek host, küme veya hiper bütünleşik yapı seçenekleri arasından iş sürekliliği ve bütçe dengesine göre seçilir. Yönetim ağı, sanal makine ağları, depolama trafiği ve yedekleme akışı birbirinden ayrılır. Kapasite rezervleri, arıza halinde diğer hostların iş yükünü karşılayabileceği biçimde hesaplanır.',
      'Fizikselden sanala veya platformlar arası geçişlerde uygulama bağımlılıkları, veri tutarlılığı ve bakım pencereleri korunur. Teslim sonrasında sanal makine şablonları, isimlendirme, snapshot kullanımı, güncelleme ve yedekleme kuralları standartlaştırılır; kontrolsüz sanal makine çoğalmasının önüne geçilir.',
    ],
    trustPoints: ['Ölçülmüş kaynak planı', 'İzole iş yükleri', 'Test edilmiş geri dönüş'],
    highlights: [
      {
        icon: 'gauge',
        title: 'Kaynak verimliliği',
        description:
          'İşlemci, bellek ve depolama kapasitesi iş yükleri arasında ölçülebilir biçimde paylaştırılır.',
      },
      {
        icon: 'refresh',
        title: 'Hızlı geri dönüş',
        description:
          'Sanal makine yedekleri ve standart şablonlar servislerin yeniden devreye alınmasını kolaylaştırır.',
      },
      {
        icon: 'settings',
        title: 'Merkezi yönetim',
        description: 'Hostlar, sanal makineler, ağlar ve kapasite tek yönetim düzleminden izlenir.',
      },
      {
        icon: 'blocks',
        title: 'Kolay büyüme',
        description:
          'Yeni iş yükleri standartlara uygun açılır; gerektiğinde küme kapasitesi yeni hostlarla genişletilir.',
      },
    ],
    scope: [
      {
        icon: 'activity',
        title: 'Kaynak analizi',
        description:
          'CPU, RAM, disk gecikmesi, IOPS, ağ ve büyüme eğilimleri iş yükü bazında ölçülür.',
      },
      {
        icon: 'layers',
        title: 'Platform tasarımı',
        description:
          'Host, küme, yönetim, ağ, depolama ve lisans bileşenleri tek hedef mimaride boyutlandırılır.',
      },
      {
        icon: 'server',
        title: 'Host kurulumu',
        description:
          'Firmware, hypervisor, zaman, yönetim erişimi ve güvenli temel ayarlar standartlaştırılır.',
      },
      {
        icon: 'network',
        title: 'Sanal ağlar',
        description:
          'Yönetim, kullanıcı, depolama, taşıma ve yedekleme trafiği uygun VLAN ve port gruplarına ayrılır.',
      },
      {
        icon: 'database',
        title: 'Paylaşımlı depolama',
        description:
          'Performans, yedeklilik ve kapasite gereksinimine göre SAN, NAS veya yerel dağıtık depolama planlanır.',
      },
      {
        icon: 'route',
        title: 'İş yükü taşıma',
        description:
          'Fiziksel ve sanal sistemler uygulama bağımlılıkları korunarak kontrollü dalgalar halinde taşınır.',
      },
      {
        icon: 'archive',
        title: 'Yedek entegrasyonu',
        description:
          'Uygulama tutarlı yedek, saklama, değişmezlik ve düzenli geri yükleme testi politikaları kurulur.',
      },
      {
        icon: 'file-text',
        title: 'Standart ve dokümantasyon',
        description:
          'Sanal makine açma, kaynak artırma, snapshot, güncelleme ve kapasite eşikleri belgelenir.',
      },
    ],
    architecture: {
      title: 'Fiziksel kaynaklardan izole sanal iş yüklerine',
      description:
        'Birden fazla fiziksel host ortak yönetim ve depolama katmanında birleşir. Kaynak havuzu, sanal makinelerin ihtiyacına göre paylaştırılır; izleme ve yedekleme tüm katmanı korur.',
      nodes: [
        { icon: 'server', label: 'Host kümesi', detail: 'CPU · RAM · NIC' },
        { icon: 'layers', label: 'Hypervisor', detail: 'İzolasyon · planlama' },
        { icon: 'blocks', label: 'Sanal makineler', detail: 'Uygulama · veritabanı' },
        { icon: 'database', label: 'Depolama', detail: 'Yedekli · hızlı' },
        { icon: 'archive', label: 'Yedekleme', detail: 'Kopya · geri yükleme' },
      ],
      outcome:
        'Sonuç: fiziksel kaynaklar dengeli kullanılır, iş yükleri kolay taşınır ve merkezi yönetilir',
    },
    benefits: [
      {
        icon: 'bar-chart',
        title: 'Daha yüksek kullanım',
        description:
          'Atıl fiziksel kapasite konsolide edilerek donanım, enerji ve bakım kaynakları daha verimli kullanılır.',
      },
      {
        icon: 'refresh',
        title: 'Planlı bakım',
        description:
          'Uygun küme mimarisinde iş yükleri hostlar arasında taşınarak bakımın servis etkisi azaltılır.',
      },
      {
        icon: 'gauge',
        title: 'Hızlı servis açma',
        description:
          'Onaylı şablonlar yeni sunucu taleplerini tekrarlanabilir ve güvenli hale getirir.',
      },
      {
        icon: 'shield',
        title: 'İş yükü izolasyonu',
        description:
          'Sanal ağ ve kaynak sınırları farklı uygulamaların birbirini etkileme riskini sınırlar.',
      },
      {
        icon: 'activity',
        title: 'Kapasite görünürlüğü',
        description:
          'Tüketim, rezerv ve büyüme eğilimleri izlenerek yatırım zamanı veriyle belirlenir.',
      },
      {
        icon: 'archive',
        title: 'Kolay veri koruma',
        description:
          'Sanal makine düzeyindeki yedekleme, bütün sistemin ve seçili verinin geri alınmasını hızlandırır.',
      },
    ],
    useCases: [
      {
        sector: 'KOBİ',
        title: 'Sunucu konsolidasyonu',
        need: 'Az kullanılan çok sayıda fiziksel sunucu enerji, garanti ve yönetim maliyetini artırır.',
        solution:
          'İş yükleri ölçülüp uygun host kümesinde birleştirilir; kritik kaynaklar için rezerv ve yedekleme politikası tanımlanır.',
      },
      {
        sector: 'Yazılım ekibi',
        title: 'Test ve geliştirme ortamları',
        need: 'Ekiplerin kontrollü ve tekrar kurulabilir geçici sistemlere hızlı erişmesi gerekir.',
        solution:
          'Şablonlar ve izole sanal ağlarla standart ortamlar hazırlanır; kaynak ve yaşam süresi sınırları yönetilir.',
      },
      {
        sector: 'Üretim',
        title: 'Kritik uygulama sürekliliği',
        need: 'Tek fiziksel sunucu arızası üretim planlama veya veri toplama servisini durdurabilir.',
        solution:
          'Yedekli host, depolama ve ağ tasarımıyla sanal iş yüklerinin başka kaynakta yeniden başlaması sağlanır.',
      },
      {
        sector: 'Çok lokasyonlu yapı',
        title: 'Şube sunucularının merkezileştirilmesi',
        need: 'Şubelerdeki küçük sunucuların bakımı ve yedek kontrolü tutarsız yürütülür.',
        solution:
          'Uygun servisler merkezdeki sanal platforma taşınır; bağlantı, yerel süreklilik ve erişim gereksinimleri ayrıca planlanır.',
      },
    ],
    process: standardProcess('sanallaştırma platformu'),
    technologies: [
      { name: 'VMware vSphere', description: 'Desteklenen ortamlarda kurumsal sanallaştırma' },
      { name: 'Microsoft Hyper-V', description: 'Windows ekosistemiyle bütünleşik platform' },
      { name: 'High Availability', description: 'Host arızasında otomatik yeniden başlatma' },
      { name: 'Live Migration', description: 'Planlı bakım için çalışan iş yükü taşıma' },
      { name: 'SAN & NAS', description: 'Paylaşımlı ve yedekli veri katmanı' },
      { name: 'Application-aware Backup', description: 'Uygulama tutarlı sanal makine koruması' },
    ],
    relatedServices: [related.systems, related.network, related.security, related.support],
    faq: [
      {
        id: 'sanallastirma-nedir',
        question: 'Sanallaştırma hangi işletmeler için uygundur?',
        answer:
          'Birden fazla sunucu iş yükü bulunan, kaynak kullanımını artırmak, yönetimi merkezileştirmek veya iş sürekliliğini geliştirmek isteyen işletmeler için uygundur. Tek bir küçük uygulamada fayda ve maliyet ayrıca değerlendirilmelidir.',
      },
      {
        id: 'vmware-hyperv',
        question: 'VMware mi Hyper-V mi seçilmelidir?',
        answer:
          'Seçim mevcut lisanslar, ekip yetkinliği, iş yükü desteği, otomasyon, yedekleme entegrasyonu ve büyüme beklentisine göre yapılır. Marka tercihi yerine toplam mimari ve yaşam döngüsü maliyeti karşılaştırılmalıdır.',
      },
      {
        id: 'performans',
        question: 'Sanallaştırma performans kaybına yol açar mı?',
        answer:
          'Doğru boyutlandırılmış modern platformlarda ek yük çoğu kurumsal iş yükü için sınırlıdır. Asıl risk CPU, RAM veya özellikle depolama gecikmesinin yanlış hesaplanmasıdır; bu nedenle ölçüm ve kapasite rezervi gerekir.',
      },
      {
        id: 'ha-yedek',
        question: 'Yüksek erişilebilirlik yedekleme yerine geçer mi?',
        answer:
          'Hayır. Yüksek erişilebilirlik donanım arızasında servisin başka hostta başlamasını sağlar; silinen, bozulan veya şifrelenen veriyi geri getirmez. Ayrı, tercihen değişmez yedek kopyaları gerekir.',
      },
      {
        id: 'snapshot',
        question: 'Snapshot uzun süreli yedek olarak kullanılabilir mi?',
        answer:
          'Snapshot kısa süreli değişiklik ve geri dönüş kolaylığı içindir; ana veriyle aynı platforma bağlıdır ve büyüdükçe performansı etkileyebilir. Düzenli yedekleme politikasının yerini tutmaz.',
      },
      {
        id: 'tasima',
        question: 'Fiziksel sunucular sanala kesintisiz taşınabilir mi?',
        answer:
          'Bazı iş yüklerinde veri ön kopyalama ile kesinti çok azaltılabilir; ancak uygulama tutarlılığı ve son geçiş için genellikle kontrollü bakım penceresi gerekir. Her sistem için bağımlılık ve geri dönüş planı hazırlanır.',
      },
    ],
    seoTitle: 'Sanallaştırma Çözümleri İzmir | VMware ve Hyper-V',
    seoDescription:
      'Sunucu konsolidasyonu, VMware ve Hyper-V tasarımı, yüksek erişilebilirlik, geçiş ve yedekleme entegrasyonu için kurumsal sanallaştırma çözümleri.',
  },
  {
    slug: 'yedekleme-felaket-kurtarma',
    title: 'Veri Yedekleme ve Felaket Kurtarma',
    eyebrow: 'Ölçülebilir iş sürekliliği',
    icon: 'archive',
    shortDescription:
      'Verinizi yalnızca kopyalamıyor; silinme, arıza, saldırı ve lokasyon kaybı senaryolarında nasıl geri döneceğinizi planlıyoruz. RPO ve RTO hedeflerine dayanan, izlenen ve düzenli test edilen koruma mimarileri kuruyoruz.',
    description: [
      'Yedekleme işlemin başarılı görünmesi, verinin ihtiyaç anında geri alınabileceği anlamına gelmez. Kritik sistemlerin hangileri olduğu, ne kadar veri kaybının kabul edilebildiği ve operasyonun kaç saat içinde devam etmesi gerektiği belirlenmeden alınan kopyalar iş hedefini karşılamayabilir. DincerTech koruma planını uygulama önem sınıfı, RPO ve RTO hedefleri üzerinden kurar.',
      'Kaynak sistem, yerel hızlı geri dönüş kopyası ve ayrı konumdaki koruma kopyası birlikte düşünülür. Fidye yazılımına karşı değişmez saklama, yönetim hesaplarının ayrılması, aktarım ve depolama şifrelemesi gibi kontroller uygulanır. Yedek penceresi üretim performansını bozmayacak biçimde planlanırken saklama süreleri kapasite ve mevzuat ihtiyacıyla dengelenir.',
      'Felaket kurtarma planı yalnızca teknik bağlantı şeması değildir. Kimin karar vereceği, hangi servisin önce açılacağı, DNS ve kullanıcı erişiminin nasıl yönleneceği, doğrulamanın kim tarafından yapılacağı belgelenir. Düzenli geri yükleme ve masa başı tatbikatlarıyla planın güncel ve uygulanabilir kalması sağlanır.',
    ],
    trustPoints: ['3-2-1 koruma yaklaşımı', 'Değişmez kopya', 'Düzenli geri yükleme testi'],
    highlights: [
      {
        icon: 'archive',
        title: 'Çok katmanlı kopya',
        description:
          'Yerel hızlı dönüş ile ayrı ortam ve konumdaki koruma kopyaları aynı politikada buluşur.',
      },
      {
        icon: 'lock',
        title: 'Saldırıya dayanıklılık',
        description:
          'Değişmez saklama, ayrılmış yönetim ve şifreleme yedeklerin saldırgan tarafından silinmesini zorlaştırır.',
      },
      {
        icon: 'refresh',
        title: 'Ölçülebilir geri dönüş',
        description:
          'RPO ve RTO hedefleri her uygulama için iş etkisine göre tanımlanır ve test sonuçlarıyla doğrulanır.',
      },
      {
        icon: 'file-text',
        title: 'Uygulanabilir plan',
        description:
          'Teknik adımlar, kişiler, sıralama ve iletişim kararları felaket anında izlenecek prosedüre dönüştürülür.',
      },
    ],
    scope: [
      {
        icon: 'database',
        title: 'Veri sınıflandırma',
        description:
          'Uygulama ve veri setleri iş etkisine göre kritik, önemli ve standart koruma sınıflarına ayrılır.',
      },
      {
        icon: 'gauge',
        title: 'RPO / RTO analizi',
        description:
          'Kabul edilebilir veri kaybı ve servis dönüş süresi iş birimleriyle netleştirilir.',
      },
      {
        icon: 'archive',
        title: 'Yedekleme tasarımı',
        description:
          'Tam, artımlı, sentetik ve uygulama tutarlı yöntemler veri değişim hızına göre seçilir.',
      },
      {
        icon: 'cloud',
        title: 'Uzak kopya',
        description:
          'Yerel olaylardan etkilenmeyecek ikinci konum veya bulut saklama katmanı yapılandırılır.',
      },
      {
        icon: 'lock',
        title: 'Değişmez saklama',
        description:
          'Belirli süre boyunca silinemeyen ve değiştirilemeyen kopyalar fidye yazılımı riskine karşı korunur.',
      },
      {
        icon: 'refresh',
        title: 'Geri yükleme testleri',
        description:
          'Dosya, sanal makine, veritabanı ve tam servis dönüş senaryoları takvimli olarak doğrulanır.',
      },
      {
        icon: 'route',
        title: 'Felaket kurtarma akışı',
        description:
          'Servis açılış sırası, ağ yönlendirme, kimlik, DNS ve kullanıcı kabul adımları belgelenir.',
      },
      {
        icon: 'bar-chart',
        title: 'Raporlama ve alarm',
        description:
          'Başarısız iş, kapasite, süre ve geri yükleme testi sonuçları takip edilebilir raporlara dönüştürülür.',
      },
    ],
    architecture: {
      title: 'Kaynaktan doğrulanmış geri dönüş noktasına',
      description:
        'Üretim verisi önce hızlı yerel depoya, ardından şifreli ve değişmez uzak kopyaya aktarılır. İzleme katmanı işlerin tamamlanmasını doğrular; test alanı kopyaların gerçekten açılabildiğini gösterir.',
      nodes: [
        { icon: 'server', label: 'Kaynak sistem', detail: 'Sunucu · SaaS · veri' },
        { icon: 'archive', label: 'Yerel kopya', detail: 'Hızlı geri dönüş' },
        { icon: 'lock', label: 'Değişmez kopya', detail: 'Ayrı yetki alanı' },
        { icon: 'cloud', label: 'Uzak konum', detail: 'Coğrafi ayrım' },
        { icon: 'check-circle', label: 'Geri yükleme testi', detail: 'Doğrulanmış sonuç' },
      ],
      outcome:
        'Sonuç: yedek işinin başarısı değil, iş servisinin hedef sürede geri dönebilmesi ölçülür',
    },
    benefits: [
      {
        icon: 'refresh',
        title: 'Hızlı toparlanma',
        description:
          'Önceliği ve geri dönüş adımları bilinen servisler olay sırasında deneme yanılma olmadan devreye alınır.',
      },
      {
        icon: 'shield',
        title: 'Fidye yazılımı direnci',
        description:
          'Üretim kimliklerinden ayrılmış ve değişmez kopyalar saldırının bütün yedekleri etkileme riskini azaltır.',
      },
      {
        icon: 'database',
        title: 'Düşük veri kaybı',
        description:
          'Yedek sıklığı iş ihtiyacına göre ayarlanarak kritik sistemlerde kabul edilebilir veri kaybı sınırı korunur.',
      },
      {
        icon: 'file-text',
        title: 'Denetim kanıtı',
        description:
          'İş raporları, saklama politikaları ve geri yükleme testleri veri koruma sürecini doğrulanabilir hale getirir.',
      },
      {
        icon: 'bar-chart',
        title: 'Kontrollü kapasite',
        description:
          'Değişim oranı ve saklama süreleri izlenerek depo dolmadan önce kapasite ihtiyacı tahmin edilir.',
      },
      {
        icon: 'users',
        title: 'Net sorumluluk',
        description:
          'Felaket anındaki karar, iletişim ve teknik uygulama rolleri önceden tanımlanarak koordinasyon hızlanır.',
      },
    ],
    useCases: [
      {
        sector: 'Üretim',
        title: 'ERP ve üretim verisi koruması',
        need: 'Sipariş, stok ve üretim kayıtlarının kaybı operasyonu ve sevkiyatı doğrudan etkiler.',
        solution:
          'Veritabanı tutarlı sık yedek, yerel hızlı dönüş ve değişmez uzak kopya birlikte uygulanır; geri dönüş sırası test edilir.',
      },
      {
        sector: 'Hizmet işletmesi',
        title: 'Fidye yazılımı sonrası dönüş',
        need: 'Etki alanı hesapları ele geçirildiğinde çevrimiçi kopyaların da silinmesi riski vardır.',
        solution:
          'Ayrı yönetim yetkileri, değişmez depo ve temiz test alanı kullanılarak güvenilir geri dönüş noktası korunur.',
      },
      {
        sector: 'Çok lokasyonlu yapı',
        title: 'Şube verilerinin merkezi korunması',
        need: 'Şubelerdeki yerel dosya ve uygulama verileri farklı yöntemlerle ve düzensiz yedeklenir.',
        solution:
          'Veri şifreli hatlarla merkezi koruma sistemine alınır; bağlantı ve iş penceresine uygun politikalar lokasyon bazında izlenir.',
      },
      {
        sector: 'Bulut kullanan ekip',
        title: 'SaaS verisi geri alma',
        need: 'Yanlış silinen posta, dosya veya kullanıcı verisinin yerleşik saklama süresi dışında geri dönmesi gerekir.',
        solution:
          'Bulut uygulamasından bağımsız kopya alınır; kullanıcı ve öğe bazlı arama ile kontrollü geri yükleme akışı kurulur.',
      },
    ],
    process: standardProcess('veri koruma ve felaket kurtarma'),
    technologies: [
      { name: '3-2-1-1-0', description: 'Ayrı ortam, konum, değişmez kopya ve doğrulama' },
      { name: 'Immutable Storage', description: 'Süreli silme ve değişiklik koruması' },
      { name: 'Application-aware', description: 'Veritabanı ve uygulama tutarlı yedek' },
      { name: 'Encryption', description: 'Aktarım ve saklamada güçlü şifreleme' },
      { name: 'Replication', description: 'Kritik iş yükleri için sık veri kopyalama' },
      { name: 'Recovery Testing', description: 'Planlı ve kayıtlı geri yükleme doğrulaması' },
    ],
    relatedServices: [related.systems, related.security, related.support, related.mail],
    faq: [
      {
        id: 'rpo-rto',
        question: 'RPO ve RTO ne anlama gelir?',
        answer:
          'RPO kabul edilebilecek en fazla veri kaybı aralığını, RTO ise servisin olaydan sonra hedeflenen yeniden çalışma süresini ifade eder. İki değer de teknik varsayımla değil, iş etkisi ve bütçeyle birlikte belirlenir.',
      },
      {
        id: '321',
        question: '3-2-1 yedekleme kuralı nedir?',
        answer:
          'Verinin en az üç kopyasının, iki farklı ortamda ve bir kopyasının ayrı konumda tutulmasını önerir. Güncel yaklaşım değişmez ya da çevrimdışı kopya ile geri yükleme hatası bulunmadığının doğrulanmasını da ekler.',
      },
      {
        id: 'bulut-yeterli',
        question: 'Bulut senkronizasyonu yedekleme sayılır mı?',
        answer:
          'Senkronizasyon erişim ve iş birliği sağlar ancak yanlış silme, şifreleme veya hesap ele geçirme diğer kopyalara hızla yayılabilir. Geçmiş sürümleri belirli süre saklayan, bağımsız yönetilen ve test edilen yedek gerekir.',
      },
      {
        id: 'test-siklik',
        question: 'Geri yükleme testleri ne sıklıkla yapılmalıdır?',
        answer:
          'Sıklık sistem kritikliğine ve değişim hızına göre belirlenir. Kritik sistemler için daha sık otomatik doğrulama ve planlı tam dönüş testi; standart veriler için dönemsel örnek geri yükleme uygulanabilir.',
      },
      {
        id: 'saklama',
        question: 'Yedekler ne kadar süre saklanmalıdır?',
        answer:
          'Operasyonel ihtiyaç, yasal yükümlülük, veri değişim oranı ve depolama bütçesi birlikte değerlendirilir. Günlük, haftalık, aylık ve yıllık kopyalar farklı saklama süreleriyle kademeli olarak planlanabilir.',
      },
      {
        id: 'dr-tatbikat',
        question: 'Felaket kurtarma tatbikatı üretimi etkiler mi?',
        answer:
          'İyi tasarlanmış tatbikat izole ağda veya kontrollü bakım penceresinde yapılır. Önce masa başı senaryo, ardından seçili servis geri dönüşü ve son olarak bütünleşik test uygulanarak risk kademeli yönetilir.',
      },
    ],
    seoTitle: 'Veri Yedekleme ve Felaket Kurtarma Çözümleri | DincerTech',
    seoDescription:
      '3-2-1 yedekleme, değişmez kopya, RPO/RTO planlama ve test edilmiş felaket kurtarma çözümleriyle kritik verilerinizi koruyun.',
  },
  {
    slug: 'siber-guvenlik',
    title: 'Siber Güvenlik Çözümleri',
    eyebrow: 'Katmanlı ve ölçülebilir koruma',
    icon: 'shield',
    shortDescription:
      'Ağ, uç nokta, e-posta, kimlik ve veriyi tek bir risk yaklaşımıyla koruyoruz. Kontrolleri yalnızca kurmakla kalmıyor; görünürlük, olay müdahalesi ve kullanıcı farkındalığıyla sürdürülebilir hale getiriyoruz.',
    description: [
      'Siber güvenlik tek bir firewall veya antivirüs ürününe indirgenemez. Saldırganlar zayıf paroladan, güncellenmeyen servisten, hatalı e-posta işleminden veya kontrolsüz uzak erişimden yararlanabilir. DincerTech varlıkları, tehditleri ve iş etkisini birlikte değerlendirerek bir kontrol başarısız olduğunda diğer katmanların riski sınırladığı savunma mimarisi kurar.',
      'Çalışma; dışa açık servisler, ağ segmentleri, kullanıcı yetkileri, uç noktalar, e-posta akışı, log kaynakları ve yedeklerin incelenmesiyle başlar. Bulgular önem ve uygulanabilirliğe göre sıralanır. Önce yüksek etkili açıklar kapatılır, ardından politika, teknoloji ve operasyon adımları ortak bir iyileştirme planına bağlanır.',
      'Kurulan kontrollerin etkinliği alarm kalitesi, güncelleme uyumu, engellenen tehdit, olay müdahale süresi ve geri yükleme başarısı gibi göstergelerle takip edilir. Amaç çok sayıda alarm üretmek değil; kritik olayları zamanında fark eden, sorumluluğu belli ve düzenli iyileştirilen bir güvenlik işletimi oluşturmaktır.',
    ],
    trustPoints: ['Katmanlı savunma', 'En az yetki yaklaşımı', 'İzlenebilir olay yönetimi'],
    highlights: [
      {
        icon: 'shield',
        title: 'Katmanlı koruma',
        description:
          'Ağ, kimlik, uç nokta, e-posta ve veri kontrolleri birbirini tamamlayan savunma zinciri oluşturur.',
      },
      {
        icon: 'activity',
        title: 'Erken görünürlük',
        description:
          'Kritik loglar ve davranış sinyalleri merkezi izlenerek olağandışı faaliyet daha hızlı fark edilir.',
      },
      {
        icon: 'key',
        title: 'Güvenli kimlik',
        description:
          'Çok faktörlü doğrulama, en az yetki ve düzenli hesap yaşam döngüsü erişim riskini azaltır.',
      },
      {
        icon: 'refresh',
        title: 'Hazır müdahale',
        description:
          'Olay sınıfları, sorumlular, izolasyon ve geri dönüş adımları kriz anından önce belirlenir.',
      },
    ],
    scope: [
      {
        icon: 'activity',
        title: 'Risk ve açıklık analizi',
        description:
          'Varlıklar, dışa açık yüzey, zayıf yapılandırmalar ve iş etkisi öncelikli bir risk listesine dönüştürülür.',
      },
      {
        icon: 'shield',
        title: 'Firewall güvenliği',
        description:
          'Kural tabanı, uygulama kontrolü, web filtreleme, saldırı önleme ve yönetim erişimi sıkılaştırılır.',
      },
      {
        icon: 'monitor',
        title: 'Uç nokta koruması',
        description:
          'İstemci ve sunucularda zararlı davranış önleme, izolasyon, güncelleme ve olay görünürlüğü sağlanır.',
      },
      {
        icon: 'mail',
        title: 'E-posta güvenliği',
        description:
          'Kimlik avı, zararlı ek, sahte gönderici ve alan adı taklidi risklerine karşı katmanlı kontroller uygulanır.',
      },
      {
        icon: 'key',
        title: 'Kimlik güvenliği',
        description:
          'MFA, ayrı yönetici hesabı, koşullu erişim ve periyodik yetki gözden geçirme süreçleri kurulur.',
      },
      {
        icon: 'lock',
        title: 'VPN ve uzak erişim',
        description:
          'Kullanıcı, cihaz ve kaynak bazlı güvenli bağlantı politikalarıyla gereksiz ağ erişimi sınırlandırılır.',
      },
      {
        icon: 'file-text',
        title: 'Loglama ve alarm',
        description:
          'Kritik kaynaklar merkezi zaman ve saklama standardıyla toplanır; aksiyon üretmeyen gürültü azaltılır.',
      },
      {
        icon: 'users',
        title: 'Farkındalık ve prosedür',
        description:
          'Kullanıcıların şüpheli olayları tanıması ve bildirmesi için pratik eğitim ve açık iletişim akışı oluşturulur.',
      },
    ],
    architecture: {
      title: 'Kullanıcıdan veriye çok katmanlı savunma',
      description:
        'İnternet trafiği ağ güvenliğinden, kullanıcı talepleri kimlik kontrolünden geçer. Uç nokta ve e-posta katmanları davranışı denetler; merkezi loglama olayları ilişkilendirir, yedekleme geri dönüş güvencesi sağlar.',
      nodes: [
        { icon: 'shield', label: 'Firewall', detail: 'IPS · web filtre' },
        { icon: 'mail', label: 'E-posta', detail: 'Kimlik avı · ek analizi' },
        { icon: 'key', label: 'Kimlik', detail: 'MFA · en az yetki' },
        { icon: 'monitor', label: 'Endpoint', detail: 'EDR · izolasyon' },
        { icon: 'file-text', label: 'Log & müdahale', detail: 'Alarm · aksiyon' },
      ],
      outcome:
        'Sonuç: tek bir kontrolün aşılması, saldırganın kritik veriye sınırsız erişmesi anlamına gelmez',
    },
    benefits: [
      {
        icon: 'shield',
        title: 'Azalan saldırı yüzeyi',
        description:
          'Gereksiz servisler, eski erişimler ve fazla yetkiler kaldırılarak kullanılabilir giriş noktaları sınırlandırılır.',
      },
      {
        icon: 'activity',
        title: 'Daha hızlı tespit',
        description:
          'Kritik olayların merkezi görünürlüğü şüpheli davranış ile sıradan operasyonun ayrılmasını kolaylaştırır.',
      },
      {
        icon: 'refresh',
        title: 'Kontrollü müdahale',
        description:
          'İzolasyon, iletişim, inceleme ve geri dönüş adımları önceden tanımlandığı için olay etkisi daha hızlı sınırlanır.',
      },
      {
        icon: 'users',
        title: 'Güvenli çalışma',
        description:
          'Kullanıcılar işlerini gereksiz engelle karşılaşmadan, rol ve risk seviyesine uygun güvenlik kontrolleriyle yürütür.',
      },
      {
        icon: 'file-text',
        title: 'Denetlenebilir yapı',
        description:
          'Politika, yetki, güncelleme ve olay kayıtları güvenlik uygulamalarının kanıtlanmasını destekler.',
      },
      {
        icon: 'bar-chart',
        title: 'Öncelikli yatırım',
        description:
          'Risklerin iş etkisine göre sıralanması bütçenin en fazla risk azaltan alanlara yönelmesini sağlar.',
      },
    ],
    useCases: [
      {
        sector: 'KOBİ',
        title: 'Temel güvenlik olgunluğu',
        need: 'Farklı ürünler kullanıldığı halde politikalar ve sorumluluklar net değildir.',
        solution:
          'Varlık, kimlik, firewall, uç nokta, e-posta, yedek ve olay yönetimi ortak kontrol planında standartlaştırılır.',
      },
      {
        sector: 'Üretim',
        title: 'Ofis ve üretim ağı ayrımı',
        need: 'Kullanıcı cihazındaki bir olayın üretim sistemlerine yayılması operasyon riski yaratır.',
        solution:
          'Ağ segmentasyonu, kontrollü geçiş kuralları, yönetim erişimi ve loglama ile bölgeler arasında en az gerekli iletişim sağlanır.',
      },
      {
        sector: 'Uzaktan çalışan ekip',
        title: 'Kimlik ve cihaz güvenliği',
        need: 'Kullanıcılar farklı ağlardan bulut ve şirket kaynaklarına bağlanır.',
        solution:
          'MFA, koşullu erişim, yönetilen cihaz politikası, VPN ve uç nokta görünürlüğü birlikte uygulanır.',
      },
      {
        sector: 'E-posta yoğun işletme',
        title: 'Kimlik avı riskinin azaltılması',
        need: 'Fatura, ödeme ve parola yenileme temalı sahte iletiler finansal risk oluşturur.',
        solution:
          'E-posta doğrulama kayıtları, filtreleme, kullanıcı farkındalığı ve şüpheli ileti bildirim süreci birlikte kurulur.',
      },
    ],
    process: standardProcess('siber güvenlik programı'),
    technologies: [
      { name: 'NGFW & IPS', description: 'Uygulama farkındalığı ve saldırı önleme' },
      { name: 'EDR', description: 'Uç noktada davranış analizi ve izolasyon' },
      { name: 'MFA & Zero Trust', description: 'Kimlik ve bağlam tabanlı erişim' },
      { name: 'SPF / DKIM / DMARC', description: 'E-posta alan adı doğrulaması' },
      { name: 'SIEM & Syslog', description: 'Merkezi olay görünürlüğü ve ilişkilendirme' },
      { name: 'Immutable Backup', description: 'Saldırı sonrası güvenilir geri dönüş kopyası' },
    ],
    relatedServices: [related.security, related.network, related.mail, related.support],
    faq: [
      {
        id: 'guvenlik-baslangic',
        question: 'Siber güvenlik çalışmasına nereden başlanmalıdır?',
        answer:
          'Önce kritik varlıklar, dışa açık servisler, kullanıcı yetkileri ve mevcut kontroller görünür hale getirilir. En yüksek iş etkisine sahip ve kolay istismar edilebilir riskler önceliklendirilir; ürün satın almadan önce yol haritası oluşturulur.',
      },
      {
        id: 'firewall-yeterli',
        question: 'Firewall tek başına yeterli koruma sağlar mı?',
        answer:
          'Hayır. Firewall ağ trafiğini kontrol eder ancak ele geçirilmiş kullanıcı hesabı, zararlı e-posta, güvenilmeyen cihaz veya yanlış silme gibi riskleri tek başına çözemez. Kimlik, uç nokta, e-posta, yedek ve izleme katmanları gerekir.',
      },
      {
        id: 'mfa',
        question: 'Çok faktörlü doğrulama neden önemlidir?',
        answer:
          'Parola çalınsa bile ikinci doğrulama saldırganın hesaba girmesini önemli ölçüde zorlaştırır. Özellikle yönetici, e-posta, VPN ve uzaktan erişim hesaplarında öncelikli uygulanmalıdır.',
      },
      {
        id: 'log',
        question: 'Hangi loglar saklanmalıdır?',
        answer:
          'Firewall, kimlik, yönetici işlemleri, uç nokta, e-posta, kritik sunucu ve uygulama kayıtları önceliklidir. Saklama süresi risk ve yasal gereksinime göre belirlenir; zaman senkronizasyonu ve erişim koruması sağlanır.',
      },
      {
        id: 'test',
        question: 'Sızma testi ile güvenlik taraması aynı mıdır?',
        answer:
          'Hayır. Açıklık taraması bilinen zayıflıkları otomatik olarak arar; sızma testi kontrollü biçimde istismar ve etki zincirini doğrular. Kapsam, yetki ve üretim riski her çalışma öncesi açıkça belirlenmelidir.',
      },
      {
        id: 'olay',
        question: 'Şüpheli bir olayda ilk ne yapılmalıdır?',
        answer:
          'Kanıtı yok etmeden etkilenen hesabı veya cihazı izole etmek, olay saatini ve belirtileri kaydetmek, sorumlu ekibi bilgilendirmek gerekir. Hazırlıksız format atmak veya logları silmek incelemeyi zorlaştırabilir.',
      },
    ],
    seoTitle: 'Siber Güvenlik Çözümleri İzmir | DincerTech',
    seoDescription:
      'Firewall, EDR, e-posta, kimlik, VPN, loglama ve olay müdahalesini birleştiren kurumsal siber güvenlik çözümleri. İzmir keşif ve destek.',
  },
  {
    slug: 'network',
    title: 'Network Çözümleri',
    eyebrow: 'Güvenli ve kesintisiz bağlantı',
    icon: 'network',
    shortDescription:
      'Kablolu ve kablosuz ağınızı performans, güvenlik ve büyüme hedefleriyle birlikte tasarlıyoruz. Firewall’dan core switch’e, VLAN’lardan erişim noktalarına kadar bütün bağlantı katmanını ölçüyor, kuruyor ve belgeliyoruz.',
    description: [
      'Kurumsal ağ, kullanıcıları internete çıkaran kablolardan çok daha fazlasıdır. İş uygulamalarının hızı, kamera ve ses trafiğinin kararlılığı, misafir erişiminin güvenliği ve teknik ekibin sorunları görebilmesi doğru topolojiye bağlıdır. DincerTech fiziksel kablolamadan mantıksal segmentasyona kadar tüm katmanları tek tasarım içinde ele alır.',
      'Keşif sırasında mevcut portlar, uplink kapasitesi, kablo testleri, trafik profili, kablosuz kapsama ve kritik tek hata noktaları incelenir. Kullanıcı, sunucu, kamera, misafir ve yönetim sistemleri için uygun VLAN ve güvenlik bölgeleri belirlenir. Switch, firewall ve access point kapasitesi bugünkü ihtiyacın yanında büyüme senaryosuna göre boyutlandırılır.',
      'Kurulum sonrasında cihaz isimleri, port açıklamaları, IP planı, VLAN tablosu, kablosuz ayarlar ve topoloji güncel dokümana dönüştürülür. İzleme eşikleri ve loglar sayesinde bağlantı sorunu oluştuğunda yalnızca kullanıcı bildirimine bağlı kalmadan port, hat veya cihaz seviyesinde hızlı teşhis yapılabilir.',
    ],
    trustPoints: ['Ölçülmüş topoloji', 'Güvenli segmentasyon', 'Belgelenmiş port ve IP planı'],
    highlights: [
      {
        icon: 'activity',
        title: 'Kesintisiz bağlantı',
        description:
          'Uplink, döngü koruması, yedeklilik ve kapasite planı kritik ağ servislerinin sürekliliğini destekler.',
      },
      {
        icon: 'git-branch',
        title: 'Güvenli segmentasyon',
        description:
          'Kullanıcı, sunucu, kamera, misafir ve yönetim ağları yalnızca gereken kurallarla haberleşir.',
      },
      {
        icon: 'settings',
        title: 'Merkezi yönetim',
        description:
          'Switch, erişim noktası ve güvenlik cihazları standart yapılandırma ve izleme altında tutulur.',
      },
      {
        icon: 'wifi',
        title: 'Ölçeklenebilir erişim',
        description:
          'Port, PoE, uplink ve kablosuz kapasite yeni cihaz ve kullanıcıları karşılayacak payla planlanır.',
      },
    ],
    scope: [
      {
        icon: 'activity',
        title: 'Ağ keşfi ve analiz',
        description:
          'Trafik, port, uplink, hata, gecikme, kablo ve kapsama verileri toplanarak mevcut durum raporlanır.',
      },
      {
        icon: 'workflow',
        title: 'Topoloji planlama',
        description:
          'Core, dağıtım ve erişim katmanları; kritik bağlantılar ve büyüme senaryolarıyla birlikte çizilir.',
      },
      {
        icon: 'network',
        title: 'Switch kurulumu',
        description:
          'Yönetim erişimi, uplink, trunk, döngü koruması, PoE ve port güvenliği standartlaştırılır.',
      },
      {
        icon: 'git-branch',
        title: 'VLAN yapılandırması',
        description:
          'Farklı güvenlik ve performans ihtiyacına sahip cihazlar mantıksal ağlara ayrılır.',
      },
      {
        icon: 'wifi',
        title: 'Wi-Fi planlama',
        description:
          'Kapsama, kapasite, kanal, parazit, dolaşım ve kullanıcı yoğunluğu ölçülerek erişim noktaları konumlandırılır.',
      },
      {
        icon: 'shield',
        title: 'Firewall entegrasyonu',
        description:
          'Ağ bölgeleri, internet çıkışları, içerik politikaları ve uygulama erişimleri kontrollü kurallarla bağlanır.',
      },
      {
        icon: 'lock',
        title: 'VPN bağlantıları',
        description:
          'Şube ve uzak kullanıcı erişimleri güçlü doğrulama, şifreleme ve en az yetkiyle yapılandırılır.',
      },
      {
        icon: 'file-text',
        title: 'Test ve dokümantasyon',
        description:
          'Kablo ölçümü, performans testi, port tablosu, IP planı ve topoloji teslim paketinde birleştirilir.',
      },
    ],
    architecture: {
      title: 'İnternetten uç cihaza kontrollü kurumsal ağ akışı',
      description:
        'İnternet trafiği firewall politikalarından geçerek core switch üzerinde güvenlik bölgelerine ayrılır. Sunucu, personel, misafir, kamera ve kablosuz ağlar yalnızca tanımlanmış servislerle haberleşir.',
      nodes: [
        { icon: 'cloud', label: 'İnternet / WAN', detail: 'Birincil · yedek hat' },
        { icon: 'shield', label: 'Firewall', detail: 'Politika · VPN · IPS' },
        { icon: 'network', label: 'Core Switch', detail: 'Yedekli omurga' },
        { icon: 'git-branch', label: 'VLAN katmanı', detail: 'Sunucu · kullanıcı · CCTV' },
        { icon: 'wifi', label: 'Uç erişim', detail: 'Switch · AP · cihazlar' },
      ],
      outcome:
        'Sonuç: her trafik doğru yoldan, gerekli güvenlik kontrolünden ve ölçülebilir kapasiteden geçer',
    },
    benefits: [
      {
        icon: 'activity',
        title: 'Daha az kesinti',
        description:
          'Tek hata noktaları, kapasite sınırları ve fiziksel bağlantı riskleri görünür hale getirilip öncelikli giderilir.',
      },
      {
        icon: 'gauge',
        title: 'Yüksek performans',
        description:
          'Uplink, kablosuz kanal ve trafik sınıflandırması uygulamaların ihtiyaç duyduğu gecikme ve bant genişliğini korur.',
      },
      {
        icon: 'shield',
        title: 'Güvenli erişim',
        description:
          'Segmentasyon ve kontrollü geçiş kuralları, bir cihazdaki olayın bütün ağa yayılma ihtimalini azaltır.',
      },
      {
        icon: 'blocks',
        title: 'Kolay genişleme',
        description:
          'Port, PoE, IP ve uplink rezervleri yeni kullanıcı, kamera veya access point eklenmesini kolaylaştırır.',
      },
      {
        icon: 'settings',
        title: 'Merkezi yönetim',
        description:
          'Standart yapılandırma ve güncel dokümantasyon farklı cihazlarda tutarlı operasyon sağlar.',
      },
      {
        icon: 'headphones',
        title: 'Hızlı müdahale',
        description:
          'Port, cihaz ve trafik metrikleri sorunun kullanıcı, kablo, switch, kablosuz veya internet katmanında olduğunu hızla gösterir.',
      },
    ],
    useCases: [
      {
        sector: 'Yeni ofis',
        title: 'Sıfırdan kurumsal ağ',
        need: 'Kullanıcı, toplantı odası, yazıcı, telefon ve misafir cihazlarının güvenle bağlanması gerekir.',
        solution:
          'Yapısal kablolama, rack, switch, firewall, Wi-Fi, VLAN, IP ve izleme tasarımı tek keşif ve teslim planında uygulanır.',
      },
      {
        sector: 'Üretim',
        title: 'Üretim ağı segmentasyonu',
        need: 'Makine ve veri toplama cihazlarının ofis trafiğinden etkilenmeden, kontrollü erişimle çalışması gerekir.',
        solution:
          'Üretim, yönetim ve kullanıcı ağları ayrılır; gerekli uygulama akışları firewall kuralları ve loglama ile sınırlandırılır.',
      },
      {
        sector: 'Çok katlı bina',
        title: 'Yüksek yoğunluklu Wi-Fi',
        need: 'Kullanıcılar katlar ve toplantı alanları arasında dolaşırken bağlantı kopması ve kanal çakışması yaşar.',
        solution:
          'Kapsama ve kapasite ölçümüyle erişim noktaları konumlandırılır; kanal, güç, roaming ve kablolu uplink ayarları optimize edilir.',
      },
      {
        sector: 'Şubeli işletme',
        title: 'Şubeler arası güvenli bağlantı',
        need: 'Merkez uygulamalarına erişim güvenli olmalı ve internet kesintilerinde kritik iletişim korunmalıdır.',
        solution:
          'Şubeler arası VPN, yedek WAN, rota ve izleme tasarlanır; yalnızca gerekli ağlar karşılıklı erişime açılır.',
      },
      {
        sector: 'Depo ve güvenlik',
        title: 'Kamera ağı entegrasyonu',
        need: 'Yüksek bant kullanan kamera trafiğinin kullanıcı uygulamalarını yavaşlatmaması gerekir.',
        solution:
          'Kamera cihazları ayrı VLAN ve PoE bütçesinde planlanır; kayıt sunucusuna erişim sınırlandırılır, uplink kapasitesi görüntü akışına göre hesaplanır.',
      },
    ],
    process: standardProcess('kurumsal ağ altyapısı'),
    technologies: [
      { name: 'VLAN', description: 'Mantıksal ağ ve güvenlik bölgesi ayrımı' },
      { name: 'VPN & SD-WAN', description: 'Şube ve uzak kullanıcı bağlantısı' },
      { name: 'Wi-Fi 6', description: 'Yoğun ortamlarda verimli kablosuz erişim' },
      { name: 'IPv4 / IPv6', description: 'Sürdürülebilir adresleme ve yönlendirme' },
      { name: 'SNMP & Syslog', description: 'Cihaz, port ve olay görünürlüğü' },
      { name: 'Cat6 / Cat6A / Fiber', description: 'İhtiyaca uygun fiziksel iletim altyapısı' },
    ],
    relatedServices: [related.network, related.security, related.systems, related.support],
    faq: [
      {
        id: 'network-kesif',
        question: 'Network keşfi nasıl yapılır?',
        answer:
          'Fiziksel topoloji, aktif cihazlar, port ve uplink kullanımı, IP planı, trafik, hata sayaçları, kablo ölçümleri ve kablosuz kapsama birlikte incelenir. Kullanıcı şikâyetleri ölçüm verileriyle eşleştirilerek öncelikli riskler belirlenir.',
      },
      {
        id: 'vlan',
        question: 'VLAN kullanmak neden önemlidir?',
        answer:
          'VLAN farklı cihaz gruplarını mantıksal olarak ayırır; yayın trafiğini sınırlar ve firewall üzerinden kontrollü iletişim kurulmasını sağlar. Misafir, kamera veya üretim cihazlarının kullanıcı ağıyla aynı güven düzleminde kalmasını önler.',
      },
      {
        id: 'wifi',
        question: 'Wi-Fi kapsama alanı nasıl planlanır?',
        answer:
          'Yalnızca sinyal gücü değil; kullanıcı yoğunluğu, cihaz türü, duvar malzemesi, parazit, kanal kullanımı, roaming ve uplink kapasitesi ölçülür. Erişim noktası konumu ve gücü bu verilere göre belirlenir.',
      },
      {
        id: 'firewall-network',
        question: 'Firewall ile network altyapısı birlikte mi kurulmalıdır?',
        answer:
          'Birlikte tasarlanması önerilir. VLAN ve yönlendirme kararları firewall güvenlik bölgeleriyle uyumlu olduğunda gereksiz erişimler sınırlandırılır, loglar anlamlı hale gelir ve sonradan karmaşık kural dönüşümü ihtiyacı azalır.',
      },
      {
        id: 'cat6',
        question: 'Cat6 ve Cat6A arasındaki fark nedir?',
        answer:
          'Cat6 tipik ofis mesafelerinde gigabit erişim için yaygındır; Cat6A uygun kurulumda 100 metreye kadar 10 Gigabit ve parazite karşı daha güçlü performans sağlar. Seçim cihaz hızı, mesafe, PoE ve kablo güzergâhına göre yapılmalıdır.',
      },
      {
        id: 'sube',
        question: 'Şubeler arası bağlantı nasıl sağlanır?',
        answer:
          'İnternet üzerinden site-to-site VPN, operatör özel ağı veya SD-WAN seçenekleri kullanılabilir. Kritik uygulama, hat kalitesi, yedeklilik, merkezi güvenlik ve bütçe karşılaştırılarak uygun model seçilir.',
      },
      {
        id: 'yenileme',
        question: 'Mevcut ağ altyapısı tamamen değişmeden yenilenebilir mi?',
        answer:
          'Evet. Kablo, switch, firewall ve kablosuz bileşenler ölçülür; sağlıklı parçalar korunur. Yeni topoloji aşamalı devreye alınır, bağlantılar bakım pencerelerinde taşınır ve her adım sonrası test yapılır.',
      },
    ],
    seoTitle: 'Network Çözümleri ve Ağ Kurulumu İzmir | DincerTech',
    seoDescription:
      'İzmir network çözümleri: ağ keşfi, switch, VLAN, Wi-Fi 6, firewall, VPN, kablolama testi, izleme ve dokümantasyonla güvenli kurumsal ağ altyapısı.',
  },
  {
    slug: 'yazilim-erp',
    title: 'Yazılım ve ERP Çözümleri',
    eyebrow: 'Bütünleşik ve izlenebilir iş süreçleri',
    icon: 'database',
    shortDescription:
      'Finans, stok, satış, satın alma ve raporlama süreçlerini güvenilir veri akışı üzerinde birleştiriyoruz. ERP altyapısını yalnızca uygulama kurulumu olarak değil; veritabanı, yetki, entegrasyon, performans ve destek bütünü olarak ele alıyoruz.',
    description: [
      'ERP sistemi işletmenin ortak kayıt merkezidir. Yanlış ürün kartı, tutarsız yetki, yavaş rapor veya kesilen entegrasyon yalnızca teknik sorun değil; siparişten tahsilata kadar iş akışını etkileyen operasyon riskidir. DincerTech süreç sahipleriyle teknik ekip arasında ortak dil kurarak ihtiyaçları uygulanabilir sistem gereksinimlerine dönüştürür.',
      'Çalışmada finans, stok, satış, satın alma, üretim ve raporlama akışları; kullanıcı rolleri, onay adımları ve veri kaynaklarıyla birlikte incelenir. Uygulama sunucusu, veritabanı, ağ, istemci ve yedekleme katmanları performans ve süreklilik hedeflerine göre düzenlenir. Entegrasyonlar kontrollü servis hesapları, kayıt ve hata yönetimiyle görünür hale getirilir.',
      'Canlıya geçiş öncesinde ana veri kalitesi, örnek senaryolar, rapor sonuçları, yetkiler ve yedekten dönüş sınanır. Kullanıcı dokümanı ve destek akışı oluşturulur. Sistem kullanıma açıldıktan sonra büyüyen veri, yeni süreç ve mevzuat ihtiyaçları planlı değişiklik yönetimiyle ele alınır.',
    ],
    trustPoints: ['Süreç odaklı analiz', 'Rol bazlı yetkilendirme', 'Korunan ve izlenen veri'],
    highlights: [
      {
        icon: 'workflow',
        title: 'Bütünleşik süreç',
        description:
          'Finans, stok, satış ve raporlama aynı ana veri ve kontrol kuralları üzerinden ilerler.',
      },
      {
        icon: 'database',
        title: 'Güvenilir veri',
        description:
          'Kart, kod, yetki ve entegrasyon standartları kararların tutarlı kaynağa dayanmasını sağlar.',
      },
      {
        icon: 'bar-chart',
        title: 'Anlamlı raporlama',
        description:
          'İş birimlerinin ihtiyaç duyduğu göstergeler tanımlanır; rapor performansı ve veri doğruluğu birlikte ele alınır.',
      },
      {
        icon: 'headphones',
        title: 'Sürdürülebilir destek',
        description:
          'Kullanıcı talebi, uygulama hatası ve altyapı sorunu doğru sınıflandırılarak çözüm süresi kısaltılır.',
      },
    ],
    scope: [
      {
        icon: 'workflow',
        title: 'Süreç analizi',
        description:
          'Mevcut iş akışları, manuel adımlar, onaylar, sorumlular ve ölçüm noktaları süreç sahipleriyle çıkarılır.',
      },
      {
        icon: 'database',
        title: 'Veri yapısı',
        description:
          'Cari, stok, muhasebe ve diğer ana veri kartları için adlandırma, zorunlu alan ve sahiplik standardı belirlenir.',
      },
      {
        icon: 'users',
        title: 'Rol ve yetki',
        description:
          'Kullanıcılar görevlerine göre yetkilendirilir; kritik işlem ve yönetim hakları ayrıştırılır.',
      },
      {
        icon: 'server',
        title: 'Uygulama altyapısı',
        description:
          'Sunucu, işletim sistemi, veritabanı, istemci ve ağ gereksinimleri kullanıcı ve işlem hacmine göre boyutlandırılır.',
      },
      {
        icon: 'route',
        title: 'Entegrasyonlar',
        description:
          'E-ticaret, banka, üretim, saha ve diğer sistemlerle veri akışları hata ve tekrar kontrolüyle tasarlanır.',
      },
      {
        icon: 'bar-chart',
        title: 'Raporlama',
        description:
          'Karar vericilerin ihtiyaç duyduğu mali, operasyonel ve satış göstergeleri doğrulanmış veri üzerinden sunulur.',
      },
      {
        icon: 'archive',
        title: 'Yedek ve süreklilik',
        description:
          'Veritabanı tutarlı yedekleme, saklama ve geri dönüş testleri işlem kritikliğine göre planlanır.',
      },
      {
        icon: 'headphones',
        title: 'Kullanıcı desteği',
        description:
          'Talep, hata, eğitim ve geliştirme ihtiyaçları kayıtlı öncelik ve sorumluluklarla yönetilir.',
      },
    ],
    architecture: {
      title: 'İş birimlerinden ortak ve güvenilir veri merkezine',
      description:
        'Kullanıcı işlemleri rol kontrollerinden geçerek ERP uygulama katmanına ulaşır. Finans, stok, satış ve raporlama modülleri ortak veritabanını kullanır; entegrasyon ve yedekleme katmanları kontrollü veri akışı sağlar.',
      nodes: [
        { icon: 'users', label: 'Kullanıcılar', detail: 'Rol · onay · işlem' },
        { icon: 'blocks', label: 'ERP modülleri', detail: 'Finans · stok · satış' },
        { icon: 'database', label: 'Veritabanı', detail: 'Ortak ana veri' },
        { icon: 'route', label: 'Entegrasyon', detail: 'Banka · saha · e-ticaret' },
        { icon: 'bar-chart', label: 'Raporlama', detail: 'Gösterge · karar' },
      ],
      outcome:
        'Sonuç: veri bir kez, doğru yerde üretilir; yetkili süreçlerde kullanılır ve karar bilgisine dönüşür',
    },
    benefits: [
      {
        icon: 'workflow',
        title: 'Daha az manuel işlem',
        description:
          'Tekrarlanan veri girişi ve kontrol adımları uygun entegrasyon ve iş kurallarıyla azaltılır.',
      },
      {
        icon: 'check-circle',
        title: 'Tutarlı kayıt',
        description:
          'Ortak ana veri ve zorunlu alan standartları farklı birimlerde oluşan bilgi uyuşmazlığını sınırlar.',
      },
      {
        icon: 'bar-chart',
        title: 'Hızlı karar',
        description:
          'Finansal ve operasyonel göstergeler güncel veriden üretildiği için ayrı tabloları birleştirme ihtiyacı azalır.',
      },
      {
        icon: 'key',
        title: 'Kontrollü yetki',
        description:
          'Kullanıcılar yalnızca görevleri için gerekli ekran, şirket ve işlem haklarına erişir.',
      },
      {
        icon: 'activity',
        title: 'İzlenebilir süreç',
        description:
          'İşlem, entegrasyon ve hata kayıtları sorunun kaynağını ve sorumluluğunu daha hızlı gösterir.',
      },
      {
        icon: 'blocks',
        title: 'Uyarlanabilir yapı',
        description:
          'Yeni şirket, depo, kullanıcı veya rapor gereksinimleri kontrollü değişikliklerle sisteme eklenir.',
      },
    ],
    useCases: [
      {
        sector: 'Toptan satış',
        title: 'Stok ve sipariş bütünlüğü',
        need: 'Satış ekibi güncel stok ve fiyatı göremediğinde teslimat sözü ve kârlılık riske girer.',
        solution:
          'Stok, fiyat, cari ve sipariş akışları ortak kart standardında birleştirilir; yetkili raporlarla anlık görünürlük sağlanır.',
      },
      {
        sector: 'Üretim',
        title: 'Üretim ve maliyet takibi',
        need: 'Malzeme tüketimi, iş emri ve maliyet kayıtları farklı kaynaklarda tutulur.',
        solution:
          'Reçete, stok hareketi, üretim kaydı ve maliyet raporu arasında doğrulanabilir veri akışı ve sorumluluklar kurulur.',
      },
      {
        sector: 'Çok şirketli yapı',
        title: 'Merkezi finans raporlaması',
        need: 'Farklı şirket ve şubelerin dönem sonuçlarını karşılaştırmak uzun manuel çalışma gerektirir.',
        solution:
          'Hesap, dönem ve rapor standartları uyumlandırılır; yetki ayrımı korunarak ortak göstergeler güvenilir veriden üretilir.',
      },
      {
        sector: 'E-ticaret',
        title: 'Sipariş entegrasyonu',
        need: 'Sipariş, ödeme, fatura ve kargo bilgilerinin elle aktarılması hata ve gecikme oluşturur.',
        solution:
          'Sistemler arasında kontrollü entegrasyon kurulur; başarısız, tekrarlı veya eksik işlemler kayıt ve uyarılarla görünür kılınır.',
      },
    ],
    process: standardProcess('ERP ve iş uygulamaları'),
    technologies: [
      { name: 'Netsis ERP', description: 'Desteklenen işletmelerde bütünleşik iş yönetimi' },
      { name: 'SQL Database', description: 'Güvenilir ve performanslı işlem verisi' },
      { name: 'Role Based Access', description: 'Göreve ve şirkete göre yetkilendirme' },
      { name: 'API & Web Services', description: 'Kontrollü sistem entegrasyonu' },
      { name: 'Business Intelligence', description: 'Doğrulanmış veriden yönetim göstergeleri' },
      { name: 'Application-aware Backup', description: 'Veritabanı tutarlı koruma ve geri dönüş' },
    ],
    relatedServices: [related.erp, related.systems, related.support, related.security],
    faq: [
      {
        id: 'erp-analiz',
        question: 'ERP projesinde ihtiyaç analizi nasıl yapılır?',
        answer:
          'Süreç sahipleriyle siparişten tahsilata, satın almadan ödemeye ve stoktan raporlamaya kadar mevcut akış çıkarılır. Sorun, sorumluluk, veri kaynağı ve beklenen çıktı netleştirilerek gereksinimler önceliklendirilir.',
      },
      {
        id: 'erp-gecis',
        question: 'Mevcut veriler yeni sisteme aktarılabilir mi?',
        answer:
          'Veri kalitesi, alan eşleştirmesi, mükerrer kayıt ve geçmiş ihtiyacı incelenir. Önce deneme aktarımı yapılır, sonuçlar iş birimleri tarafından doğrulanır; canlı geçiş öncesi yedek ve geri dönüş planı hazırlanır.',
      },
      {
        id: 'erp-yetki',
        question: 'ERP kullanıcı yetkileri nasıl belirlenir?',
        answer:
          'Görev ve sorumluluklara göre rol matrisi oluşturulur. Kritik onay, silme, fiyat, mali kayıt ve yönetim hakları ayrılır; işten ayrılma veya görev değişikliğinde erişim yaşam döngüsü uygulanır.',
      },
      {
        id: 'erp-yavas',
        question: 'ERP performans sorunlarının kaynağı nasıl bulunur?',
        answer:
          'İstemci, ağ, uygulama sunucusu, SQL sorguları, disk gecikmesi, kaynak tüketimi ve veri büyüklüğü birlikte ölçülür. Varsayıma göre donanım almak yerine darboğazın bulunduğu katman iyileştirilir.',
      },
      {
        id: 'erp-yedek',
        question: 'ERP veritabanı nasıl yedeklenmelidir?',
        answer:
          'İşlem hacmi ve veri kaybı toleransına göre tam ve işlem günlüğü yedekleri planlanır. Kopyalar ayrı ortamda korunur; veritabanının tutarlı açıldığı geri yükleme testleri düzenli yapılır.',
      },
      {
        id: 'erp-destek',
        question: 'Teknik destek hangi konuları kapsar?',
        answer:
          'Kapsama göre kullanıcı ve yetki yönetimi, istemci sorunları, uygulama servisleri, SQL performansı, yedek kontrolü, entegrasyon hataları ve sürüm geçişleri ele alınır. Geliştirme talepleri ayrıca analiz edilip planlanır.',
      },
    ],
    seoTitle: 'Yazılım ve ERP Çözümleri | Netsis ERP Teknik Destek',
    seoDescription:
      'Finans, stok, satış, raporlama ve veritabanını birleştiren ERP çözümleri. Netsis ERP altyapısı, entegrasyon, yetki, performans ve destek.',
  },
  {
    slug: 'yonetilen-it',
    title: 'Yönetilen IT Hizmetleri',
    eyebrow: 'Planlı, görünür ve sürekli BT operasyonu',
    icon: 'headphones',
    shortDescription:
      'Günlük teknik operasyonunuzu izleme, bakım, destek, güvenlik, yedekleme ve raporlama disiplinleriyle yönetiyoruz. Sorun çıktığında müdahale eden değil, riski önceden görünür kılan sürdürülebilir bir hizmet modeli kuruyoruz.',
    description: [
      'Yönetilen IT hizmeti, sınırsız ve belirsiz bir destek paketi değildir. Hangi sistemlerin izleneceği, hangi bakımın ne zaman yapılacağı, olayların hangi öncelikle ele alınacağı ve işletme ekibiyle sorumlulukların nasıl paylaşılacağı açık bir hizmet kataloğuna dayanmalıdır. DincerTech operasyonu envanter, öncelik, ölçüm ve kayıt üzerinden yönetir.',
      'Başlangıçta sistemler, kullanıcılar, garanti ve lisanslar, yönetim erişimleri, yedek işleri ve mevcut riskler incelenir. Kritik eksikler stabilizasyon planına alınır. Ardından izleme eşikleri, bakım takvimi, talep kanalları, eskalasyon ve raporlama düzeni oluşturulur. Her işlem kayıtlı yürütülür; tekrarlayan sorunlar kalıcı iyileştirme fırsatı olarak ele alınır.',
      'Yönetim raporu yalnızca kapanan destek kaydı sayısını göstermez. Sistem sağlığı, kapasite eğilimi, yedek başarısı, güncelleme uyumu, güvenlik olayları, tekrar eden talepler ve yaklaşan yaşam döngüsü riskleri karar vericilere anlaşılır biçimde sunulur. Böylece BT bütçesi sürpriz arızalar yerine planlı önceliklere yönelir.',
    ],
    trustPoints: ['Kayıtlı hizmet süreci', 'Proaktif izleme', 'Düzenli yönetim raporu'],
    highlights: [
      {
        icon: 'activity',
        title: 'Sürekli görünürlük',
        description:
          'Kritik sistem ve servislerin sağlık, kapasite ve olay sinyalleri belirlenen eşiklerle takip edilir.',
      },
      {
        icon: 'headphones',
        title: 'Tek destek noktası',
        description:
          'Kullanıcı ve altyapı talepleri kayıt, öncelik, sorumlu ve sonuç bilgisiyle ortak kanaldan yönetilir.',
      },
      {
        icon: 'settings',
        title: 'Planlı bakım',
        description:
          'Güncelleme, kapasite, garanti ve yapılandırma işleri uygun bakım pencerelerinde proaktif yürütülür.',
      },
      {
        icon: 'bar-chart',
        title: 'Yönetim görünürlüğü',
        description:
          'Teknik veriler risk, iş etkisi ve önerilen aksiyonla birlikte anlaşılır rapora dönüştürülür.',
      },
    ],
    scope: [
      {
        icon: 'activity',
        title: 'Sistem izleme',
        description:
          'Sunucu, ağ, depolama, servis ve bağlantıların sağlık ve kapasite eşikleri takip edilir.',
      },
      {
        icon: 'headphones',
        title: 'Kullanıcı desteği',
        description:
          'Erişim, istemci, yazıcı, uygulama ve hesap talepleri etki ve aciliyete göre sınıflandırılır.',
      },
      {
        icon: 'settings',
        title: 'Periyodik bakım',
        description:
          'Güncelleme, disk, servis, log, yapılandırma ve fiziksel kontroller planlı takvimde uygulanır.',
      },
      {
        icon: 'archive',
        title: 'Yedek kontrolü',
        description:
          'İş sonuçları, kapasite ve kopya durumu izlenir; örnek geri yükleme testleri takvime bağlanır.',
      },
      {
        icon: 'shield',
        title: 'Güvenlik hijyeni',
        description:
          'Güncelleme, hesap, uç nokta, firewall ve kritik alarm durumu düzenli gözden geçirilir.',
      },
      {
        icon: 'file-text',
        title: 'Envanter yönetimi',
        description:
          'Cihaz, lisans, garanti, kullanıcı, yönetim erişimi ve teknik bağımlılıklar güncel tutulur.',
      },
      {
        icon: 'users',
        title: 'Tedarikçi koordinasyonu',
        description:
          'Operatör, yazılım ve donanım sağlayıcılarıyla teknik iletişim, kanıt ve takip tek noktadan yürütülür.',
      },
      {
        icon: 'bar-chart',
        title: 'Yönetim raporlaması',
        description:
          'Hizmet seviyesi, risk, kapasite, yedek, güvenlik ve iyileştirme başlıkları dönemsel olarak sunulur.',
      },
    ],
    architecture: {
      title: 'Altyapı sinyalinden kayıtlı aksiyona',
      description:
        'İzleme ve kullanıcı bildirimleri ortak operasyon akışına girer. Olay önceliklendirilir, uzaktan veya yerinde müdahale edilir, sonuç doğrulanır ve tekrarını azaltacak iyileştirme bilgisi rapora eklenir.',
      nodes: [
        { icon: 'activity', label: 'İzleme', detail: 'Sağlık · kapasite · alarm' },
        { icon: 'headphones', label: 'Destek masası', detail: 'Kayıt · öncelik · SLA' },
        { icon: 'settings', label: 'Bakım', detail: 'Güncelleme · iyileştirme' },
        { icon: 'shield', label: 'Koruma', detail: 'Güvenlik · yedek' },
        { icon: 'bar-chart', label: 'Raporlama', detail: 'Risk · eğilim · karar' },
      ],
      outcome:
        'Sonuç: BT operasyonu kişilere bağlı tepkisel işlerden, ölçülen ve sürekli iyileştirilen hizmete dönüşür',
    },
    benefits: [
      {
        icon: 'activity',
        title: 'Erken müdahale',
        description:
          'Kapasite ve sağlık eşikleri kullanıcı etkisi büyümeden önce teknik ekibin aksiyon almasını sağlar.',
      },
      {
        icon: 'headphones',
        title: 'Kısa çözüm süresi',
        description:
          'Güncel envanter, dokümantasyon ve olay geçmişi sorunun tekrar analiz edilmesi için harcanan zamanı azaltır.',
      },
      {
        icon: 'bar-chart',
        title: 'Öngörülebilir bütçe',
        description:
          'Yaklaşan garanti, kapasite ve yaşam döngüsü ihtiyaçları planlı yatırım takvimine dönüştürülür.',
      },
      {
        icon: 'shield',
        title: 'Düzenli güvenlik',
        description:
          'Güncelleme, hesap, yedek ve kritik alarm kontrollerinin takvimli yapılması operasyonel boşlukları azaltır.',
      },
      {
        icon: 'users',
        title: 'İş odağı',
        description:
          'İç ekip tekrarlayan teknik takip yerine kendi uzmanlık ve iş geliştirme alanlarına zaman ayırabilir.',
      },
      {
        icon: 'file-text',
        title: 'Kurumsal hafıza',
        description:
          'Değişiklik, çözüm ve yapılandırma kayıtları bilginin tek kişide kalmasını önler.',
      },
    ],
    useCases: [
      {
        sector: 'KOBİ',
        title: 'İç IT ekibi olmayan işletme',
        need: 'Günlük kullanıcı ve altyapı ihtiyaçları farklı tedarikçiler arasında sahipsiz kalır.',
        solution:
          'Tek destek noktası, envanter, izleme, bakım ve tedarikçi koordinasyonuyla uçtan uca operasyon sorumluluğu tanımlanır.',
      },
      {
        sector: 'Büyüyen şirket',
        title: 'İç IT ekibine uzmanlık desteği',
        need: 'Küçük ekip günlük talepler nedeniyle proje, güvenlik ve kapasite çalışmalarına zaman ayıramaz.',
        solution:
          'Rutin izleme ve destek paylaşılır; uzmanlık gerektiren ağ, sistem, güvenlik ve yedek konuları planlı biçimde desteklenir.',
      },
      {
        sector: 'Çok lokasyonlu yapı',
        title: 'Standart şube operasyonu',
        need: 'Her lokasyonda farklı cihaz, erişim ve müdahale yöntemi yönetim zorluğu oluşturur.',
        solution:
          'Ortak envanter, yapılandırma, uzaktan erişim, izleme ve yerinde eskalasyon modeli bütün şubelere uygulanır.',
      },
      {
        sector: 'Denetime tabi işletme',
        title: 'Kayıtlı bakım ve kontrol',
        need: 'Güncelleme, yedek, yetki ve olay işlemlerinin yapıldığının kanıtlanması gerekir.',
        solution:
          'Takvimli kontroller, destek kayıtları, değişiklik notları ve yönetim raporları izlenebilir operasyon kanıtı sağlar.',
      },
    ],
    process: standardProcess('yönetilen IT hizmet kapsamı'),
    technologies: [
      { name: 'RMM', description: 'Uzaktan sağlık, kapasite ve bakım görünürlüğü' },
      { name: 'Service Desk', description: 'Kayıt, öncelik, sorumlu ve çözüm takibi' },
      { name: 'SNMP & Syslog', description: 'Ağ ve sistem olaylarının merkezi toplanması' },
      { name: 'Patch Management', description: 'Planlı ve raporlanabilir güncelleme süreci' },
      { name: 'Backup Monitoring', description: 'İş, kapasite ve geri dönüş kontrolü' },
      { name: 'Asset Management', description: 'Cihaz, lisans, garanti ve yaşam döngüsü kaydı' },
    ],
    relatedServices: [related.support, related.systems, related.network, related.security],
    faq: [
      {
        id: 'managed-kapsam',
        question: 'Yönetilen IT hizmetinin kapsamı nasıl belirlenir?',
        answer:
          'Lokasyon, kullanıcı, cihaz, kritik servis, destek saati ve mevcut ekip sorumlulukları birlikte incelenir. İzleme, bakım, kullanıcı desteği, güvenlik ve yedekleme kalemleri açık hizmet kataloğuna ve sorumluluk matrisine dönüştürülür.',
      },
      {
        id: 'managed-sla',
        question: 'Her destek talebi aynı öncelikte midir?',
        answer:
          'Hayır. Etki ve aciliyete göre öncelik sınıfları belirlenir. Çok sayıda kullanıcıyı durduran kritik servis kesintisi ile tek kullanıcıdaki düşük etkili talep farklı yanıt ve çözüm hedefleriyle yönetilir.',
      },
      {
        id: 'managed-yerinde',
        question: 'Uzaktan destek yeterli olmazsa yerinde hizmet verilir mi?',
        answer:
          'Hizmet kapsamına göre yerinde müdahale planlanabilir. Önce uzaktan teşhis ve gerekli parça veya yetkinlik belirlenir; böylece yerinde ziyaretin hazırlıklı ve sonuç odaklı olması sağlanır.',
      },
      {
        id: 'managed-izleme',
        question: 'İzleme sistemi hangi bilgileri takip eder?',
        answer:
          'Kapsama göre cihaz erişimi, servis durumu, CPU, bellek, disk, sıcaklık, ağ portu, bağlantı, yedek işi ve kritik olaylar takip edilir. Eşikler her sistemin normal çalışma profiline göre ayarlanır.',
      },
      {
        id: 'managed-rapor',
        question: 'Yönetim raporunda neler bulunur?',
        answer:
          'Destek hacmi ve hizmet seviyesinin yanında sistem sağlığı, kapasite eğilimleri, yedek sonuçları, güncelleme durumu, güvenlik bulguları, yaşam döngüsü riskleri ve önerilen öncelikli aksiyonlar bulunur.',
      },
      {
        id: 'managed-ekip',
        question: 'Mevcut IT ekibimizle birlikte çalışabilir misiniz?',
        answer:
          'Evet. İç ekibin yetkinlik ve sorumlulukları korunur; izleme, uzmanlık, proje veya yoğun destek başlıkları paylaşılır. Eskalasyon, değişiklik onayı ve iletişim noktaları başlangıçta netleştirilir.',
      },
    ],
    seoTitle: 'Yönetilen IT Hizmetleri İzmir | DincerTech',
    seoDescription:
      'Proaktif izleme, teknik destek, bakım, güvenlik, yedek kontrolü, envanter ve yönetim raporlamasıyla profesyonel yönetilen IT hizmetleri.',
  },
];
