import { SectionHeading } from '@/components/ui/SectionHeading'
import type { SiteContent } from '@/data/profile'

export function WorkflowSection({ content }: { content: SiteContent['workflow'] }) {
  return (
    <section id='workflow' className='container mx-auto py-24'>
      <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />

      <ol className='mt-12 grid gap-5 md:grid-cols-3'>
        {content.steps.map((step, index) => (
          <li key={step.title} className='border-t border-primary-700/60 pt-6 dark:border-primary-300/70'>
            <span className='text-sm font-semibold text-primary-800 dark:text-primary-200'>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className='mt-4 text-xl font-bold text-gray-950 dark:text-gray-50'>{step.title}</h3>
            <p className='mt-4 leading-7 text-gray-700 dark:text-gray-300'>{step.description}</p>
          </li>
        ))}
      </ol>

      <p className='mt-12 max-w-3xl border-l-2 border-primary-700/40 pl-5 leading-7 text-gray-700 dark:border-primary-300/40 dark:text-gray-300'>
        {content.aiNote}
      </p>
    </section>
  )
}
