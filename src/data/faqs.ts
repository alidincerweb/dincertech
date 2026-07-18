export type FAQ = { id: string; question: string; answer: string };
export const faqs: FAQ[] = [
  [
    'regions',
    'Hangi bölgelerde hizmet veriyorsunuz?',
    'İzmir merkezli olmak üzere uzaktan Türkiye genelinde, yerinde çalışmalarda proje kapsamına göre hizmet sunuyoruz.',
  ],
  [
    'remote',
    'Uzaktan teknik destek sağlıyor musunuz?',
    'Evet. Güvenli bağlantı yöntemleriyle kullanıcı, sunucu ve uygulama desteği sunuyoruz.',
  ],
  [
    'maintenance',
    'Bakım anlaşması yapıyor musunuz?',
    'Sistem yapısına göre periyodik kontrol, raporlama ve müdahale kapsamlı bakım planları hazırlıyoruz.',
  ],
  [
    'netsis',
    'Netsis ERP desteği veriyor musunuz?',
    'Kurulum, SQL altyapısı, yetki, yedekleme, güncelleme ve uzaktan destek sağlıyoruz.',
  ],
  [
    'discovery',
    'Kamera ve kablolama için keşif yapıyor musunuz?',
    'Evet. Fiziksel ortam, kapasite, güzergâh ve kullanım senaryolarını yerinde değerlendiriyoruz.',
  ],
  [
    'm365',
    'Microsoft 365 geçişi yapıyor musunuz?',
    'Alan adı, posta kutuları, DNS güvenliği ve kullanıcı geçişini kontrollü biçimde planlıyoruz.',
  ],
  [
    'backup',
    'Sunucu yedekleme çözümleri sunuyor musunuz?',
    'İş sürekliliği hedeflerine göre yerel, dış lokasyon ve değiştirilemez kopyalar planlıyoruz.',
  ],
].map(([id, question, answer]) => ({ id, question, answer }));
