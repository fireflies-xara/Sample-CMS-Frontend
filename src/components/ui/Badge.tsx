import React from 'react'
import { clsx } from 'clsx'

type BadgeColor = 'green' | 'red' | 'yellow' | 'blue' | 'purple' | 'gray' | 'orange' | 'teal'
type BadgeSize = 'sm' | 'md'

interface BadgeProps {
  color?: BadgeColor
  size?: BadgeSize
  children: React.ReactNode
  className?: string
  dot?: boolean
}

const colorClasses: Record<BadgeColor, string> = {
  green: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  red: 'bg-red-500/15 text-red-400 border border-red-500/30',
  yellow: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
  blue: 'bg-blue-500/15 text-blue-400 border border-blue-500/30',
  purple: 'bg-brand-500/15 text-brand-400 border border-brand-500/30',
  gray: 'bg-gray-500/15 text-gray-400 border border-gray-500/30',
  orange: 'bg-orange-500/15 text-orange-400 border border-orange-500/30',
  teal: 'bg-teal-500/15 text-teal-400 border border-teal-500/30',
}

const dotColorClasses: Record<BadgeColor, string> = {
  green: 'bg-emerald-400',
  red: 'bg-red-400',
  yellow: 'bg-yellow-400',
  blue: 'bg-blue-400',
  purple: 'bg-brand-400',
  gray: 'bg-gray-400',
  orange: 'bg-orange-400',
  teal: 'bg-teal-400',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
}

export const Badge: React.FC<BadgeProps> = ({
  color = 'gray',
  size = 'md',
  children,
  className,
  dot = false,
}) => {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        colorClasses[color],
        sizeClasses[size],
        className
      )}
    >
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full', dotColorClasses[color])} />}
      {children}
    </span>
  )
}
