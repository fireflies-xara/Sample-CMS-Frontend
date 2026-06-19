import React, { useState } from 'react'
import { Menu, Bell, LogOut, Settings, User } from 'lucide-react'
import { useUIStore } from '../store/ui.store'
import { useAuthStore } from '../store/auth.store'
import { Breadcrumbs } from '../components/navigation/Breadcrumbs'
import { Avatar } from '../components/ui/Avatar'
import { Dropdown } from '../components/ui/Dropdown'

export const Topbar: React.FC = () => {
  const { toggleSidebar } = useUIStore()
  const { user, logout } = useAuthStore()
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <header className="h-16 bg-dark-900/80 backdrop-blur-md border-b border-dark-500/40 flex items-center justify-between px-4 lg:px-6 fixed top-0 right-0 left-0 lg:left-64 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Breadcrumbs />
      </div>

      <div className="flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen((p) => !p)}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-1 w-80 bg-dark-700 border border-dark-500/60 rounded-xl shadow-2xl z-50 py-2">
              <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-dark-500/50">
                Notifications
              </p>
              {[
                { text: 'Device DEV-007 went offline', time: '5 min ago', dot: 'bg-red-400' },
                { text: 'Campaign "Summer Sale" ends tomorrow', time: '1 hr ago', dot: 'bg-yellow-400' },
                { text: 'New device registered: xara-player-008', time: '3 hr ago', dot: 'bg-blue-400' },
              ].map((n, i) => (
                <div key={i} className="flex gap-3 px-4 py-3 hover:bg-dark-600 cursor-pointer">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-1.5 ${n.dot}`} />
                  <div>
                    <p className="text-sm text-gray-200">{n.text}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User dropdown */}
        {user && (
          <Dropdown
            align="right"
            trigger={
              <div className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-dark-600 transition-colors cursor-pointer">
                <Avatar name={user.full_name} size="sm" />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-gray-200 leading-none">{user.full_name}</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">{user.email}</p>
                </div>
              </div>
            }
            items={[
              { label: 'Profile', icon: <User className="w-4 h-4" />, onClick: () => {} },
              { label: 'Settings', icon: <Settings className="w-4 h-4" />, onClick: () => {} },
              { label: 'Sign Out', icon: <LogOut className="w-4 h-4" />, onClick: logout, danger: true, divider: true },
            ]}
          />
        )}
      </div>
    </header>
  )
}
