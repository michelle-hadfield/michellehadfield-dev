export interface Project {
  logoSrc: string
  logoAlt: string
  href: string
  description: string
  logoWhiteBg?: boolean
  secondLogoSrc?: string
  secondLogoAlt?: string
}

export const projects: Project[] = [
  {
    logoSrc: '/images/nava-labs-logomark.svg',
    logoAlt: 'Nava Caseworker Toolkit',
    href: 'https://caseworker.navapbc.com/',
    description: 'The latest project I just wrapped is the [referral generator](https://www.navapbc.com/insights/ai-referral-generator-goodwill). My Nava Labs team partnered with Goodwill offices in Central Texas and Pennsylvania to prototype and evaluate a novel application of LLMs and RAG to assist case workers in directing clients to local support programs.',
    logoWhiteBg: true,
  },
  {
    logoSrc: '/images/nava_pbc_logo.jpeg',
    logoAlt: 'Nava PBC Logo',
    secondLogoSrc: '/images/njdol.png',
    secondLogoAlt: 'NJDOL Logo',
    href: 'https://www.navapbc.com/case-studies/claimant-portal-new-jersey-unemployment',
    description: 'The New Jersey Department of Labor is the the process of an end-to-end modernization overhaul. I implemented a new payment calculating system that automates tracking remaining balances and allows for calculating benefits based on a beneficiaries specific conditions. I also worked on a team that launched the [remarkably successful](https://innovation.nj.gov/projects/ui-application-redesign/) revamp of the Intake Application that allows New Jersey Residents to apply for their unemployment benefits.',
    logoWhiteBg: true,
  },
  {
    logoSrc: '/images/github-mark.svg',
    logoAlt: 'Project Three',
    secondLogoSrc: '/images/claudecode.png',
    secondLogoAlt: 'Claude Code Logo',
    href: 'https://github.com/michelle-hadfield',
    description: 'Previously I was one to keep work and pleasure separate but given the exciting new opportunities unleashed with tools like Claude Code and local LLMs, I\'ve started developing fun little side projects in my spare time. Developing new tech isn\'t just work, it has become a hobby!',
    logoWhiteBg: true,
  },
]
