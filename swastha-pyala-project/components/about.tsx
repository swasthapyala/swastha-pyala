import Image from 'next/image'
import { Droplets, Sprout, Wheat } from 'lucide-react'

const pillars = [
  { icon: Wheat, title: 'Millet-first', text: 'Ragi, jowar and bajra replace refined flour wherever we can.' },
  { icon: Sprout, title: 'Farm fresh', text: 'Vegetables sourced every morning from local growers.' },
  { icon: Droplets, title: 'Cold-pressed oils', text: 'Groundnut, mustard and coconut oils — never reused.' },
]

export function About() {
  return (
    <section id="about" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-28">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/interior.png"
            alt="The warm, plant-filled dining room at Swastha Pyala"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">Our Story</p>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            &ldquo;Swastha&rdquo; means healthy. It&apos;s our promise on every plate.
          </h2>
          <p className="text-pretty leading-relaxed text-primary-foreground/80">
            Swastha Pyala began with a simple idea: the food we grew up with — home-style dal,
            fresh rotis, seasonal sabzi — is the healthiest food there is. We bring those recipes
            to a warm, relaxed cafe where families, friends and solo diners all feel at home.
          </p>
          <ul className="mt-2 grid gap-6 sm:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-2">
                <Icon className="size-6 text-accent" aria-hidden="true" />
                <h3 className="font-sans text-base font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-primary-foreground/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
