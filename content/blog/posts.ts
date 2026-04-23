export interface PostMeta {
  slug: string
  title: string
  date: string
  excerpt: string
  tags?: string[]
}

export const posts: PostMeta[] = [
  {
    slug: 'hello-world',
    title: 'Hello, World — Starting This Blog',
    date: '2026-04-23',
    excerpt:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. An introduction to this space, what I plan to write about, and why now.',
    tags: ['Meta', 'Intro'],
  },
]
