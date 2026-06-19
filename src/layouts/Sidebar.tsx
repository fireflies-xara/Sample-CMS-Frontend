import React from 'react'
import { clsx } from 'clsx'
import {
  LayoutDashboard, Building2, MapPin, GitBranch, Monitor, Cpu,
  Image, FolderOpen, Megaphone, Calendar, Users, BarChart3,
  Shield, LogOut, Zap, FileText, Link2, List
} from 'lucide-react'
import { SidebarNavItem } from '../components/navigation/SidebarNavItem'
import { SidebarNavGroup } from '../components/navigation/SidebarNavGroup'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { useAuthStore } from '../store/auth.store'

interface SidebarProps {
  open: boolean
}

export const Sidebar: React.FC<SidebarProps> = ({ open }) => {
  const { user, logout } = useAuthStore()

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" />
      )}

      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-64 bg-dark-800 border-r border-dark-500/40 z-40 flex flex-col transition-transform duration-200',
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-dark-500/40 flex-shrink-0">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-white tracking-tight">XARA</span>
            <span className="block text-[9px] text-gray-500 uppercase tracking-wider -mt-0.5">Platform v2</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-5">
          {user?.role === 'SUPER_ADMIN' ? (
            <>
              <SidebarNavGroup label="Overview">
                <SidebarNavItem to="/dashboard" label="Dashboard" icon={<LayoutDashboard className="w-4 h-4" />} end />
                <SidebarNavItem to="/companies" label="Companies" icon={<Building2 className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="Infrastructure">
                <SidebarNavItem to="/screens" label="Screens" icon={<Monitor className="w-4 h-4" />} />
                <SidebarNavItem to="/devices" label="Devices" icon={<Cpu className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="CMS">
                <SidebarNavItem to="/categories" label="Categories" icon={<FolderOpen className="w-4 h-4" />} />
                <SidebarNavItem to="/content" label="Content Library" icon={<Image className="w-4 h-4" />} />
                <SidebarNavItem to="/playlists" label="Playlists" icon={<List className="w-4 h-4" />} />
                <SidebarNavItem to="/campaigns" label="Campaigns" icon={<Megaphone className="w-4 h-4" />} />
                <SidebarNavItem to="/campaign-assignment" label="Campaign Assignment" icon={<Link2 className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="Insights">
                <SidebarNavItem to="/analytics" label="Analytics" icon={<BarChart3 className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="System">
                <SidebarNavItem to="/admin" label="Super Admin" icon={<Shield className="w-4 h-4" />} />
                <SidebarNavItem to="/users" label="Users" icon={<Users className="w-4 h-4" />} />
              </SidebarNavGroup>
            </>
          ) : (
            <>
              <SidebarNavGroup label="Overview">
                <SidebarNavItem to="/dashboard" label="Dashboard" icon={<LayoutDashboard className="w-4 h-4" />} end />
              </SidebarNavGroup>
              <SidebarNavGroup label="Locations">
                <SidebarNavItem to="/locations" label="Locations" icon={<MapPin className="w-4 h-4" />} />
                <SidebarNavItem to="/branches" label="Branches" icon={<GitBranch className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="Hardware">
                <SidebarNavItem to="/screens" label="Screens" icon={<Monitor className="w-4 h-4" />} />
                <SidebarNavItem to="/devices" label="Devices" icon={<Cpu className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="CMS">
                <SidebarNavItem to="/categories" label="Categories" icon={<FolderOpen className="w-4 h-4" />} />
                <SidebarNavItem to="/content" label="Content Library" icon={<Image className="w-4 h-4" />} />
                <SidebarNavItem to="/playlists" label="Playlists" icon={<List className="w-4 h-4" />} />
                <SidebarNavItem to="/campaigns" label="Campaigns" icon={<Megaphone className="w-4 h-4" />} />
                <SidebarNavItem to="/campaign-assignment" label="Campaign Assignment" icon={<Link2 className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="Insights">
                <SidebarNavItem to="/analytics" label="Analytics" icon={<BarChart3 className="w-4 h-4" />} />
              </SidebarNavGroup>
              <SidebarNavGroup label="Manage">
                <SidebarNavItem to="/users" label="Users" icon={<Users className="w-4 h-4" />} />
              </SidebarNavGroup>
            </>
          )}
        </nav>

        {/* User profile */}
        {user && (
          <div className="px-3 pb-4 flex-shrink-0 border-t border-dark-500/40 pt-3">
            <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-dark-600 transition-colors group">
              <Avatar name={user.full_name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-200 truncate">{user.full_name}</p>
                <Badge
                  color={user.role === 'SUPER_ADMIN' ? 'purple' : 'blue'}
                  size="sm"
                >
                  {user.role === 'SUPER_ADMIN' ? 'Super Admin' : user.role === 'COMPANY_ADMIN' ? 'Admin' : 'Branch User'}
                </Badge>
              </div>
              <button
                onClick={logout}
                className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-all"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
