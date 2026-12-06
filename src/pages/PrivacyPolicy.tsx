import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SITE_CONFIG, buildBreadcrumbSchema } from '../config/site';

export const PrivacyPolicy: React.FC = () => (
  <>
    <SEO
      title="Gizlilik Politikası | Diyetisyen Ezgi Onaylı Küp"
      description="Diyetisyen Ezgi Onaylı Küp web sitesi gizlilik politikası: veri minimizasyonu, statik yayın altyapısı ve üçüncü taraf bağlantılar."
      path="/gizlilik"
      canonicalPath="/gizlilik"
      schemas={[
        buildBreadcrumbSchema([
          { name: 'Ana Sayfa', path: '/' },
          { name: 'Gizlilik Politikası', path: '/gizlilik' },
        ]),
      ]}
    />
    <article style={{ paddingTop: 'calc(var(--navbar-height) + 3.5rem)', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <p className="section-eyebrow" style={{ marginBottom: '0.75rem' }}>Veri Minimizasyonu & Gizlilik</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', marginBottom: '1rem' }}>
          Gizlilik Politikası
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)', marginBottom: '2.5rem' }}>
          Son güncelleme: Aralık 2026
        </p>

        <div style={{ color: 'var(--color-text-mid)', lineHeight: 1.85, fontSize: 'var(--text-base)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <p>
            <strong>Diyetisyen {SITE_CONFIG.personName}</strong> olarak ziyaretçilerimizin gizliliğine önem veriyoruz.
            Bu politika, <strong>{SITE_CONFIG.siteUrl}</strong> adresini ziyaret ettiğinizde hangi teknik verilerin
            işlendiğini ve gizliliğinizin nasıl korunduğunu açıklar.
          </p>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              1. Kişisel Veri Toplamama İlkesi
            </h2>
            <p>
              Web sitemiz statik HTML/CSS/JavaScript dosyalarından oluşur. Sitemizde herhangi bir veritabanı, üyelik
              paneli, e-posta bülteni listesi, ödeme altyapısı veya ziyaretçi profilleme sistemi bulunmamaktadır.
              İletişim ve Online Danışmanlık sayfalarındaki formlar yalnızca tarayıcınızda bir WhatsApp mesaj taslağı
              oluşturur ve hiçbir veriyi site sunucusuna kaydetmez.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              2. Barındırma ve Teknik İçerik Sağlayıcıları
            </h2>
            <p>
              Sayfaların güvenli şekilde görüntülenebilmesi (HTTPS) ve güncel sosyal/harita içeriklerinin yüklenebilmesi
              için tarayıcınız aşağıdaki dış servislerle doğrudan teknik bağlantı kurar (IP adresi ve standart tarayıcı
              başlıkları teknik gereklilik olarak bu sunuculara iletilir):
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li><strong>GitHub Pages:</strong> Web sitesinin statik dosya barındırma ve SSL/HTTPS dağıtım altyapısı.</li>
              <li><strong>Google Fonts:</strong> Sayfa yazı tiplerinin yüklenmesi.</li>
              <li><strong>Behold (behold.so):</strong> Resmi Instagram hesabımızdaki herkese açık gönderilerin görüntülenmesi.</li>
              <li><strong>Featurable (featurable.com):</strong> Google Haritalar’daki güncel değerlendirme özetinin görüntülenmesi.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              3. Harici Bağlantılar
            </h2>
            <p>
              Sitemizde WhatsApp, Instagram, LinkedIn ve Google Haritalar gibi harici platformlara yönlendiren
              bağlantılar yer almaktadır. Bu bağlantılara tıkladığınızda ilgili platformların kendi gizlilik politikaları
              geçerli olur.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              4. İletişim
            </h2>
            <p>
              Gizlilik politikamızla ilgili sorularınız için <strong>{SITE_CONFIG.email}</strong> veya{' '}
              <strong>{SITE_CONFIG.phoneDisplay}</strong> üzerinden bizimle iletişime geçebilirsiniz.
            </p>
          </section>

          <p style={{ marginTop: '1rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
            İlgili belgeler:{' '}
            <Link to="/kvkk/" style={{ color: 'var(--color-aqua-dark)', textDecoration: 'underline' }}>
              KVKK Aydınlatma Metni
            </Link>{' '}
            ·{' '}
            <Link to="/cerez/" style={{ color: 'var(--color-aqua-dark)', textDecoration: 'underline' }}>
              Çerez Politikası
            </Link>
          </p>
        </div>
      </div>
    </article>
  </>
);
