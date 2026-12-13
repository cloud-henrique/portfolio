export function Footer({ text }: { text: string }) {
  return (
    <footer className='flex h-14 w-full items-center justify-center bg-graphite px-5 text-center'>
      <p className='text-xs text-gray-50 md:text-sm'>
        &copy; {new Date().getFullYear()} {text}
      </p>
    </footer>
  )
}
