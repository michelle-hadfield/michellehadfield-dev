import type { Metadata } from 'next'
import UpdateCard from '@/components/UpdateCard'

export const metadata: Metadata = {
  title: 'Michelle Hadfield — Full Stack Engineer & AI Adoption Leader',
  description:
    'Portfolio and latest updates from Michelle Hadfield, Full Stack Software Engineer and AI Adoption Leader.',
}

const updates = [
  {
    date: '2026-04-23',
    category: 'Engineering',
    title: 'Lorem ipsum dolor sit amet',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
    href: '/blog/hello-world',
  },
  {
    date: '2026-04-10',
    category: 'AI Adoption',
    title: 'Consectetur adipiscing elit',
    excerpt:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    href: '/blog/hello-world',
  },
  {
    date: '2026-03-28',
    category: 'Personal',
    title: 'Sed do eiusmod tempor incididunt',
    excerpt:
      'Sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et tempus feugiat.',
    href: '/personal',
  },
]

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="mb-20">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-4 uppercase">
          Hello, World!
        </p>
        <h1
          id="hero-heading"
          className="font-mono text-5xl sm:text-6xl font-bold text-white text-glow-green leading-tight mb-6"
        >
          Michelle
          <br />
          Hadfield
        </h1>
        <p className="text-text-secondary text-xl leading-relaxed max-w-2xl">
          Full Stack Software Engineer and AI Adoption Leader. I build things
          that matter, write about what I learn, and share the adventure along
          the way.
        </p>
      </section>

      {/* Latest Updates */}
      <section aria-labelledby="updates-heading">
        <h2
          id="updates-heading"
          className="font-mono text-2xl font-semibold text-purple text-glow-purple mb-8 flex items-center gap-3"
        >
          <span aria-hidden="true">▶</span>
          Latest Updates
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((update) => (
            <UpdateCard key={update.title} {...update} />
          ))}
        </div>
      </section>
    </div>
  )
}
