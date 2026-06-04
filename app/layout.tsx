import { Analytics } from '@vercel/analytics/next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { JsonLd } from '@/components/json-ld'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://amubjacontainers.com'
const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '+91XXXXXXXXXX'
const companyAddress = process.env.NEXT_PUBLIC_COMPANY_ADDRESS || 'Chhatral GIDC, Gujarat, India'
const enableAnalytics = process.env.VERCEL === '1' || process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Amubja Containers - Premium Corrugated Boxes | Est. 1989',
  description: 'Premium corrugated boxes manufactured by Amubja Containers since 1989. Custom boxes in all sizes, GSM, colors, and paper grades. Located in Chhatral GIDC, Gujarat.',
  keywords: ['corrugated boxes', 'cardboard boxes', 'custom boxes', 'packaging', 'manufacturing', 'Gujarat', 'Amubja Containers'],
  creator: 'Amubja Containers',
  publisher: 'Amubja Containers',
  generator: 'Next.js',
  applicationName: 'Amubja Containers',
  referrer: 'strict-origin-when-cross-origin',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Amubja Containers',
    title: 'Amubja Containers - Premium Corrugated Boxes Since 1989',
    description: 'Custom corrugated boxes for all your packaging needs. Premium quality, competitive prices.',
    images: [{
      url: `${siteUrl}/og-image.png`,
      width: 1200,
      height: 630,
      alt: 'Amubja Containers - Premium Corrugated Boxes',
      type: 'image/png',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amubja Containers - Premium Corrugated Boxes',
    description: 'Custom corrugated boxes for all your packaging needs.',
    images: [`${siteUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#d4a574',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased">
        <JsonLd />
        <main>{children}</main>
        {enableAnalytics && <Analytics />}
      </body>
    </html>
  )
}
