import { dict } from '@/lib/site';

export default async function FailurePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = dict(locale);
  return (
    <main className="section"><div className="container simple-box"><h1>{d.paymentFailed}</h1><p>{d.failureText}</p></div></main>
  );
}
