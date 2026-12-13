'use client'

import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { profile, type SiteContent } from '@/data/profile'

interface MobileHeaderProps {
  open: boolean
  setOpen: (open: boolean) => void
  nav: SiteContent['nav']
}

export function MobileHeader({ open, setOpen, nav }: MobileHeaderProps) {
  const { languageSwitch } = nav

  return (
    <header
      inert={!open}
      className={`fixed right-0 top-0 z-50 flex h-dvh w-[min(82vw,22rem)] flex-col bg-primary-800 px-6 py-14 duration-300 ease-in-out dark:bg-graphite md:hidden ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <Link href='#hero' onClick={() => setOpen(false)} className='mb-10 flex items-center gap-3 text-gray-50'>
        <span className='grid h-9 w-9 place-items-center rounded-md border border-white/20 bg-white/10 text-sm font-bold'>
          CH
        </span>
        <span className='text-sm font-semibold'>{profile.displayName}</span>
      </Link>

      <nav className='flex w-full flex-col gap-1'>
        {nav.links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className='rounded-md py-3 text-xl font-medium text-gray-50'
          >
            {link.title}
          </Link>
        ))}
      </nav>

      <div className='mt-auto flex items-center justify-between border-t border-white/15 pt-6'>
        <ThemeToggle label={nav.toggleTheme} variant='drawer' />
        <Link
          href={languageSwitch.href}
          hrefLang={languageSwitch.hrefLang}
          aria-label={languageSwitch.ariaLabel}
          className='rounded-md border border-white/30 px-3 py-1.5 text-sm font-semibold text-gray-50'
        >
          {languageSwitch.label}
        </Link>
      </div>
    </header>
  )
}
