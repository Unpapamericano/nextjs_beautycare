import type { Metadata } from 'next';

import './globals.css'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  ...(process.env.SITE_URL ? { alternates: { canonical: process.env.SITE_URL } } : {}),
  openGraph: { title: 'Fusspflege und Nageldesign', locale: 'de_DE', type: 'website' },
  title: 'Fusspflege und Nageldesign',
  description: 'Fußpflege und Schönheitssalon',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>
        <Navbar />
          <main className="relative overflow-hidden">
            {children}
          </main>
        <Footer />
        </body>
    </html>
  )
}
