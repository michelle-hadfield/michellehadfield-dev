import type { Metadata } from 'next'
import Image from 'next/image'
import { getDictionary } from '@/lib/i18n'
import SideBySidePhotos from '@/components/SideBySidePhotos'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary('personal')
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

export default async function PersonalPage() {
  const t = await getDictionary('personal')

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
            {t.eyebrow}
          </p>
          <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight mb-6">
            {t.heading}
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            {t.intro}
          </p>
        </div>
        <SideBySidePhotos
          left={{
            src: '/images/backpacking.jpeg',
            alt: 'An AI generate brushstroke portrait of Michelle Hadfield',

          }}
          right={{
            src: '/images/boulder_lake.jpeg',
            alt: 'Michelle Hadfield in front of a mountain lake',
          }}
          size="md"
          className="mx-auto sm:mx-0"
          priority
        />
      </header>

      <section aria-labelledby="interests-heading">
        <h2
          id="interests-heading"
          className="font-mono text-xl font-semibold text-purple mb-8"
        >
          {t.interests.heading}
        </h2>
        <ul className="space-y-6" aria-label="Personal interests">
          {t.interests.items.map(({ label, photo, description }) => (
            <li key={label} className="card overflow-hidden">
              <div className="grid grid-cols-[8rem_1fr] sm:grid-cols-[25%_75%]">
                <div className="relative h-32 sm:h-full sm:min-h-[180px] sm:row-span-2">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 128px, 25vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-mono font-semibold text-white self-center px-4 py-3 sm:px-6 sm:pt-6 sm:pb-2">
                  {label}
                </h3>
                <p className="col-span-2 sm:col-span-1 px-4 pb-4 pt-3 sm:px-6 sm:pb-6 sm:pt-0 text-text-secondary text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
