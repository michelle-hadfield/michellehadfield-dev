interface ProjectCardProps {
  logoSrc: string
  logoAlt: string
  href: string
  description: string
  logoWhiteBg?: boolean
  secondLogoSrc?: string
  secondLogoAlt?: string
}

export default function ProjectCard({
  logoSrc,
  logoAlt,
  href,
  description,
  logoWhiteBg = false,
  secondLogoSrc,
  secondLogoAlt = '',
}: ProjectCardProps) {
  const colWidth = 'w-[30%]'

  return (
    <article className="card overflow-hidden flex flex-row items-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${logoAlt}`}
        className={`shrink-0 flex items-center justify-center ${colWidth} py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-neon-green${logoWhiteBg ? ' bg-white/90 self-stretch' : ''}`}
      >
        {secondLogoSrc ? (
          <div className="flex w-4/5 mx-auto">
            <div
              className="w-1/2"
              style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 100%, 0 100%)' }}
            >
              <img src={logoSrc} alt={logoAlt} className="w-full h-auto object-contain" />
            </div>
            <div
              className="w-1/2 -ml-2.5"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 10px 100%)' }}
            >
              <img src={secondLogoSrc} alt={secondLogoAlt} className="w-full h-auto object-contain" />
            </div>
          </div>
        ) : (
          <img src={logoSrc} alt={logoAlt} className="w-full h-auto object-contain p-2" />
        )}
      </a>

      <p className="text-text-secondary text-sm leading-relaxed px-6 py-8">
        {description.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
          const match = part.match(/\[(.*?)\]\((.*?)\)/)
          return match ? (
            <a
              key={i}
              href={match[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-green underline underline-offset-2 hover:text-white transition-colors"
            >
              {match[1]}
            </a>
          ) : part
        })}
      </p>
    </article>
  )
}
