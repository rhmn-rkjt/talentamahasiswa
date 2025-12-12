'use client'

import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export const Card = ({ children, className = '', hover = true }: CardProps) => (
  <div className={clsx(
    'bg-white rounded-xl shadow-md p-6 transition-all duration-300',
    hover && 'hover:shadow-xl hover:-translate-y-1',
    className
  )}>
    {children}
  </div>
)