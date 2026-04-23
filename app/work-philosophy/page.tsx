import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Work Philosophy',
  description:
    'How Michelle Hadfield approaches engineering, leadership, and AI adoption.',
}

const principles = [
  {
    number: '01',
    title: 'Lorem ipsum dolor sit amet',
    body: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    number: '02',
    title: 'Duis aute irure dolor',
    body: 'In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  {
    number: '03',
    title: 'Sed ut perspiciatis unde',
    body: 'Omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  {
    number: '04',
    title: 'Nemo enim ipsam voluptatem',
    body: 'Quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
  },
]

export default function WorkPhilosophyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-14">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
          Principles
        </p>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight mb-6">
          Work Philosophy
        </h1>
        <p className="text-text-secondary text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. The beliefs
          and approaches that guide how I build, lead, and collaborate.
        </p>
      </header>

      <ol className="space-y-10" aria-label="Work principles">
        {principles.map(({ number, title, body }) => (
          <li
            key={number}
            className="card p-8 flex flex-col sm:flex-row gap-6"
          >
            <span
              className="font-mono text-4xl font-bold text-neon-green/30 shrink-0 leading-none"
              aria-hidden="true"
            >
              {number}
            </span>
            <div>
              <h2 className="font-mono text-lg font-semibold text-white mb-3">
                {title}
              </h2>
              <p className="text-text-secondary leading-relaxed">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
