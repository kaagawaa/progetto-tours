import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Progetto Tours Rome',
  description: 'Multilingual private golf cart tours in Rome.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
