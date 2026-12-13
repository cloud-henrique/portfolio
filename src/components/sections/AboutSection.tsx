import Image from 'next/image'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { SiteContent } from '@/data/profile'

export function AboutSection({ content }: { content: SiteContent['about'] }) {
  return (
    <section id='about' className='container mx-auto grid gap-12 py-24 md:grid-cols-[0.8fr_1.2fr] md:items-center'>
      <div className='flex justify-center md:justify-start'>
        <Image
          alt={content.portraitAlt}
          src='/static/img/claudio-henrique.png'
          width={320}
          height={320}
          className='h-48 w-48 rounded-lg object-cover md:h-72 md:w-72'
        />
      </div>

      <div>
        <SectionHeading eyebrow={content.eyebrow} title={content.title} />
        <div className='mt-8 space-y-5 text-base leading-8 text-gray-700 dark:text-gray-300 md:text-lg'>
          {content.paragraphs.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
