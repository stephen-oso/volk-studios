import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'VOLK Studio — Bespoke Restomod Builds',
  description: 'We don\'t restore cars. We reinvent them.',
  openGraph: {
    title: 'VOLK Studio — Bespoke Restomod Builds',
    description: 'We don\'t restore cars. We reinvent them.',
    url: 'https://volkstudio.com',
    siteName: 'VOLK Studio',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VOLK Studio — Bespoke Restomod Builds',
    description: 'We don\'t restore cars. We reinvent them.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  )
}
