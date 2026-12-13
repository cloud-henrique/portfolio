import { Download, GitHub, Linkedin, Mail } from 'react-feather'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { profile, type SiteContent } from '@/data/profile'

export function ContactSection({ content }: { content: SiteContent['contact'] }) {
  const contacts = [
    { icon: Mail, title: 'Email', href: `mailto:${profile.email}`, label: profile.email },
    { icon: Linkedin, title: 'LinkedIn', href: profile.linkedin, label: 'linkedin.com/in/cloud-henrique' },
    { icon: GitHub, title: 'GitHub', href: profile.github, label: 'github.com/cloud-henrique' },
  ]

  return (
    <section id='contact' className='container mx-auto py-24'>
      <SectionHeading eyebrow={content.eyebrow} title={content.title} description={content.description} />

      <div className='mt-8 flex flex-wrap gap-3 sm:gap-4'>
        <a href={`mailto:${profile.email}`} className='btn-primary'>
          <Mail aria-hidden className='mr-2 h-5 w-5' />
          {content.emailCta}
        </a>
        {content.cvUrl && (
          <a href={content.cvUrl} download className='btn-secondary'>
            <Download aria-hidden className='mr-2 h-5 w-5' />
            {content.cvCta}
          </a>
        )}
      </div>

      <div className='mt-10 grid gap-4 md:grid-cols-3'>
        {contacts.map(contact => {
          const isExternal = !contact.href.startsWith('mailto:')

          return (
            <a
              key={contact.href}
              href={contact.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer' : undefined}
              className='border border-gray-200 bg-white p-5 transition-colors hover:border-primary-700 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-primary-300'
            >
              <contact.icon aria-hidden className='h-6 w-6 text-primary-700 dark:text-primary-300' />
              <h3 className='mt-4 font-bold text-gray-950 dark:text-gray-50'>{contact.title}</h3>
              <p className='mt-2 break-words text-sm text-gray-700 dark:text-gray-300'>{contact.label}</p>
            </a>
          )
        })}
      </div>
    </section>
  )
}
