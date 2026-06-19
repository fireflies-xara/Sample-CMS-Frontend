import React from 'react'
import { Badge } from '../ui/Badge'

interface StatusBadgeProps {
  status: string
  size?: 'sm' | 'md'
}

type BadgeColor = 'green' | 'red' | 'yellow' | 'blue' | 'purple' | 'gray' | 'orange' | 'teal'

const statusColorMap: Record<string, BadgeColor> = {
  ACTIVE: 'green',
  INACTIVE: 'gray',
  OFFLINE: 'red',
  ONLINE: 'green',
  REGISTERED: 'blue',
  PENDING: 'yellow',
  INSTALLED: 'green',
  NOT_INSTALLED: 'gray',
  DRAFT: 'gray',
  SCHEDULED: 'blue',
  PAUSED: 'yellow',
  COMPLETED: 'purple',
  ARCHIVED: 'gray',
  ASSIGNED: 'green',
  UNASSIGNED: 'orange',
}

const statusLabelMap: Record<string, string> = {
  NOT_INSTALLED: 'Not Installed',
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const color = statusColorMap[status] ?? 'gray'
  const label = statusLabelMap[status] ?? status.charAt(0) + status.slice(1).toLowerCase().replace(/_/g, ' ')
  return <Badge color={color} size={size} dot>{label}</Badge>
}
