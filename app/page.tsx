import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import UpdateCard from '@/components/UpdateCard'
import { getDictionary } from '@/lib/i18n'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary('home')
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

export default async function HomePage() {
  const t = await getDictionary('home')

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Hero eyebrow={t.hero.eyebrow} tagline={t.hero.tagline} />

      <section aria-labelledby="updates-heading">
        <h2
          id="updates-heading"
          className="font-mono text-2xl font-semibold text-purple text-glow-purple mb-8 flex items-center gap-3"
        >
          <span aria-hidden="true">▶</span>
          {t.updates.heading}
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.updates.items.map((update) => (
            <UpdateCard key={update.title} {...update} />
          ))}
        </div>
      </section>
    </div>
  )
}
