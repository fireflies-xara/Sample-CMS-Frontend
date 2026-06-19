import React, { useState } from 'react'
import { clsx } from 'clsx'

interface Tab {
  key: string
  label: string
  count?: number
}

interface TabsProps {
  tabs: Tab[]
  activeKey: string
  onChange: (key: string) => void
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeKey, onChange }) => {
  return (
    <div className="flex gap-1 bg-dark-800 rounded-lg p-1 border border-dark-500/60">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={clsx(
            'px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 flex items-center gap-2',
            activeKey === tab.key
              ? 'bg-dark-600 text-white shadow-sm'
              : 'text-gray-400 hover:text-gray-200'
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={clsx(
                'px-1.5 py-0.5 rounded-full text-xs',
                activeKey === tab.key
                  ? 'bg-brand-500/30 text-brand-400'
                  : 'bg-dark-500 text-gray-500'
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
