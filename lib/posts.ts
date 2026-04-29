import type { PostMeta } from '@/content/blog/posts'

export function getLatestPosts(posts: PostMeta[], count: number): PostMeta[] {
  return [...posts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count)
}
