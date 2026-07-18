export type Technology = {
  id: string;
  name: string;
  description: string;
  logo: string;
  category: string;
  order: number;
};

const technologyRows: Technology[] = [
  {
    id: 'microsoft-365',
    name: 'Microsoft 365',
    description: 'Bulut ve kurumsal iletişim',
    logo: 'microsoft',
    category: 'Üretkenlik',
    order: 1,
  },
  {
    id: 'fortinet',
    name: 'Fortinet',
    description: 'Firewall ve ağ güvenliği',
    logo: 'fortinet',
    category: 'Güvenlik',
    order: 2,
  },
  {
    id: 'vmware',
    name: 'VMware',
    description: 'Sanallaştırma altyapısı',
    logo: 'vmware',
    category: 'Sanallaştırma',
    order: 3,
  },
  {
    id: 'dell-technologies',
    name: 'Dell Technologies',
    description: 'Sunucu ve donanım çözümleri',
    logo: 'dell',
    category: 'Donanım',
    order: 4,
  },
  {
    id: 'veeam',
    name: 'Veeam',
    description: 'Yedekleme ve kurtarma',
    logo: 'veeam',
    category: 'Veri Koruma',
    order: 5,
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    description: 'DNS, CDN ve web güvenliği',
    logo: 'cloudflare',
    category: 'Web Altyapısı',
    order: 6,
  },
  {
    id: 'aws',
    name: 'AWS',
    description: 'Ölçeklenebilir bulut altyapısı',
    logo: 'aws',
    category: 'Bulut',
    order: 7,
  },
  {
    id: 'eset',
    name: 'ESET',
    description: 'Endpoint güvenliği',
    logo: 'eset',
    category: 'Uç Nokta',
    order: 8,
  },
];

export const technologies = technologyRows.sort((a, b) => a.order - b.order);
