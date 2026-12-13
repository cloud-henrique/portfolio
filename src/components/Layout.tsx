'use client'

import { ReactNode, useEffect, useState } from 'react'
import { Footer, HamburguerMenu, Header, MobileHeader } from '@/components'
import type { SiteContent } from '@/data/profile'

interface LayoutProps {
  nav: SiteContent['nav']
  footer: string
  children: ReactNode
}

export function Layout({ nav, footer, children }: LayoutProps) {
  const [openMobileMenu, setOpenMobileMenu] = useState(false)

  useEffect(() => {
    document.body.style.overflowY = openMobileMenu ? 'hidden' : ''

    return () => {
      document.body.style.overflowY = ''
    }
  }, [openMobileMenu])

  return (
    <>
      <a
        href='#main'
        className='sr-only z-[70] rounded-md bg-primary-700 px-4 py-2 text-gray-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4'
      >
        {nav.skipToContent}
      </a>

      <Header nav={nav} />

      <HamburguerMenu open={openMobileMenu} setOpen={setOpenMobileMenu} nav={nav} />

      <MobileHeader open={openMobileMenu} setOpen={setOpenMobileMenu} nav={nav} />

      {openMobileMenu && (
        <div className='fixed inset-0 z-40 bg-black/50 md:hidden' onClick={() => setOpenMobileMenu(false)} />
      )}

      <div className={openMobileMenu ? 'pointer-events-none' : 'flex-col'}>
        <main id='main' tabIndex={-1} className='focus:outline-none'>
          {children}
        </main>
        <Footer text={footer} />
      </div>
    </>
  )
}
