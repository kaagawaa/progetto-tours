import { InteractiveReserve } from '@/components/InteractiveReserve';
import { dict, photo } from '@/lib/site';

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = dict(locale);
  return (
    <main className="section">
      <div className="container booking-grid">
        <div>
          <span className="pill">{d.reservation}</span>
          <h1>{d.bookingTitle}</h1>
          <p>{d.bookingText}</p>
          <p className="lang-line">{d.langText}</p>
          <img src={photo.cart} alt="Golf cart reservation visual" width="1400" height="1000" loading="lazy" />
        </div>
        <InteractiveReserve locale={locale} />
      </div>
    </main>
  );
}
