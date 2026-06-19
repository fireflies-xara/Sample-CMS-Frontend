import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'

const routeLabels: Record<string, string> = {
  dashboard: 'Dashboard',
  companies: 'Companies',
  locations: 'Locations',
  branches: 'Branches',
  screens: 'Screens',
  devices: 'Devices',
  content: 'Content',
  categories: 'Categories',
  campaigns: 'Campaigns',
  schedules: 'Schedules',
  analytics: 'Analytics',
  admin: 'Admin',
  users: 'Users',
  builder: 'Builder',
  assign: 'Assign',
}

export const Breadcrumbs: React.FC = () => {
  const location = useLocation()
  const parts = location.pathname.split('/').filter(Boolean)

  if (parts.length <= 1) return null

  const crumbs = parts.map((part, i) => {
    const path = '/' + parts.slice(0, i + 1).join('/')
    const label = routeLabels[part] || part
    const isLast = i === parts.length - 1
    return { path, label, isLast }
  })

  return (
    <nav className="flex items-center gap-1.5 text-sm">
      <Link to="/dashboard" className="text-gray-500 hover:text-gray-300 transition-colors">
        <Home className="w-3.5 h-3.5" />
      </Link>
      {crumbs.map((crumb) => (
        <React.Fragment key={crumb.path}>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          {crumb.isLast ? (
            <span className="text-gray-300 font-medium">{crumb.label}</span>
          ) : (
            <Link to={crumb.path} className="text-gray-500 hover:text-gray-300 transition-colors">
              {crumb.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  )
}
