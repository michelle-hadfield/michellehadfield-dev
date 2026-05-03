'use client'

import Giscus from '@giscus/react'

/**
 * To activate Giscus:
 * 1. Enable Discussions on your GitHub repo
 * 2. Install the Giscus app: https://github.com/apps/giscus
 * 3. Get your config at https://giscus.app
 * 4. Set these env vars in .env.local and Vercel:
 *    NEXT_PUBLIC_GISCUS_REPO
 *    NEXT_PUBLIC_GISCUS_REPO_ID
 *    NEXT_PUBLIC_GISCUS_CATEGORY
 *    NEXT_PUBLIC_GISCUS_CATEGORY_ID
 */
export default function GiscusComments() {
  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID
  const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY
  const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID

  if (!repo || !repoId || !category || !categoryId) {
    return (
      <div
        className="mt-12 p-6 rounded-lg border border-purple/20 text-center"
        role="note"
        aria-label="Comments not yet configured"
      >
        <p className="font-mono text-sm text-text-secondary">
          Comments coming soon — powered by Giscus.
        </p>
      </div>
    )
  }

  return (
    <section aria-label="Post comments" className="mt-12">
      <Giscus
        repo={repo as `${string}/${string}`}
        repoId={repoId}
        category={category}
        categoryId={categoryId}
        mapping="pathname"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme="purple_dark"
        lang="en"
        loading="lazy"
      />
    </section>
  )
}
