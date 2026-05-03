import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface BlogCardProps {
  slug: string
  title: string
  date: string
  excerpt: string
  tags?: string[]
}

export default function BlogCard({ slug, title, date, excerpt, tags }: BlogCardProps) {
  return (
    <article className="card p-6 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <time
          dateTime={date}
          className="font-mono text-base font-bold text-neon-green"
        >
          {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </time>
        {tags?.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs text-purple bg-purple/10 border border-purple/25 px-2 py-0.5 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <h2 className="text-white font-semibold text-lg leading-snug">{title}</h2>

      <p className="text-text-secondary text-sm leading-relaxed">{excerpt}</p>

      <Link
        href={`/blog/${slug}`}
        className="inline-flex items-center gap-1.5 text-neon-green text-sm font-mono mt-1 hover:gap-3 transition-all duration-200 w-fit"
        aria-label={`Read ${title}`}
      >
        Read post
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  )
}
