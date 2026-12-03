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

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Swastha Pyala Cafe & Restaurant Mhow | Swasthya Kadha, Millets & Healthy Food',
  description:
    'Swastha Pyala Wellness Cafe & Restaurant, Rudraksh Verma Complex, Rau Mandleshwar Road (Near Parsi Ki Tekri) Mhow (Indore) serves Ayurvedic kadhas for daily health, millet khichdi, besan chilla, sprouts, and refined-sugar-free healthy meals. Order online or visit Main Branch.',
  keywords: [
    'Swastha Pyala',
    'Swasthya',
    'Swasthya Cafe Mhow',
    'Swastha Pyala Cafe Mhow',
    'Healthy food in Mhow',
    'Ayurvedic kadha Mhow',
    'Millet restaurant Mhow Indore',
    'Sugar free cafe Mhow',
    'Restaurant near Parsi ki Tekri Mhow',
    'Gawali Palasia cafe',
    'Khichdi and sprouts Mhow',
    'Gym Diet in Mhow Indore',
    'Natural Detox Drinks',
    'Sprouts',
    'Gud Chai',
    'Winter Special Chai & Coffee',
    'Wellness Consultant',
    'Yoga Tharapy',
    'swasthapyala',
    'Desi Cow Ghee Recipe',
    'No Sugar No Refind Concept',
    'Health Tips',
    'Chilla',
    'Paratha',
    'Healthy Salad',
  ],
  alternates: {
    canonical: 'https://www.swasthapyala.in',
  },
  openGraph: {
    title: 'Swastha Pyala Cafe & Restaurant | Healthy & Ayurvedic Food in Mhow',
    description:
      'Wholesome millet meals, Ayurvedic kadhas, chilla, and jaggery-sweetened beverages in Gawali Palasia, Mhow, Indore.',
    url: 'https://www.swasthapyala.in',
    siteName: 'Swastha Pyala',
    locale: 'en_IN',
    type: 'website',
  },
}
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
