import React from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { useUIStore } from '../store/ui.store'

export const DashboardLayout: React.FC = () => {
  const { sidebarOpen } = useUIStore()

  return (
    <div className="min-h-screen bg-dark-900 text-gray-100">
      <Sidebar open={sidebarOpen} />
      <Topbar />
      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
