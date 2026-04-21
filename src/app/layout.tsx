import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://sendany.app'),
  title: {
    default: 'SendAny — Share files instantly, no account needed',
    template: '%s | SendAny',
  },
  description: 'Upload and share any file up to 100MB. Files auto-delete after 24 hours or 10 downloads. No signup, no tracking, no BS.',
  keywords: ['file sharing', 'send files', 'temporary file upload', 'anonymous file transfer', 'free file share'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'SendAny',
    title: 'SendAny — Share files instantly',
    description: 'Upload and share files up to 100MB. No account needed. Auto-expires in 24h.',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SendAny — Share files instantly',
    description: 'Upload and share files up to 100MB. No account needed. Auto-expires in 24h.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
