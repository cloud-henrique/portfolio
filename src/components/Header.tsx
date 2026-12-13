import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { profile, type SiteContent } from '@/data/profile'

interface HeaderProps {
  nav: SiteContent['nav']
}

export function Header({ nav }: HeaderProps) {
  const { languageSwitch } = nav

  return (
    <header className='hidden h-20 w-full items-center border-b border-primary-700/10 bg-offwhite/95 px-6 backdrop-blur dark:border-white/10 dark:bg-graphite/95 sm:px-12 md:flex'>
      <nav className='mx-auto flex w-full max-w-7xl items-center gap-4 self-center lg:gap-8'>
        <Link
          href='#hero'
          aria-label={nav.home}
          className='group flex items-center gap-3 text-gray-950 transition-colors hover:text-primary-800 dark:text-gray-50 dark:hover:text-primary-200'
        >
          <span className='grid h-9 w-9 place-items-center rounded-md border border-primary-700/20 bg-primary-700/10 text-sm font-bold text-primary-800 dark:border-primary-300/25 dark:bg-primary-300/10 dark:text-primary-200'>
            CH
          </span>
          <span className='hidden text-sm font-semibold xl:inline'>{profile.displayName}</span>
        </Link>

        <ul className='flex w-full flex-1 items-center justify-center gap-4 lg:gap-7'>
          {nav.links.map(link => (
            <li
              key={link.href}
              className='text-sm font-medium text-gray-800 transition hover:text-primary-800 dark:text-gray-200 dark:hover:text-primary-200'
            >
              <Link href={link.href}>{link.title}</Link>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-5'>
          <Link
            href={languageSwitch.href}
            hrefLang={languageSwitch.hrefLang}
            aria-label={languageSwitch.ariaLabel}
            className='rounded-md border border-primary-700/30 px-2.5 py-1 text-xs font-semibold text-primary-800 transition-colors hover:bg-primary-700 hover:text-gray-50 dark:border-primary-300/40 dark:text-primary-200 dark:hover:bg-primary-300 dark:hover:text-gray-950'
          >
            {languageSwitch.label}
          </Link>
          <ThemeToggle label={nav.toggleTheme} />
        </div>
      </nav>
    </header>
  )
}
