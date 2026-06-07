import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://renangomes.tattoo'),
  title: {
    default: 'Renan Gomes — Black & Gray Tattoo Artist',
    template: '%s | Renan Gomes',
  },
  description:
    'Renan Gomes is a premium black & gray tattoo artist specializing in portraits, realism, and fine line work for discerning clients across Europe. Book a private consultation.',
  keywords: [
    'Renan Gomes',
    'black and gray tattoo',
    'tattoo artist Europe',
    'realism tattoo',
    'portrait tattoo',
    'fine line tattoo',
    'custom tattoo',
  ],
  authors: [{ name: 'Renan Gomes' }],
  openGraph: {
    title: 'Renan Gomes — Black & Gray Tattoo Artist',
    description:
      'Premium black & gray tattoo work — portraits, realism, and fine line. Booking private consultations across Europe.',
    type: 'website',
    locale: 'en_GB',
    images: [{ url: '/renan-portrait.png', width: 1200, height: 1600 }],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} scroll-smooth bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
