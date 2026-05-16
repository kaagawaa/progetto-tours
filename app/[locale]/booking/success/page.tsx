import { dict } from '@/lib/site';

export default async function SuccessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = dict(locale);
  return (
    <main className="section"><div className="container simple-box"><h1>{d.bookingReceived}</h1><p>{d.successText}</p></div></main>
  );
}
