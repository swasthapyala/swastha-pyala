import { About } from '@/components/about'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { Reservation } from '@/components/reservation'
import { SignatureDishes } from '@/components/signature-dishes'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Visit } from '@/components/visit'

import YogaMembershipSection from '@/components/YogaMembershipSection'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <SignatureDishes />
        <MenuSection />
        <Reservation />
        <Visit />
        <YogaMembershipSection />
      </main>
      <SiteFooter />
    </>
  )
}
