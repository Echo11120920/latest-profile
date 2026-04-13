import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
}

export function PhoneShell({ children, className = '' }: Props) {
  return (
    <div
      className={`relative h-[844px] w-[390px] max-w-full overflow-hidden rounded-[40px] shadow-[0_25px_80px_rgba(0,0,0,0.45)] ${className}`}
    >
      {children}
    </div>
  )
}
