import { Clock, Globe, MapPin, Phone, Wallet } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className="px-4 pb-20 md:px-6 md:pb-28">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-accent/30 p-8 md:grid-cols-3 md:p-12">
        <div className="flex flex-col gap-4">
          <h2 id="visit-heading" className="text-3xl font-semibold md:text-4xl">Come visit us</h2>
          <p className="text-pretty text-muted-foreground">
            Dine in, take away, or order for your office. We&apos;re open all week.
          </p>
          <a
            href={site.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: 'lg' }), 'mt-2 h-11 w-fit rounded-full px-5')}
          >
            Get Directions
          </a>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="font-sans text-sm font-semibold">Address</h3>
              <p className="text-sm text-muted-foreground">{site.address}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="font-sans text-sm font-semibold">Phone</h3>
              <p className="text-sm text-muted-foreground">
                <a href={site.phoneHref} className="hover:text-foreground">
                  {site.phone}
                </a>
                {' / '}
                <a href={site.altPhoneHref} className="hover:text-foreground">
                  {site.altPhone}
                </a>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Globe className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="font-sans text-sm font-semibold">Web &amp; Social</h3>
              <p className="flex flex-col text-sm text-muted-foreground">
                <a href={site.websiteHref} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                  {site.website}
                </a>
                <a href={site.socialHref} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                  {site.social}
                </a>
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Wallet className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h3 className="font-sans text-sm font-semibold">Payments</h3>
              <p className="text-sm text-muted-foreground">{site.payments}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div className="flex-1">
            <h3 className="font-sans text-sm font-semibold">Opening hours</h3>
            <dl className="mt-2 flex flex-col gap-2 text-sm">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 border-b border-foreground/10 pb-2">
                  <dt className="text-muted-foreground">{h.days}</dt>
                  <dd className="whitespace-nowrap text-right font-medium">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
