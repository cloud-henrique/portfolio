import { ThemeProvider } from 'next-themes'
import { Inter } from 'next/font/google'
import { Layout } from '@/components/Layout'
import { content, type Locale } from '@/data/profile'
import { personJsonLd } from '@/lib/site'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})

interface RootDocumentProps {
  locale: Locale
  children: React.ReactNode
}

export function RootDocument({ locale, children }: RootDocumentProps) {
  const siteContent = content[locale]

  return (
    <html lang={siteContent.htmlLang} suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)).replace(/</g, '\\u003c') }}
        />
        <ThemeProvider enableSystem attribute='class'>
          <Layout nav={siteContent.nav} footer={siteContent.footer}>
            {children}
          </Layout>
        </ThemeProvider>
      </body>
    </html>
  )
}
