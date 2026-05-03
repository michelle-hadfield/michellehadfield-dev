import SideBySidePhotos from '@/components/SideBySidePhotos'

interface HeroProps {
  eyebrow: string
  subtitle: string
  tagline: string
}

export default function Hero({ eyebrow, subtitle, tagline }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="mb-20">
      <p className="font-mono text-neon-green text-sm tracking-widest mb-4 uppercase">
        {eyebrow}
      </p>

      <div className="flex flex-wrap items-center gap-x-10 gap-y-8 mb-6">
        <div className="max-w-xs">
          <h1
            id="hero-heading"
            className="font-mono text-5xl sm:text-6xl font-bold text-white text-glow-green leading-tight"
          >
            Michelle
            <br />
            Hadfield
          </h1>
          <h2 className="font-mono text-sm tracking-widest uppercase text-purple text-glow-purple mt-2">
            {subtitle}
          </h2>
        </div>

        <SideBySidePhotos
          left={{
            src: '/images/headshot.jpeg',
            alt: 'Michelle Hadfield, professional headshot',
          }}
          right={{
            src: '/images/outdoors.jpeg',
            alt: 'Michelle Hadfield outdoors',
          }}
          className="mx-auto sm:ml-auto sm:mr-0"
          priority
        />
      </div>

      <p className="text-text-secondary text-xl leading-relaxed max-w-2xl">
        {tagline}
      </p>
    </section>
  )
}
