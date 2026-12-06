import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SITE_CONFIG, buildBreadcrumbSchema } from '../config/site';

export const CookiePolicy: React.FC = () => (
  <>
    <SEO
      title="Çerez Politikası | Diyetisyen Ezgi Onaylı Küp"
      description="Diyetisyen Ezgi Onaylı Küp web sitesi çerez politikası: reklam, analitik veya profilleme çerezi kullanılmamaktadır."
      path="/cerez"
      canonicalPath="/cerez"
      schemas={[
        buildBreadcrumbSchema([
          { name: 'Ana Sayfa', path: '/' },
          { name: 'Çerez Politikası', path: '/cerez' },
        ]),
      ]}
    />
    <article style={{ paddingTop: 'calc(var(--navbar-height) + 3.5rem)', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <p className="section-eyebrow" style={{ marginBottom: '0.75rem' }}>Çerez Kullanımı Hakkında</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', marginBottom: '1rem' }}>
          Çerez Politikası
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)', marginBottom: '2.5rem' }}>
          Son güncelleme: Aralık 2026
        </p>

        <div style={{ color: 'var(--color-text-mid)', lineHeight: 1.85, fontSize: 'var(--text-base)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <p>
            <strong>{SITE_CONFIG.siteUrl}</strong> web sitesi, ziyaretçileri izleyen veya profilleyen çerezler
            kullanmadan çalışacak şekilde tasarlanmıştır.
          </p>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              1. Birinci Taraf Çerez Kullanmıyoruz
            </h2>
            <p>
              Web sitemiz tarafından tarayıcınıza herhangi bir <strong>reklam, pazarlama, hedefleme, oturum veya
              analitik çerezi</strong> (Google Analytics, Meta Pixel vb.) yerleştirilmemektedir.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              2. Üçüncü Taraf Gömülü İçerikler
            </h2>
            <p>
              Ana sayfada yer alan Instagram akışı (<strong>Behold</strong>), Google değerlendirme özeti
              (<strong>Featurable</strong>) ve yazı tipi yüklemeleri (<strong>Google Fonts</strong>) ilgili üçüncü taraf
              sunucularından doğrudan çekilir. Ayrıca WhatsApp, Instagram veya Google Haritalar bağlantılarına
              tıklayarak sitemizden ayrıldığınızda ilgili platformlar kendi çerez politikalarını uygulayabilir.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              3. Tarayıcı Ayarlarınız
            </h2>
            <p>
              Tarayıcınızın gizlilik ve güvenlik ayarları üzerinden üçüncü taraf çerezlerini dilediğiniz zaman
              engelleyebilir veya silebilirsiniz. Çerezleri devre dışı bırakmanız web sitemizin temel içeriğini
              okumanızı engellemez.
            </p>
          </section>

          <p style={{ marginTop: '1rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
            İlgili belgeler:{' '}
            <Link to="/kvkk/" style={{ color: 'var(--color-aqua-dark)', textDecoration: 'underline' }}>
              KVKK Aydınlatma Metni
            </Link>{' '}
            ·{' '}
            <Link to="/gizlilik/" style={{ color: 'var(--color-aqua-dark)', textDecoration: 'underline' }}>
              Gizlilik Politikası
            </Link>
          </p>
        </div>
      </div>
    </article>
  </>
);
