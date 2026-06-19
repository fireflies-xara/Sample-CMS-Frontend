import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldOff } from 'lucide-react'
import { Button } from '../../components/ui/Button'

export const UnauthorizedPage: React.FC = () => (
  <div className="min-h-screen bg-dark-900 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <ShieldOff className="w-8 h-8 text-red-400" />
      </div>
      <h1 className="text-2xl font-bold text-white mb-2">Access Denied</h1>
      <p className="text-gray-400 mb-6">You don't have permission to view this page.</p>
      <Button as={Link} to="/dashboard">Go to Dashboard</Button>
    </div>
  </div>
)
