import React from 'react'

interface SidebarNavGroupProps {
  label: string
  children: React.ReactNode
}

export const SidebarNavGroup: React.FC<SidebarNavGroupProps> = ({ label, children }) => (
  <div className="flex flex-col gap-0.5">
    <p className="px-3 py-1 text-[10px] uppercase tracking-widest font-semibold text-gray-600">{label}</p>
    {children}
  </div>
)
