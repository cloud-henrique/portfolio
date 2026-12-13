import type { Metadata, Viewport } from 'next'
import { content, profile, SITE_URL, type Locale } from '@/data/profile'

const ICONS: Metadata['icons'] = {
  icon: [
    { url: '/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    { url: '/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    { url: '/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    { url: '/favicons/android-icon-192x192.png', sizes: '192x192', type: 'image/png' },
  ],
  apple: [{ url: '/favicons/apple-icon-180x180.png', sizes: '180x180' }],
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4E8DE' },
    { media: '(prefers-color-scheme: dark)', color: '#111318' },
  ],
}

export function buildMetadata(locale: Locale): Metadata {
  const { meta, path } = content[locale]
  const url = `${SITE_URL}${path === '/' ? '' : path}`

  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: profile.displayName }],
    creator: profile.displayName,
    icons: ICONS,
    manifest: '/favicons/manifest.json',
    alternates: {
      canonical: url,
      languages: {
        'pt-BR': SITE_URL,
        en: `${SITE_URL}/en`,
        'x-default': SITE_URL,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: profile.displayName,
      images: [{ url: '/preview.png', width: 1200, height: 630, alt: meta.title }],
      locale: meta.ogLocale,
      alternateLocale: locale === 'pt' ? ['en_US'] : ['pt_BR'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/preview.png'],
    },
  }
}

export function personJsonLd(locale: Locale) {
  const { meta, path } = content[locale]

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.displayName,
    jobTitle: profile.role,
    description: meta.description,
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    image: `${SITE_URL}/static/img/claudio-henrique.png`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Juiz de Fora',
      addressRegion: 'MG',
      addressCountry: 'BR',
    },
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: ['Angular', 'Laravel', 'PHP', 'TypeScript', 'Next.js', 'PostgreSQL', 'MySQL', 'Docker'],
  }
}
