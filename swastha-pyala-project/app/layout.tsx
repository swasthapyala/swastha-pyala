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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Wellness Cafe', 'Restaurant'],
  name: 'Swastha Pyala Wellness Cafe & Restaurant',
  url: 'https://www.swasthapyala.in/',
  logo: 'https://www.swasthapyala.in/favicon.ico',
  image: 'https://www.swasthapyala.in/favicon.ico',
  servesCuisine: '100% Vegetarian, Millet, Herbal Kadha, Jaggery & Honey Beverages',
  parentOrganization: {
    '@type': 'Organization',
    name: 'Digi Aves Group of Services',
    url: 'https://www.digiaves.in/',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress:
      'Shop No 9 & 10, Rudraksh Verma Complex, Rau-Mandleshwar Road, near Parsi Ki Tekri, Gawali Palasia',
    addressLocality: 'Mhow',
    addressRegion: 'MP',
    postalCode: '453441',
    addressCountry: 'IN',
    contact: '+91 8823882888',
  },
  areaServed: ['Mhow', 'Dr. Ambedkar Nagar', 'Indore'],
}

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
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
