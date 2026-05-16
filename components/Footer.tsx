import { dict } from '@/lib/site';

export function Footer({ locale }: { locale: string }) {
  const d = dict(locale);
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>Progetto Tours</h3>
          <p>hello@progettotours.com</p>
          <p>+39 000 000 0000</p>
          <p>Via Tunisi 5A, Rome</p>
        </div>
        <div>
          <p>{d.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
