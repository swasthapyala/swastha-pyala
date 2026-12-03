import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Serif_Display } from 'next/font/google'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif-display',
})

export const metadata: Metadata = {
  title: 'Swastha Pyala Cafe & Restaurant | Wholesome Food, Made with Love',
  description:
    'Swastha Pyala Cafe & Restaurant serves fresh, wholesome vegetarian food, millet specials, healthy bowls and handcrafted beverages. Reserve your table today.',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  generator: 'v0.app',
}
  export const metadata: Metadata = {
  title: 'Swastha Pyala Cafe & Restaurant | Wholesome Food, Made with Love',
  description:
    'Swastha Pyala Cafe & Restaurant serves fresh, wholesome vegetarian food, millet specials, healthy bowls and handcrafted beverages. Reserve your table today.',
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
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
  colorScheme: 'light',
  themeColor: '#f6f1e4',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={dmSerifDisplay.variable}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
