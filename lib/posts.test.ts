import { describe, it, expect } from 'vitest'
import { getLatestPosts } from './posts'
import type { PostMeta } from '@/content/blog/posts'

const makePosts = (...dates: string[]): PostMeta[] =>
  dates.map((date, i) => ({
    slug: `post-${i}`,
    title: `Post ${i}`,
    date,
    excerpt: '',
  }))

describe('getLatestPosts', () => {
  it('returns posts sorted newest-first', () => {
    const posts = makePosts('2025-01-01', '2026-03-15', '2024-06-10')
    const result = getLatestPosts(posts, 3)
    expect(result.map((p) => p.date)).toEqual(['2026-03-15', '2025-01-01', '2024-06-10'])
  })

  it('respects the count limit', () => {
    const posts = makePosts('2026-01-01', '2025-06-01', '2025-01-01', '2024-01-01')
    const result = getLatestPosts(posts, 2)
    expect(result).toHaveLength(2)
    expect(result[0].date).toBe('2026-01-01')
    expect(result[1].date).toBe('2025-06-01')
  })

  it('returns all posts when count exceeds available posts', () => {
    const posts = makePosts('2026-01-01', '2025-01-01')
    const result = getLatestPosts(posts, 6)
    expect(result).toHaveLength(2)
  })

  it('returns an empty array when given no posts', () => {
    expect(getLatestPosts([], 6)).toEqual([])
  })

  it('handles posts with the same date stably', () => {
    const posts = makePosts('2026-01-01', '2026-01-01', '2025-01-01')
    const result = getLatestPosts(posts, 3)
    expect(result).toHaveLength(3)
    expect(result[2].date).toBe('2025-01-01')
  })

  it('does not mutate the original array', () => {
    const posts = makePosts('2024-01-01', '2026-01-01')
    const original = [...posts]
    getLatestPosts(posts, 2)
    expect(posts.map((p) => p.date)).toEqual(original.map((p) => p.date))
  })
})
