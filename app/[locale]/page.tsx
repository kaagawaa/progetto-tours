import Link from 'next/link';
import { InteractiveReserve } from '@/components/InteractiveReserve';
import { dict, getLandmarks, photo } from '@/lib/site';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = dict(locale);
  const landmarks = getLandmarks(locale);

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">{d.heroBadge}</span>
            <h1>{d.heroTitle}</h1>
            <p>{d.heroText}</p>
            <p className="lang-line">{d.langText}</p>
            <div className="hero-buttons">
              <Link href={`/${locale}/booking`} className="primary-btn">{d.reserve}</Link>
              <Link href={`/${locale}/tours`} className="secondary-btn">{d.discover}</Link>
            </div>
          </div>
          <div className="logo-card logo-box">
            <img src="/user-images/logo-progetto-tour-italy-roma.jpg" alt="Progetto Tour Italy Roma logo" width="800" height="800" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mosaic">
          <img src={photo.cart} alt="Golf cart in Rome" width="1400" height="1000" loading="lazy" />
          <img src={photo.vatican} alt="Vatican City in Rome" width="1400" height="1000" loading="lazy" />
          <img src={photo.colosseum} alt="Colosseum in Rome" width="1400" height="1000" loading="lazy" />
          <img src={photo.bridge} alt="Rome bridge by night" width="1400" height="1000" loading="lazy" />
        </div>
      </section>

      <section className="section soft">
        <div className="container intro-block">
          <span className="pill">{d.fullRome}</span>
          <h2>{d.fullRomeTitle}</h2>
          <p>{d.fullRomeText}</p>
        </div>
        <div className="container cards three">
          <article className="card"><h3>{locale === 'it' ? 'Tour Essential' : locale === 'fr' ? 'Tour Essentiel' : locale === 'es' ? 'Tour Esencial' : 'Essential Tour'}</h3><p>{d.essentialCard}</p></article>
          <article className="card"><h3>{locale === 'it' ? 'Tour Experience' : locale === 'fr' ? 'Tour Expérience' : locale === 'es' ? 'Tour Experiencia' : 'Experience Tour'}</h3><p>{d.experienceCard}</p></article>
          <article className="card"><h3>{d.easyBooking}</h3><p>{d.reservationCard}</p></article>
        </div>
      </section>

      <section className="section">
        <div className="container intro-block">
          <span className="pill">{d.placesIncluded}</span>
          <h2>{d.placesTitle}</h2>
          <p>{d.placesText}</p>
        </div>
        <div className="container landmarks">
          {landmarks.map((item) => (
            <article key={item.title} className="landmark-card">
              <img src={item.image} alt={item.title} width="1400" height="1000" loading="lazy" />
              <div className="landmark-copy">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link href={`/${locale}/booking`} className="ghost-btn">{d.reserveFull}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section accent-zone">
        <div className="container booking-grid">
          <div>
            <span className="pill">{d.easyBooking}</span>
            <h2>{d.bookingTitle}</h2>
            <p>{d.bookingText}</p>
            <p>{d.easyBookingText}</p>
          </div>
          <InteractiveReserve locale={locale} />
        </div>
      </section>
    </main>
  );
}
