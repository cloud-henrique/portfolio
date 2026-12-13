import { Switch as SwitchComponent } from '@headlessui/react'

interface SwitchProps {
  checked: boolean
  onChange: () => void
  label: string
}

export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <SwitchComponent
      checked={checked}
      onChange={onChange}
      aria-label={label}
      className={`${
        checked ? 'bg-primary-700' : 'bg-neutral-400'
      } relative inline-flex h-6 w-11 items-center rounded-full`}
    >
      <span
        aria-hidden
        className={`${
          checked ? 'translate-x-6' : 'translate-x-1'
        } inline-block h-4 w-4 transform rounded-full bg-white transition`}
      />
    </SwitchComponent>
  )
}
