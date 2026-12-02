'use client'

import { useState } from 'react'
import { menu } from '@/lib/site-data'
import { cn } from '@/lib/utils'

export function MenuSection() {
  const [activeId, setActiveId] = useState(menu[0].id)
  const active = menu.find((c) => c.id === activeId) ?? menu[0]

  return (
    <section id="menu" aria-labelledby="menu-heading" className="bg-secondary/60">
      <div className="mx-auto max-w-5xl px-4 py-20 md:px-6 md:py-28">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Wellness Menu</p>
          <h2 id="menu-heading" className="text-3xl font-semibold md:text-5xl">
            Sattvic meals, artisan brews &amp; wholesome snacks
          </h2>
          <p className="max-w-md text-pretty text-muted-foreground">
            Cooked in pure cow ghee with jaggery instead of refined sugar. All prices in INR.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="mb-8 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center md:overflow-visible"
        >
          {menu.map((category) => {
            const selected = category.id === activeId
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={selected}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                  selected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:border-primary/40',
                )}
              >
                {category.label}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="rounded-3xl bg-card px-6 py-6 md:px-10 md:py-8"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3 border-b-2 border-primary pb-4">
            <h3 className="font-serif text-2xl font-semibold">{active.label}</h3>
            <span className="rounded-full bg-accent/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              {active.badge}
            </span>
          </div>

          <ul className="grid gap-x-10 md:grid-cols-2">
            {active.items.map((item) => (
              <li key={item.name} className="flex flex-col gap-1 border-b border-dashed border-border py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-sans text-base font-semibold">{item.name}</h4>
                  <span className="shrink-0 font-serif text-lg font-semibold text-primary">
                    <span className="sr-only">Price: </span>
                    {item.price}
                  </span>
                </div>
                {item.note && (
                  <p className="text-xs font-medium uppercase tracking-wider text-primary/80">{item.note}</p>
                )}
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
