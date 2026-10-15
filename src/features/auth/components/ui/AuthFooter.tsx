import Link from 'next/link'

interface AuthFooterProps {
  text: string
  href: string
  linkText: string
}

export function AuthFooter({ text, href, linkText }: AuthFooterProps) {
  return (
    <p className="mt-5 text-center text-xs text-[#9e8f7a]">
      {text}{' '}
      <Link
        href={href}
        className="font-cinzel font-bold text-[#d8a856] transition-colors hover:text-[#ffd282]"
      >
        {linkText}
      </Link>
    </p>
  )
}
