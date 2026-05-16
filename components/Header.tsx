'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { dict, locales } from '@/lib/site';

export function Header({ locale }: { locale: string }) {
  const d = dict(locale);
  const router = useRouter();

  return (
    <header className="header">
      <div className="container nav">
        <Link href={`/${locale}`} className="brand"><span className="brand-icon">PT</span><span>{d.brand}</span></Link>
        <nav className="nav-links">
          <Link href={`/${locale}/tours`}>{d.nav[0]}</Link>
          <Link href={`/${locale}/booking`}>{d.nav[1]}</Link>
          <Link href={`/${locale}/about`}>{d.nav[2]}</Link>
          <Link href={`/${locale}/faq`}>{d.nav[3]}</Link>
          <Link href={`/${locale}/contact`}>{d.nav[4]}</Link>
          <div className="language-select-wrap">
            <label htmlFor="language-switcher" className="sr-only">Choose language</label>
            <select
              id="language-switcher"
              className="language-select"
              value={locale}
              onChange={(e) => router.push(`/${e.target.value}`)}
            >
              {locales.map((l) => (
                <option key={l} value={l}>{l.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </nav>
      </div>
    </header>
  );
}
