import type { Metadata } from 'next'
import BlogCard from '@/components/BlogCard'
import { posts } from '@/content/blog/posts'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Writing from Michelle Hadfield on engineering, AI, leadership, and more.',
}

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-12">
        <p className="font-mono text-neon-green text-sm tracking-widest mb-3 uppercase">
          Writing
        </p>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight">
          Blog
        </h1>
      </header>

      {sorted.length === 0 ? (
        <p className="text-text-secondary font-mono">No posts yet — check back soon.</p>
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
