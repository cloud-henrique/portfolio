import Image from 'next/image'
import { ArrowUpRight } from 'react-feather'
import { Badge } from '@/components/ui/Badge'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { CaseStudy, SiteContent } from '@/data/profile'

type CasesContent = SiteContent['cases']

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className='text-sm font-semibold uppercase tracking-[0.16em] text-gray-500 dark:text-gray-400'>{children}</p>
  )
}

function CaseArticle({ item, labels }: { item: CaseStudy; labels: CasesContent }) {
  return (
    <article className='bg-white p-6 ring-1 ring-gray-200 dark:bg-graphite dark:ring-white/10 sm:p-8 lg:p-10'>
      <div className={item.image ? 'grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-12' : ''}>
        <div>
          <Badge>{item.status}</Badge>
          <h3 className='mt-6 text-3xl font-bold text-gray-950 dark:text-gray-50 md:text-4xl'>{item.title}</h3>
          <p className='mt-2 text-lg font-medium text-primary-800 dark:text-primary-200'>{item.subtitle}</p>
          <p className='mt-6 max-w-3xl leading-8 text-gray-700 dark:text-gray-300'>{item.description}</p>

          {item.metrics && (
            <div className='mt-8'>
              <dl className='grid max-w-xl grid-cols-3 gap-4'>
                {item.metrics.map(metric => (
                  <div
                    key={metric.label}
                    className='border-l-2 border-primary-700/60 pl-3 dark:border-primary-300/70 sm:pl-4'
                  >
                    <dt className='sr-only'>{metric.label}</dt>
                    <dd>
                      <span className='block text-2xl font-bold text-gray-950 sm:text-3xl dark:text-gray-50'>
                        {metric.value}
                      </span>
                      <span className='mt-1 block text-sm leading-5 text-gray-600 dark:text-gray-400'>
                        {metric.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              {item.metricsNote && <p className='mt-3 text-xs text-gray-500 dark:text-gray-400'>{item.metricsNote}</p>}
            </div>
          )}

          {item.outcome && (
            <div className='mt-8 max-w-3xl'>
              <Label>{labels.outcomeLabel}</Label>
              <p className='mt-3 leading-7 text-gray-700 dark:text-gray-300'>{item.outcome}</p>
            </div>
          )}

          <div className='mt-8 max-w-3xl'>
            <Label>{labels.roleLabel}</Label>
            <p className='mt-3 leading-7 text-gray-700 dark:text-gray-300'>{item.role}</p>
          </div>

          <div className='mt-8'>
            <Label>{labels.highlightsLabel}</Label>
            <ul className='mt-4 grid gap-3 text-gray-700 dark:text-gray-300 md:grid-cols-2 md:gap-x-8'>
              {item.highlights.map(highlight => (
                <li key={highlight} className='flex gap-3 leading-7'>
                  <span
                    aria-hidden
                    className='mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-700 dark:bg-primary-300'
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className='mt-8 flex flex-wrap items-end justify-between gap-6'>
            <div>
              <Label>{labels.stackLabel}</Label>
              <p className='mt-3 font-medium leading-7 text-gray-800 dark:text-gray-200'>{item.stack.join(' / ')}</p>
            </div>
            {item.href && item.linkLabel && (
              <a href={item.href} target='_blank' rel='noreferrer' className='btn-secondary'>
                {item.linkLabel}
                <ArrowUpRight aria-hidden className='ml-2 h-5 w-5' />
              </a>
            )}
          </div>
        </div>

        {item.image && (
          <div className='mx-auto w-full max-w-[17rem] self-start lg:sticky lg:top-8'>
            <div className='overflow-hidden rounded-[2rem] border-8 border-gray-900 bg-gray-900 shadow-xl dark:border-gray-700'>
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes='272px'
                className='h-auto w-full'
              />
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export function CasesSection({ content }: { content: CasesContent }) {
  return (
    <section id='cases' className='container mx-auto py-24'>
      <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />

      <div className='mt-12 grid gap-8'>
        {content.items.map(item => (
          <CaseArticle key={item.title} item={item} labels={content} />
        ))}
      </div>
    </section>
  )
}
