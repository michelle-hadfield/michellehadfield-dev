import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPosts } from '@/lib/blog'
import GiscusComments from '@/components/GiscusComments'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPosts().find((p) => p.slug === slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPosts().find((p) => p.slug === slug)
  if (!post) notFound()

  let PostContent: React.ComponentType
  try {
    const mod = await import(`@/content/blog/${slug}.mdx`)
    PostContent = mod.default
  } catch {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <time dateTime={post.date} className="font-mono text-lg font-bold text-neon-green">
            {new Date(post.date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
          {post.tags?.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-purple bg-purple/10 border border-purple/25 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-mono text-4xl sm:text-5xl font-bold text-white text-glow-green leading-tight">
          {post.title}
        </h1>
      </header>

      <article aria-label={`Blog post: ${post.title}`}>
        <PostContent />
      </article>

      <GiscusComments />
    </div>
  )
}
