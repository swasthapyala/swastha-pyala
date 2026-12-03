import Image from 'next/image'
import { ArrowRight, Star } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:gap-14 md:px-6 md:py-20">
      <div className="flex flex-col gap-6">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-secondary-foreground">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          Pure Veg · Fresh Daily
        </p>
        <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          Wholesome food,{' '}
          <span className="italic text-primary">made with love.</span>
        </h1>
        <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          At Swastha Pyala, we cook honest, nourishing meals with millets, fresh produce and
          cold-pressed oils — so every plate is as good for you as it tastes.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href="#reserve" className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-full px-6 text-base')}>
            Reserve a Table
            <ArrowRight data-icon="inline-end" />
          </a>
          <a
            href="/order.html"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#007046] px-6 text-base font-semibold text-white shadow-md transition hover:bg-[#007B82]"
          >
            🛒 Order Online
          </a>
          <a
            href="/order.html?member=1"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#E07A2B] px-6 text-base font-semibold text-white shadow-md transition hover:opacity-90"
          >
            🌟 Become a Member
          </a>
          <a
            href="#menu"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 rounded-full bg-transparent px-6 text-base')}
          >
            View Menu
          </a>
        </div>
        <div className="flex items-center gap-3 pt-2 text-sm text-muted-foreground">
          <div className="flex text-accent" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </div>
          <span>
            <span className="font-semibold text-foreground">4.8</span> from 1,200+ happy guests
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] md:aspect-square">
          <Image
            src="/images/hero.png"
            alt="A wholesome sattvic vegetarian spread served in brass bowls"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-5 left-4 rounded-2xl bg-card px-5 py-4 shadow-lg md:-left-6">
          <p className="font-serif text-2xl font-semibold text-primary">100%</p>
          <p className="text-sm text-muted-foreground">Vegetarian kitchen</p>
        </div>
      </div>
    </section>
  )
}
