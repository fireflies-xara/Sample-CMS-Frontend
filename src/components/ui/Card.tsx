import React from 'react'
import { clsx } from 'clsx'

interface CardProps {
  title?: string
  subtitle?: string
  action?: React.ReactNode
  children?: React.ReactNode
  className?: string
  padding?: boolean
  noBorder?: boolean
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  action,
  children,
  className,
  padding = true,
  noBorder = false,
}) => {
  return (
    <div
      className={clsx(
        'bg-dark-700 rounded-xl',
        !noBorder && 'border border-dark-500/60',
        className
      )}
    >
      {(title || action) && (
        <div className={clsx('flex items-center justify-between', padding ? 'px-6 pt-5 pb-4' : 'px-6 py-4', 'border-b border-dark-500/50')}>
          <div>
            {title && <h3 className="text-base font-semibold text-white">{title}</h3>}
            {subtitle && <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={clsx(padding && 'p-6')}>{children}</div>
    </div>
  )
}
