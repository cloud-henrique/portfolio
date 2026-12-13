import type { Metadata } from 'next'
import { RootDocument } from '@/components/RootDocument'
import { buildMetadata } from '@/lib/site'
import '../globals.css'

export { viewport } from '@/lib/site'

export const metadata: Metadata = buildMetadata('pt')

export default function PortugueseLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale='pt'>{children}</RootDocument>
}
