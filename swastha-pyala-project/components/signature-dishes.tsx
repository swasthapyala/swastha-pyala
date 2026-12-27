import Image from 'next/image'
import { signatureDishes } from '@/lib/site-data'

export function SignatureDishes() {
  return (
    <section aria-labelledby="signature-heading" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Guest Favourites</p>
          <h2 id="signature-heading" className="text-3xl font-semibold md:text-5xl">
            Signature plates
          </h2>
        </div>
        <p className="max-w-sm text-pretty text-muted-foreground">
          The dishes our regulars come back for, again and again.
        </p>
      </div>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {signatureDishes.map((dish) => (
          <li key={dish.name} className="group flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted">
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl font-semibold">{dish.name}</h3>
                <span className="shrink-0 font-serif text-lg font-semibold text-primary">{dish.price}</span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{dish.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
