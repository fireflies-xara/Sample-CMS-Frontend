import React from 'react'
import { X } from 'lucide-react'
import { clsx } from 'clsx'

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  side?: 'left' | 'right'
  width?: string
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  children,
  side = 'right',
  width = 'w-80',
}) => {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={clsx(
          'relative bg-dark-700 border-dark-500/60 shadow-2xl flex flex-col',
          width,
          side === 'right' ? 'ml-auto border-l' : 'mr-auto border-r'
        )}
      >
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-dark-500/50">
            <h2 className="font-semibold text-white">{title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded hover:bg-dark-500">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  )
}
