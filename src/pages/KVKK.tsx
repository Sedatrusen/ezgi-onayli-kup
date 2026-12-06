import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SITE_CONFIG, buildBreadcrumbSchema } from '../config/site';

export const KVKK: React.FC = () => (
  <>
    <SEO
      title="KVKK Aydınlatma Metni | Diyetisyen Ezgi Onaylı Küp"
      description="Diyetisyen Ezgi Onaylı Küp 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında web sitesi aydınlatma metni."
      path="/kvkk"
      canonicalPath="/kvkk"
      schemas={[
        buildBreadcrumbSchema([
          { name: 'Ana Sayfa', path: '/' },
          { name: 'KVKK Aydınlatma Metni', path: '/kvkk' },
        ]),
      ]}
    />
    <article style={{ paddingTop: 'calc(var(--navbar-height) + 3.5rem)', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <p className="section-eyebrow" style={{ marginBottom: '0.75rem' }}>6698 Sayılı Kanun Kapsamında</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', marginBottom: '1rem' }}>
          KVKK Aydınlatma Metni
        </h1>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-light)', marginBottom: '2.5rem' }}>
          Son güncelleme: Aralık 2026
        </p>

        <div style={{ color: 'var(--color-text-mid)', lineHeight: 1.85, fontSize: 'var(--text-base)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <p>
            Bu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m. 10 ve Aydınlatma
            Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca, veri sorumlusu
            sıfatıyla <strong>Diyetisyen {SITE_CONFIG.personName}</strong> tarafından web sitesi ziyaretçilerini
            bilgilendirmek amacıyla hazırlanmıştır.
          </p>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              1. Veri Sorumlusunun Kimliği
            </h2>
            <p>
              <strong>Veri Sorumlusu:</strong> Diyetisyen {SITE_CONFIG.personName}<br />
              <strong>Adres:</strong> {SITE_CONFIG.address.streetAddress}, {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.addressLocality}<br />
              <strong>Telefon:</strong> {SITE_CONFIG.phoneDisplay}<br />
              <strong>E-posta:</strong> {SITE_CONFIG.email}
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              2. Web Sitesinin Veri İşleme Yapısı (Kayıt Tutulmaması)
            </h2>
            <p>
              <strong>{SITE_CONFIG.siteUrl}</strong> adresi statik bir bilgilendirme sitesidir. Web sitemizde
              üyelik sistemi, kullanıcı hesabı, e-posta bülteni aboneliği, reklam/analitik takip çerezi veya sunucu
              taraflı bir form veritabanı <strong>bulunmamaktadır</strong>. Ziyaretçilerden gereksiz kişisel veri
              toplanmaz ve site sunucularında kişisel veri saklanmaz.
            </p>
            <p style={{ marginTop: '0.75rem' }}>
              İletişim ve Online Danışmanlık sayfalarında yer alan formlar, girdiğiniz bilgileri web sitesine kaydetmez;
              yalnızca sizin gönder komutunuzla kendi cihazınızda <strong>WhatsApp</strong> sohbet ekranını açmak üzere
              mesaj taslağı oluşturur.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              3. Kendi Talebinizle İlettiğiniz Kişisel Veriler ve İşleme Amaçları
            </h2>
            <p>
              Telefon, WhatsApp veya e-posta kanalları üzerinden bizimle kendi iradenizle iletişime geçmeniz halinde
              paylaştığınız ad-soyad, telefon numarası, e-posta adresi, şehir ve talep mesajı içerikleri yalnızca:
            </p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li>Bilgi taleplerinizin yanıtlanması ve iletişim faaliyetlerinin yürütülmesi,</li>
              <li>Talep etmeniz halinde yüz yüze veya online beslenme danışmanlığı randevusunun planlanması,</li>
              <li>İlgili mevzuattan doğan yasal yükümlülüklerin yerine getirilmesi</li>
            </ul>
            <p style={{ marginTop: '0.5rem' }}>
              amaçlarıyla sınırlı ve ölçülü olarak işlenmektedir. Ticari elektronik ileti, toplu e-posta veya tanıtım
              mesajı gönderimi yapılmamaktadır.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              4. Toplama Yöntemi ve Hukuki Sebep
            </h2>
            <p>
              Kişisel verileriniz; telefon araması, WhatsApp mesajı veya e-posta yoluyla tamamen sizin tarafınızdan
              iletilmesi suretiyle elektronik veya sözlü ortamda elde edilir. Bu veriler KVKK m. 5/2-c (bir sözleşmenin
              kurulması veya ifasıyla doğrudan ilgili olması), m. 5/2-ç (veri sorumlusunun hukuki yükümlülüğünü yerine
              getirmesi) ve m. 5/2-f (ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaat)
              hukuki sebeplerine dayanılarak işlenir. Ön iletişim aşamasında sağlık bilgisi paylaşmamanız önerilir;
              danışmanlık sürecinde paylaşılan sağlık verileri ise yalnızca KVKK m. 6 kapsamında açık rızanız ve ilgili
              sağlık mevzuatı çerçevesinde işlenir.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              5. Kişisel Verilerin Aktarılması ve Yurt Dışı Altyapılar
            </h2>
            <p>
              İlettiğiniz bilgiler üçüncü kişi veya reklam/pazarlama kuruluşlarıyla paylaşılmaz, satılmaz. Ancak
              iletişim tercihiniz doğrultusunda <strong>WhatsApp (WhatsApp LLC / Meta)</strong> veya e-posta servisi
              üzerinden mesaj göndermeniz halinde, söz konusu haberleşme bu platformların kendi gizlilik politikaları
              ve yurt dışı sunucuları üzerinden gerçekleşmektedir. Yurt dışı tabanlı mesajlaşma uygulamalarını kullanmak
              istememeniz halinde doğrudan <strong>{SITE_CONFIG.phoneDisplay}</strong> numaralı telefon hattından
              ulaşabilirsiniz.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              6. Saklama Süresi ve İmha
            </h2>
            <p>
              Ön bilgi talebi niteliğindeki iletişim kayıtları, talebin yanıtlanması ve makul iletişim sürecinin
              tamamlanmasının ardından; danışmanlık ilişkisi kurulması halinde ise ilgili sağlık ve vergi mevzuatının
              öngördüğü yasal saklama süreleri boyunca muhafaza edilir, süre sonunda silinir veya yok edilir.
            </p>
          </section>

          <section>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: '1rem 0 0.75rem', color: 'var(--color-text-dark)' }}>
              7. KVKK m. 11 Kapsamındaki Haklarınız ve Başvuru
            </h2>
            <p>
              KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi
              talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, eksik veya yanlış
              işlenmişse düzeltilmesini isteme, kanunda öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini
              talep etme ve zarara uğramanız halinde giderilmesini isteme haklarına sahipsiniz.
            </p>
            <p style={{ marginTop: '0.75rem' }}>
              Haklarınıza ilişkin taleplerinizi <strong>{SITE_CONFIG.email}</strong> e-posta adresine veya{' '}
              <strong>{SITE_CONFIG.address.streetAddress}, {SITE_CONFIG.address.postalCode} {SITE_CONFIG.address.addressLocality}</strong>{' '}
              adresine yazılı olarak iletebilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
            </p>
          </section>

          <p style={{ marginTop: '1rem', fontSize: 'var(--text-sm)', color: 'var(--color-text-light)' }}>
            İlgili belgeler:{' '}
            <Link to="/gizlilik/" style={{ color: 'var(--color-aqua-dark)', textDecoration: 'underline' }}>
              Gizlilik Politikası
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
