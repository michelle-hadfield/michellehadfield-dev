'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, User, Lightbulb, PenLine, Heart } from 'lucide-react'

const navLinks = [
  { href: '/',                label: 'Home',       Icon: Home      },
  { href: '/about',           label: 'About',      Icon: User      },
  { href: '/work-philosophy', label: 'Philosophy', Icon: Lightbulb },
  { href: '/blog',            label: 'Blog',       Icon: PenLine   },
  { href: '/personal',        label: 'Personal',   Icon: Heart     },
]

export default function TopNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Main navigation"
      className="md:hidden sticky top-0 z-40 flex items-stretch"
      style={{
        height: 60,
        backgroundColor: 'rgba(10, 6, 18, 0.96)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(168, 85, 247, 0.3)',
      }}
    >
      <ul className="flex flex-1" role="list">
        {navLinks.map(({ href, label, Icon }) => {
          const active = pathname === href
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className="flex flex-col items-center justify-center gap-1 h-full transition-colors"
                style={{ color: active ? '#39ff14' : '#a0a0b8' }}
              >
                <Icon
                  size={20}
                  aria-hidden="true"
                  style={{ filter: active ? 'drop-shadow(0 0 6px rgba(57,255,20,0.6))' : 'none' }}
                />
                <span className="font-mono text-[10px] leading-none">{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
