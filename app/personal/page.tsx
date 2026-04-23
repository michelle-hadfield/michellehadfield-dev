import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Personal Life',
  description:
    'The adventurous side of Michelle Hadfield — life beyond the screen.',
}

const interests = [
  {
    emoji: '🏔️',
    label: 'Adventure',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    emoji: '📚',
    label: 'Reading',
    description:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    emoji: '🎵',
    label: 'Music',
    description:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    emoji: '✈️',
    label: 'Travel',
    description:
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.',
  },
]

export default function PersonalPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
          Life Beyond Code
        </p>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight mb-6">
          Personal Life
        </h1>
        <p className="text-text-secondary text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. There&apos;s
          more to me than pull requests and system design — here&apos;s a glimpse.
        </p>
      </header>

      <section aria-labelledby="interests-heading">
        <h2
          id="interests-heading"
          className="font-mono text-xl font-semibold text-purple mb-8"
        >
          Things I Love
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2" aria-label="Personal interests">
          {interests.map(({ emoji, label, description }) => (
            <li key={label} className="card p-6">
              <div className="flex items-center gap-3 mb-3">
                <span role="img" aria-label={label} className="text-2xl">
                  {emoji}
                </span>
                <h3 className="font-mono font-semibold text-white">{label}</h3>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
