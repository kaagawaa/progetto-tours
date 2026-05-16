import Link from 'next/link';
import { dict, getLandmarks } from '@/lib/site';

export default async function ToursPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = dict(locale);
  const landmarks = getLandmarks(locale);
  return (
    <main className="section">
      <div className="container intro-block">
        <span className="pill">{d.tourHighlights}</span>
        <h1>{d.completeRoute}</h1>
        <p>{d.completeRouteText}</p>
      </div>
      <div className="container landmarks">
        {landmarks.map((item) => (
          <article key={item.title} className="landmark-card">
            <img src={item.image} alt={item.title} width="1400" height="1000" loading="lazy" />
            <div className="landmark-copy">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link href={`/${locale}/booking`} className="primary-btn">{d.reserveComplete}</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
