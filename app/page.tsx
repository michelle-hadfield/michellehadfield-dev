import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import UpdateCard from '@/components/UpdateCard'
import ProjectCard from '@/components/ProjectCard'
import { getDictionary } from '@/lib/i18n'
import { projects } from '@/content/projects'
import { getPosts } from '@/lib/blog'
import { getLatestPosts } from '@/lib/posts'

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
      <Hero eyebrow={t.hero.eyebrow} subtitle={t.hero.subtitle} tagline={t.hero.tagline} />

      <section aria-labelledby="projects-heading" className="mb-8">
        <h2
            id="projects-heading"
            className="font-mono text-2xl font-semibold text-purple text-glow-purple mb-8 flex items-center gap-3"
        >
          <span aria-hidden="true">▶</span>
          {t.content.projects}
        </h2>

        <div className="flex flex-col gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.logoAlt} {...project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="updates-heading">
        <h2
          id="updates-heading"
          className="font-mono text-2xl font-semibold text-purple text-glow-purple mb-8 flex items-center gap-3"
        >
          <span aria-hidden="true">▶</span>
          {t.content.blog}
        </h2>

        {(() => {
          const latest = getLatestPosts(getPosts(), 6)
          const gridCols =
            latest.length <= 2
              ? ''
              : latest.length <= 4
                ? 'sm:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-3'
          return (
            <div className={`grid gap-6 ${gridCols}`}>
              {latest.map((post) => (
                <UpdateCard
                  key={post.slug}
                  date={post.date}
                  tags={post.tags ?? ['General']}
                  title={post.title}
                  excerpt={post.excerpt}
                  href={`/blog/${post.slug}`}
                />
              ))}
            </div>
          )
        })()}
      </section>

    </div>
  )
}
