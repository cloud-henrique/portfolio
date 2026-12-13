import { SectionHeading } from '@/components/ui/SectionHeading'
import type { SiteContent } from '@/data/profile'

export function ExperienceSection({ content }: { content: SiteContent['experience'] }) {
  return (
    <section
      id='experience'
      className='border-y border-primary-700/10 bg-white/55 py-24 dark:border-primary-300/10 dark:bg-white/[0.03]'
    >
      <div className='container mx-auto'>
        <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />

        <ol className='mt-12 grid gap-8'>
          {content.items.map(experience => (
            <li
              key={`${experience.company}-${experience.period}`}
              className='border-t border-gray-200 pt-8 first:border-t-0 first:pt-0 dark:border-white/10'
            >
              <article>
                <h3 className='text-xl font-bold text-gray-950 dark:text-gray-50'>
                  {experience.title} — {experience.company}
                </h3>
                <p className='mt-1 text-sm font-medium text-primary-800 dark:text-primary-200'>
                  {experience.period}
                  {experience.mode && <span className='text-gray-500 dark:text-gray-400'> · {experience.mode}</span>}
                </p>

                <p className='mt-4 leading-7 text-gray-700 dark:text-gray-300'>{experience.description}</p>

                <ul className='mt-4 grid gap-2 text-gray-700 dark:text-gray-300 md:grid-cols-2 md:gap-x-8'>
                  {experience.highlights.map(highlight => (
                    <li key={highlight} className='flex gap-3'>
                      <span
                        aria-hidden
                        className='mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-700 dark:bg-primary-300'
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {experience.stack && (
                  <p className='mt-4 text-sm font-medium text-gray-800 dark:text-gray-200'>
                    <span className='text-gray-500 dark:text-gray-400'>{content.stackLabel}: </span>
                    {experience.stack.join(' / ')}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
