import { siCloudflare, siDell, siFortinet, siVeeam, siVmware, type SimpleIcon } from 'simple-icons';
import { technologies } from '../../data/technologies';
import styles from './TechnologyShowcase.module.css';

const packagedMarks: Record<string, SimpleIcon> = {
  fortinet: siFortinet,
  vmware: siVmware,
  dell: siDell,
  veeam: siVeeam,
  cloudflare: siCloudflare,
};

const hostedMarks: Record<string, string> = {
  microsoft: '/images/technology/microsoft.svg',
  aws: '/images/technology/aws.svg',
  eset: '/images/technology/eset.svg',
};

const statistics = [
  { value: '10+', label: 'Yıllık Deneyim', icon: 'people' },
  { value: '250+', label: 'Kurumsal Müşteri', icon: 'building' },
  { value: '7/24', label: 'Teknik Destek', icon: 'headset' },
  { value: '%99.9', label: 'Sistem Uptime', icon: 'shield' },
  { value: '500+', label: 'Yönetilen Sunucu', icon: 'server' },
  { value: '15dk', label: 'Ortalama Müdahale', icon: 'clock' },
] as const;

function BrandMark({ logo, name }: { logo: string; name: string }) {
  const packaged = packagedMarks[logo];
  if (packaged) {
    return (
      <svg
        className={styles.brandMark}
        viewBox="0 0 24 24"
        role="img"
        aria-label={`${name} logosu`}
        style={{ color: `#${packaged.hex}` }}
      >
        <path fill="currentColor" d={packaged.path} />
      </svg>
    );
  }
  return (
    <img
      className={styles.brandMark}
      src={hostedMarks[logo]}
      width="96"
      height="48"
      loading="lazy"
      decoding="async"
      alt={`${name} logosu`}
    />
  );
}

function StatIcon({ type }: { type: (typeof statistics)[number]['icon'] }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  const paths = {
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M3.5 19c.5-4 2.5-6 5.5-6s5 2 5.5 6M14 14c3.5-.5 5.5 1.2 6 5" />
      </>
    ),
    building: (
      <>
        <path d="M5 21V4h11v17M16 9h3v12M8 8h2M12 8h1M8 12h2M12 12h1M8 16h2M12 16h1M3 21h18" />
      </>
    ),
    headset: (
      <>
        <path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2ZM20 13h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2ZM17 19c-1 2-2.5 2-5 2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 20 6v5c0 5-3.2 8.2-8 10-4.8-1.8-8-5-8-10V6l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </>
    ),
    server: (
      <>
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01M7 17h.01M11 7h7M11 17h7" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>
      {paths[type]}
    </svg>
  );
}

export default function TechnologyShowcase() {
  return (
    <>
      <section className={styles.showcase} aria-labelledby="technology-showcase-title">
        <header className={styles.intro} data-reveal="up">
          <span className={styles.eyebrow}>TEKNOLOJİ EKOSİSTEMİ</span>
          <h2 id="technology-showcase-title">Kullandığımız Teknolojiler</h2>
          <p>
            Kurumsal altyapı, güvenlik, bulut, yedekleme ve sistem yönetimi projelerinde yaygın ve
            güvenilir teknolojilerden yararlanıyoruz.
          </p>
        </header>
        <ul
          className={styles.technologyGrid}
          aria-label="Kullandığımız teknoloji platformları"
          data-reveal-group
          data-reveal-step="45"
        >
          {technologies.map((technology) => (
            <li className={styles.technology} key={technology.id} data-reveal="up">
              <div className={styles.brandMarkFrame} data-logo={technology.logo}>
                <BrandMark logo={technology.logo} name={technology.name} />
              </div>
              <h3>{technology.name}</h3>
              <p>{technology.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 58" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 30C240 40 430 37 600 26c90-6 150-6 240 0 190 13 380 12 600-4v36H0Z" />
        </svg>
      </div>
      <section className={styles.statistics} aria-label="DincerTech istatistikleri">
        <div className={styles.statisticsInner} data-reveal-group data-reveal-step="55">
          {statistics.map((stat) => (
            <article key={stat.label} data-reveal="up">
              <StatIcon type={stat.icon} />
              <div>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
