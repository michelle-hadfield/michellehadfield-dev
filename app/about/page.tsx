import type { Metadata } from 'next'
import { getDictionary } from '@/lib/i18n'
import SideBySidePhotos from '@/components/SideBySidePhotos'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary('about')
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

export default async function AboutPage() {
  const t = await getDictionary('about')

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
            {t.eyebrow}
          </p>
          <h1 className="font-mono text-2xl sm:text-3xl font-bold text-white text-glow-green leading-tight">
            {t.heading}
          </h1>
        </div>
        <SideBySidePhotos
          left={{
            src: '/images/presentation.jpeg',
            alt: 'Michelle Hadfield presenting',
          }}
          right={{
            src: '/images/highline.jpeg',
            alt: 'Michelle Hadfield outdoors',
          }}
          size="md"
          className="mx-auto sm:mx-0"
          priority
        />
      </header>

      <div className="space-y-8">
        <section aria-labelledby="intro-heading">
          <h2
            id="intro-heading"
            className="font-mono text-xl font-semibold text-purple mb-4"
          >
            {t.sections.whoIAm.heading}
          </h2>
          <div className="space-y-4 text-text-secondary leading-relaxed">
            {t.sections.whoIAm.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="skills-heading">
          <h2
              id="skills-heading"
              className="font-mono text-xl font-semibold text-purple mb-4"
          >
            {t.sections.skills.heading}
          </h2>
          <ul
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              aria-label="Technical skills"
          >
            {t.sections.skills.items.map((skill) => (
                <li
                    key={skill}
                    className="font-mono text-sm text-neon-green bg-neon-green/5 border border-neon-green/20 rounded-lg px-3 py-2 text-center"
                >
                  {skill}
                </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="background-heading">
          <h2
            id="background-heading"
            className="font-mono text-xl font-semibold text-purple mb-4"
          >
            {t.sections.background.heading}
          </h2>
          <div className="space-y-8">
            {t.sections.background.subsections.map((sub) => (
              <div key={sub.label}>
                <h3 className="font-mono text-sm font-semibold text-neon-green tracking-widest uppercase mb-3">
                  {sub.label}
                </h3>
                <div className="space-y-4 text-text-secondary leading-relaxed">
                  {sub.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
