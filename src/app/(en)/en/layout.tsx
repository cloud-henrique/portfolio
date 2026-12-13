import type { Metadata } from 'next'
import { RootDocument } from '@/components/RootDocument'
import { buildMetadata } from '@/lib/site'
import '../../globals.css'

export { viewport } from '@/lib/site'

export const metadata: Metadata = buildMetadata('en')

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale='en'>{children}</RootDocument>
}
