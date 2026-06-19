import React from 'react'
import { clsx } from 'clsx'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

type Trend = 'positive' | 'negative' | 'neutral'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ReactNode
  trend?: Trend
  trendValue?: string
  color?: 'purple' | 'emerald' | 'blue' | 'orange' | 'rose' | 'teal'
  className?: string
}

const colorMap = {
  purple: 'bg-brand-500/20 text-brand-400',
  emerald: 'bg-emerald-500/20 text-emerald-400',
  blue: 'bg-blue-500/20 text-blue-400',
  orange: 'bg-orange-500/20 text-orange-400',
  rose: 'bg-rose-500/20 text-rose-400',
  teal: 'bg-teal-500/20 text-teal-400',
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  color = 'purple',
  className,
}) => {
  const TrendIcon = trend === 'positive' ? TrendingUp : trend === 'negative' ? TrendingDown : Minus
  const trendColor =
    trend === 'positive' ? 'text-emerald-400' : trend === 'negative' ? 'text-red-400' : 'text-gray-400'

  return (
    <div
      className={clsx(
        'bg-dark-700 border border-dark-500/60 rounded-xl p-5 flex flex-col gap-4',
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 font-medium">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value.toLocaleString()}</p>
        </div>
        <div className={clsx('p-2.5 rounded-xl', colorMap[color])}>{icon}</div>
      </div>
      <div className="flex items-center gap-2">
        {trend && trendValue && (
          <span className={clsx('flex items-center gap-1 text-xs font-medium', trendColor)}>
            <TrendIcon className="w-3.5 h-3.5" />
            {trendValue}
          </span>
        )}
        {subtitle && <span className="text-xs text-gray-500">{subtitle}</span>}
      </div>
    </div>
  )
}
