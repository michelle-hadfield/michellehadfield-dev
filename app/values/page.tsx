import type { Metadata } from 'next'
import { getDictionary } from '@/lib/i18n'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary('values')
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

export default async function ValuesPage() {
  const t = await getDictionary('values')

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-14">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
          {t.eyebrow}
        </p>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight mb-6">
          {t.heading}
        </h1>
        <p className="text-text-secondary text-lg leading-relaxed">
          {t.intro}
        </p>
      </header>

      <ul className="space-y-10" aria-label="Values">
        {t.principles.map(({ number, title, body }) => (
          <li
            key={number}
            className="card p-8 flex flex-col sm:flex-row gap-6"
          >
            <div>
              <h2 className="font-mono text-lg font-semibold text-white mb-3">
                {title}
              </h2>
              <p className="text-text-secondary leading-relaxed">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
