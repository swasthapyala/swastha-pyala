'use client'

import { type FormEvent } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/lib/site-data'

const fieldClass =
  'h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none transition-shadow focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

export function Reservation() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()

    const message = [
      `Hello ${site.fullName}, I'd like to reserve a table.`,
      `Name: ${get('name')}`,
      `Phone: ${get('phone')}`,
      `Date: ${get('date')}`,
      `Time: ${get('time')}`,
      `Guests: ${get('guests')}`,
      get('notes') && `Notes: ${get('notes')}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <section id="reserve" aria-labelledby="reserve-heading" className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="flex flex-col gap-5 md:col-span-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Reservations</p>
          <h2 id="reserve-heading" className="text-3xl font-semibold md:text-5xl">
            Save your seat at our table
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Planning a family lunch, birthday or a quiet coffee? Send us your details and we&apos;ll
            confirm your booking on WhatsApp within minutes.
          </p>
          <a
            href={site.phoneHref}
            className="mt-2 flex w-fit items-center gap-3 rounded-2xl bg-secondary px-4 py-3 transition-colors hover:bg-secondary/70"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs text-muted-foreground">Prefer to call?</span>
              <span className="font-semibold">{site.phone}</span>
            </span>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 md:col-span-3 md:p-8"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium">Full name</label>
            <input id="name" name="name" required autoComplete="name" className={fieldClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-sm font-medium">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              pattern="[0-9+\s\-]{8,15}"
              className={fieldClass}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="date" className="text-sm font-medium">Date</label>
            <input id="date" name="date" type="date" required min={today} className={fieldClass} />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="time" className="text-sm font-medium">Time</label>
            <input id="time" name="time" type="time" required min="07:30" max="22:30" className={fieldClass} />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="guests" className="text-sm font-medium">Number of guests</label>
            <select id="guests" name="guests" required defaultValue="2" className={fieldClass}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'guest' : 'guests'}
                </option>
              ))}
              <option value="13+">13+ (group booking)</option>
            </select>
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="notes" className="text-sm font-medium">
              Special requests <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              maxLength={300}
              className={`${fieldClass} h-auto py-2.5`}
              placeholder="Birthday, allergies, high chair..."
            />
          </div>
          <Button type="submit" size="lg" className="h-12 rounded-full text-base sm:col-span-2">
            <MessageCircle data-icon="inline-start" />
            Request via WhatsApp
          </Button>
        </form>
      </div>
    </section>
  )
}
