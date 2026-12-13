'use client'

import { X, Menu } from 'react-feather'
import type { SiteContent } from '@/data/profile'

export interface HamburguerMenuProps {
  open: boolean
  setOpen: (open: boolean) => void
  nav: SiteContent['nav']
}

export function HamburguerMenu({ open, setOpen, nav }: HamburguerMenuProps) {
  return (
    <button
      type='button'
      onClick={() => setOpen(!open)}
      aria-label={open ? nav.closeMenu : nav.openMenu}
      aria-expanded={open}
      className='fixed right-5 top-3 z-[60] flex h-11 w-11 cursor-pointer flex-col items-center justify-center bg-transparent p-0 md:hidden'
    >
      {open ? <X className='h-8 w-8 text-gray-50' /> : <Menu className='h-8 w-8 text-primary-800 dark:text-gray-50' />}
    </button>
  )
}
