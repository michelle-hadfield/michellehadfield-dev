import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="font-mono text-4xl font-bold text-white text-glow-green mb-6 mt-8">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-mono text-2xl font-semibold text-neon-green mb-4 mt-8">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-mono text-xl font-semibold text-purple mb-3 mt-6">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-text-secondary leading-relaxed mb-4">{children}</p>
    ),
    a: ({ children, href }) => (
      <a
        href={href}
        className="text-neon-green underline underline-offset-2 hover:text-glow-green transition-colors"
      >
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="font-mono text-sm bg-purple-dark/30 text-purple px-1.5 py-0.5 rounded">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="font-mono text-sm bg-[rgba(15,8,32,0.9)] border border-purple/30 rounded-lg p-4 overflow-x-auto mb-6">
        {children}
      </pre>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-neon-green pl-4 italic text-text-secondary my-6">
        {children}
      </blockquote>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside text-text-secondary space-y-2 mb-4 ml-4">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside text-text-secondary space-y-2 mb-4 ml-4">
        {children}
      </ol>
    ),
    hr: () => (
      <hr className="border-purple/30 my-8" />
    ),
    ...components,
  }
}
