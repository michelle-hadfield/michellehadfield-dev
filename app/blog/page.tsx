import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import { getPosts } from '@/lib/blog'
import { getDictionary } from '@/lib/i18n'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary('blog')
  return {
    title: t.meta.title,
    description: t.meta.description,
  }
}

export default async function BlogPage() {
  const t = await getDictionary('blog')
  const sorted = [...getPosts()].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
          {t.eyebrow}
        </p>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight">
          {t.heading}
        </h1>
      </header>

      {sorted.length === 0 ? (
        <p className="text-text-secondary font-mono">{t.emptyState}</p>
      ) : (
        <ul className="space-y-6" aria-label="Blog posts">
          {sorted.map((post) => (
            <li key={post.slug}>
              <BlogCard {...post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
