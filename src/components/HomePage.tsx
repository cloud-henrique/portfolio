import { AboutSection } from '@/components/sections/AboutSection'
import { CasesSection } from '@/components/sections/CasesSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { StackSection } from '@/components/sections/StackSection'
import { WorkflowSection } from '@/components/sections/WorkflowSection'
import { content, type Locale } from '@/data/profile'

export function HomePage({ locale }: { locale: Locale }) {
  const c = content[locale]

  return (
    <div className='bg-offwhite text-gray-950 transition-colors duration-300 dark:bg-[#111318] dark:text-gray-50'>
      <HeroSection content={c.hero} />
      <AboutSection content={c.about} />
      <StackSection content={c.stack} />
      <CasesSection content={c.cases} />
      <ExperienceSection content={c.experience} />
      <WorkflowSection content={c.workflow} />
      <ContactSection content={c.contact} />
    </div>
  )
}
