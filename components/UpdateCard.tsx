import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface UpdateCardProps {
  date: string
  category: string
  title: string
  excerpt: string
  href: string
}

export default function UpdateCard({
  date,
  category,
  title,
  excerpt,
  href,
}: UpdateCardProps) {
  return (
    <article className="card p-6 flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <time
          dateTime={date}
          className="font-mono text-xs text-neon-green"
        >
          {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </time>
        <span className="text-text-secondary/50" aria-hidden="true">·</span>
        <span className="font-mono text-xs text-purple uppercase tracking-wider">
          {category}
        </span>
      </div>

      <h3 className="text-white font-semibold text-lg leading-snug">{title}</h3>

      <p className="text-text-secondary text-sm leading-relaxed">{excerpt}</p>

      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-neon-green text-sm font-mono mt-1 hover:gap-3 transition-all duration-200 w-fit"
        aria-label={`Read more about ${title}`}
      >
        Read more
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  )
}
