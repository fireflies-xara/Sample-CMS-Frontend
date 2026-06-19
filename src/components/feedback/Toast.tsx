import React from 'react'
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react'
import { clsx } from 'clsx'
import { useUIStore } from '../../store/ui.store'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

interface ToastProps {
  type: ToastType
  message: string
  onClose: () => void
}

const config = {
  success: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' },
  error: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' },
  info: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
  warning: { icon: AlertTriangle, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' },
}

export const Toast: React.FC<ToastProps> = ({ type, message, onClose }) => {
  const { icon: Icon, color, bg } = config[type]
  return (
    <div className={clsx('flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg', bg)}>
      <Icon className={clsx('w-5 h-5 flex-shrink-0', color)} />
      <p className="text-sm text-gray-200 flex-1">{message}</p>
      <button onClick={onClose} className="text-gray-500 hover:text-gray-300">
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useUIStore()
  if (toasts.length === 0) return null
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 w-80">
      {toasts.map((t) => (
        <Toast key={t.id} type={t.type} message={t.title} onClose={() => removeToast(t.id)} />
      ))}
    </div>
  )
}
