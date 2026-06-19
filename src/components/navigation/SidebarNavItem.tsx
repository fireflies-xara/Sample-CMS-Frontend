import React from 'react'
import { NavLink } from 'react-router-dom'
import { clsx } from 'clsx'

interface SidebarNavItemProps {
  to: string
  label: string
  icon: React.ReactNode
  badge?: number
  end?: boolean
}

export const SidebarNavItem: React.FC<SidebarNavItemProps> = ({ to, label, icon, badge, end }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      clsx(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 relative group',
        isActive
          ? 'bg-brand-500/15 text-brand-400 border-l-2 border-brand-500 pl-[10px]'
          : 'text-gray-400 hover:text-gray-100 hover:bg-dark-500'
      )
    }
  >
    <span className="w-4 h-4 flex-shrink-0">{icon}</span>
    <span className="flex-1">{label}</span>
    {badge !== undefined && badge > 0 && (
      <span className="bg-brand-500/25 text-brand-400 text-xs px-1.5 py-0.5 rounded-full font-semibold">
        {badge}
      </span>
    )}
  </NavLink>
)
