'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { navLinks, site } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#top" className="flex items-center gap-2" aria-label={`${site.fullName} home`}>
          <Image
            src="/images/logo.png"
            alt=""
            width={48}
            height={48}
            priority
            className="size-12 rounded-lg bg-white object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold">{site.name}</span>
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
              Cafe &amp; Restaurant
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href="#reserve" className={cn(buttonVariants({ size: 'lg' }), 'rounded-full px-5')}>
            Book a Table
          </a>
        </nav>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border/60 px-4 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-xl"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#reserve"
            onClick={() => setOpen(false)}
            className={cn(buttonVariants({ size: 'lg' }), 'mt-3 h-11 w-full rounded-full')}
          ><a href="/order.html" className="text-sm font-semibold text-[#007046] hover:text-[#007B82]">
  Order Online
</a>
            Book a Table
          </a>
        </nav>
      )}
    </header>
  )
}
