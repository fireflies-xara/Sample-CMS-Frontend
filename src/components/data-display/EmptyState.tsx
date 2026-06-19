import React from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No data',
  description,
  icon,
  action,
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
    <div className="text-gray-600">{icon ?? <Inbox className="w-10 h-10" />}</div>
    <div>
      <p className="font-semibold text-gray-400">{title}</p>
      {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
    </div>
    {action}
  </div>
)
