export type Project = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  challenges: string[];
  solution: string;
  benefits: string[];
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
};
const rows = [
  [
    'ofis-network',
    'Çok Katlı Ofis Network Altyapısı',
    'Altyapı',
    'Katlar arasında hızlı ve yönetilebilir bağlantı.',
    ['Fiber omurga', 'Cat6A', 'VLAN', 'Wi-Fi 6'],
  ],
  [
    'uretim-kamera',
    'Üretim Tesisi Kamera Sistemi',
    'Güvenlik',
    'Kritik alanlarda kesintisiz kayıt ve güvenli izleme.',
    ['IP Kamera', 'PoE', 'NVR', 'VPN'],
  ],
  [
    'microsoft-365-gecis',
    'Microsoft 365 Geçiş Projesi',
    'Bulut',
    'E-posta ve doküman iş birliğinin kontrollü geçişi.',
    ['Microsoft 365', 'Exchange Online', 'Entra ID'],
  ],
  [
    'netsis-sunucu',
    'Netsis ERP Sunucu Yenileme',
    'ERP',
    'ERP performansı ve sürekliliği için sunucu yenileme.',
    ['Windows Server', 'SQL Server', 'Netsis', 'Yedekleme'],
  ],
  [
    'firewall-vpn',
    'Firewall ve VPN Altyapısı',
    'Güvenlik',
    'Merkez ve uzak kullanıcılar için güvenli bağlantı.',
    ['FortiGate', 'IPSec VPN', 'SSL VPN', 'Loglama'],
  ],
  [
    'kurumsal-yedekleme',
    'Kurumsal Yedekleme Sistemi',
    'Diğer',
    'Kritik veriler için yerel ve dış lokasyon yedekleme.',
    ['NAS', 'Immutable Backup', '3-2-1'],
  ],
] as const;
export const projects: Project[] = rows.map((r, i) => ({
  slug: r[0],
  title: r[1],
  category: r[2],
  shortDescription: r[3],
  description: `${r[1]} kapsamında mevcut yapı analiz edildi, riskler önceliklendirildi ve operasyonu en az etkileyen uygulama planı hazırlandı.`,
  image: '/images/technology-grid.svg',
  imageAlt: `${r[1]} soyut proje görseli`,
  technologies: [...r[4]],
  challenges: ['Kesinti riskini azaltmak', 'Gelecek kapasiteyi planlamak', 'Güvenliği korumak'],
  solution:
    'Aşamalı geçiş, doğrulama testleri, dokümantasyon ve kullanıcı bilgilendirmesi birlikte yürütüldü.',
  benefits: ['Yüksek süreklilik', 'Kolay yönetim', 'Gelişmiş güvenlik', 'Ölçeklenebilir yapı'],
  featured: i < 3,
  seoTitle: `${r[1]} | DincerTech Projeleri`,
  seoDescription: r[3],
}));
