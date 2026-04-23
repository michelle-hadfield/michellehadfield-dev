import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Learn more about Michelle Hadfield — engineer, leader, and perpetual learner.',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
          About
        </p>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight">
          Hi, I&apos;m Michelle
        </h1>
      </header>

      <div className="space-y-8">
        <section aria-labelledby="intro-heading">
          <h2
            id="intro-heading"
            className="font-mono text-xl font-semibold text-purple mb-4"
          >
            Who I Am
          </h2>
          <div className="space-y-4 text-text-secondary leading-relaxed">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum.
            </p>
          </div>
        </section>

        <section aria-labelledby="background-heading">
          <h2
            id="background-heading"
            className="font-mono text-xl font-semibold text-purple mb-4"
          >
            Background
          </h2>
          <div className="space-y-4 text-text-secondary leading-relaxed">
            <p>
              Curabitur pretium tincidunt lacus. Nulla gravida orci a odio, et
              tempus feugiat. Nullam varius ante non sem ullamcorper interdum.
              Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing
              diam, a cursus ipsum ante quis turpis.
            </p>
            <p>
              Nulla facilisi. Ut fringilla. Suspendisse potenti. Nunc feugiat mi
              a tellus consequat imperdiet. Vestibulum sapien. Proin quam.
              Etiam ultrices. Suspendisse in justo eu magna luctus suscipit.
            </p>
          </div>
        </section>

        <section aria-labelledby="skills-heading">
          <h2
            id="skills-heading"
            className="font-mono text-xl font-semibold text-purple mb-4"
          >
            Skills &amp; Tools
          </h2>
          <ul
            className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            aria-label="Technical skills"
          >
            {[
              'TypeScript',
              'React / Next.js',
              'Node.js',
              'Python',
              'AI / LLMs',
              'PostgreSQL',
              'AWS',
              'Docker',
              'System Design',
            ].map((skill) => (
              <li
                key={skill}
                className="font-mono text-sm text-neon-green bg-neon-green/5 border border-neon-green/20 rounded-lg px-3 py-2 text-center"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
