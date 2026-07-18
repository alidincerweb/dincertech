export const company = {
  name: 'DincerTech',
  shortName: 'DincerTech',
  slogan: 'İşletmeniz İçin Uçtan Uca Teknoloji Çözümleri',
  description:
    'İzmir merkezli kurumsal bilişim, altyapı, teknik destek, ERP ve siber güvenlik çözümleri.',
  phone: '+905550000000',
  phoneDisplay: '0 (555) 000 00 00',
  whatsapp: '905550000000',
  email: 'info@dincertech.com',
  address: 'İzmir, Türkiye',
  city: 'İzmir',
  country: 'Türkiye',
  workingHours: 'Pazartesi - Cumartesi, 09.00 - 18.00',
  website: 'https://www.dincertech.com',
  googleMapsUrl: 'https://maps.google.com/?q=Izmir,Turkey',
  linkedin: 'https://linkedin.com/',
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  youtube: 'https://youtube.com/',
  taxOffice: 'Belirlenecek',
  taxNumber: 'Belirlenecek',
  whatsappMessage: 'Merhaba DincerTech, hizmetleriniz hakkında bilgi almak istiyorum.',
} as const;
export const highlights = [
  '7/24 Teknik Destek',
  '360 Bütünleşik Çözümler',
  'Kurumsal Altyapı',
  'Sürekli Takip',
];
export const companyStats = [
  // İlk üç değer doğrulanmış şirket verileri girilene kadar bilinçli olarak placeholder'dır.
  {
    value: 'XX+',
    label: 'Yıllık Deneyim',
    detail: 'BT altyapı ve yazılım çözümlerinde',
    verified: false,
  },
  {
    value: 'XX+',
    label: 'Mutlu Müşteri',
    detail: 'Farklı sektörlerde hizmet modeli',
    verified: false,
  },
  {
    value: 'XX+',
    label: 'Tamamlanan Proje',
    detail: 'Planlanan teknoloji uygulamaları',
    verified: false,
  },
  { value: '7/24', label: 'Teknik Destek', detail: 'Kesintisiz destek ve izleme', verified: false },
  {
    value: '%99.9',
    label: 'Sistem Erişilebilirliği',
    detail: 'Hedeflenen hizmet seviyesi',
    verified: false,
  },
] as const;

export const verifiedCompanyStats = companyStats.filter((stat) => stat.verified);
