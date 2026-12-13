'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'react-feather'
import { Switch } from '@/components/Switch'

interface ThemeToggleProps {
  label: string
  variant?: 'header' | 'drawer'
}

export function ThemeToggle({ label, variant = 'header' }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  // O tema só é conhecido no cliente. Só este controle espera a montagem, para
  // não divergir do HTML do servidor; o resto da página é renderizado no servidor.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  const iconClass = variant === 'drawer' ? 'h-6 w-6 text-gray-50' : 'h-5 w-5 text-primary-800 dark:text-primary-200'
  const isDark = resolvedTheme === 'dark'

  return (
    <span className='flex items-center gap-2'>
      <Sun aria-hidden className={iconClass} />
      {mounted ? (
        <Switch checked={isDark} onChange={() => setTheme(isDark ? 'light' : 'dark')} label={label} />
      ) : (
        <span className='inline-block h-6 w-11 rounded-full bg-neutral-400/40' aria-hidden />
      )}
      <Moon aria-hidden className={iconClass} />
    </span>
  )
}
