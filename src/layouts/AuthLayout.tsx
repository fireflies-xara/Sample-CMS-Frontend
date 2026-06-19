import React from 'react'
import { Outlet } from 'react-router-dom'
import { Zap } from 'lucide-react'

export const AuthLayout: React.FC = () => (
  <div className="min-h-screen bg-dark-900 flex">
    {/* Left branding panel */}
    <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-dark-800 via-dark-800 to-dark-900 p-12 border-r border-dark-500/30 relative overflow-hidden">
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-500/10 rounded-full filter blur-3xl" />

      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/40">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">XARA</span>
        </div>
      </div>

      <div className="relative">
        <h1 className="text-4xl font-bold text-white leading-tight mb-4">
          AI-Powered<br />Digital Signage<br />
          <span className="text-brand-400">Platform</span>
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Manage your entire digital signage network from one powerful dashboard. Real-time analytics, smart scheduling, and AI-driven content delivery.
        </p>
        <div className="flex gap-8 mt-8">
          {[
            { value: '10K+', label: 'Screens' },
            { value: '500+', label: 'Companies' },
            { value: '99.9%', label: 'Uptime' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-bold text-brand-400">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="relative text-xs text-gray-600">© 2024 XARA Platform. All rights reserved.</p>
    </div>

    {/* Right form area */}
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="lg:hidden flex items-center gap-2.5 mb-8">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold text-white">XARA</span>
        </div>
        <Outlet />
      </div>
    </div>
  </div>
)
