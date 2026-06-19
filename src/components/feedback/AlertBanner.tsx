import React from 'react'
import { Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import { clsx } from 'clsx'

type AlertType = 'info' | 'success' | 'warning' | 'error'

interface AlertBannerProps {
  type: AlertType
  title?: string
  message: string
  className?: string
}

const config = {
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
  success: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' },
  warning: { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' },
  error: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' },
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ type, title, message, className }) => {
  const { icon: Icon, color, bg } = config[type]
  return (
    <div className={clsx('flex gap-3 px-4 py-3 rounded-xl border', bg, className)}>
      <Icon className={clsx('w-5 h-5 flex-shrink-0', color)} />
      <div>
        {title && <p className={clsx('text-sm font-semibold', color)}>{title}</p>}
        <p className="text-sm text-gray-300">{message}</p>
      </div>
    </div>
  )
}
