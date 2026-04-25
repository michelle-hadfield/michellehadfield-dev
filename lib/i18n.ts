import 'server-only'

const dictionaries = {
  en: {
    about:      () => import('@/content/i18n/en/about.json').then((m) => m.default),
    home:       () => import('@/content/i18n/en/home.json').then((m) => m.default),
    values:     () => import('@/content/i18n/en/values.json').then((m) => m.default),
    blog:       () => import('@/content/i18n/en/blog.json').then((m) => m.default),
    personal:   () => import('@/content/i18n/en/personal.json').then((m) => m.default),
  },
} as const

export type Locale = keyof typeof dictionaries

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries

export const defaultLocale: Locale = 'en'

export const getDictionary = async <
  P extends keyof (typeof dictionaries)[Locale],
>(
  page: P,
  locale: Locale = defaultLocale,
) => dictionaries[locale][page]() as ReturnType<(typeof dictionaries)[Locale][P]>
