import React from 'react'
import { clsx } from 'clsx'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-2',
  lg: 'w-12 h-12 border-[3px]',
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className }) => (
  <div
    className={clsx(
      'rounded-full border-dark-400 border-t-brand-500 animate-spin',
      sizeClasses[size],
      className
    )}
  />
)
