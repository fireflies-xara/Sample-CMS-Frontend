import React from 'react'
import { clsx } from 'clsx'

interface ProgressBarProps {
  value: number
  max?: number
  color?: 'purple' | 'emerald' | 'blue' | 'orange'
  size?: 'sm' | 'md'
  label?: string
  showValue?: boolean
}

const colorMap = {
  purple: 'bg-brand-500',
  emerald: 'bg-emerald-500',
  blue: 'bg-blue-500',
  orange: 'bg-orange-500',
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  color = 'purple',
  size = 'md',
  label,
  showValue = false,
}) => {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between mb-1">
          {label && <span className="text-xs text-gray-400">{label}</span>}
          {showValue && <span className="text-xs text-gray-400">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={clsx('w-full bg-dark-500 rounded-full', size === 'sm' ? 'h-1.5' : 'h-2.5')}>
        <div
          className={clsx('h-full rounded-full transition-all duration-500', colorMap[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
