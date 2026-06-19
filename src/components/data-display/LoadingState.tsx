import React from 'react'
import { Spinner } from '../ui/Spinner'

interface LoadingStateProps {
  message?: string
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3">
    <Spinner size="lg" />
    <p className="text-sm text-gray-400">{message}</p>
  </div>
)
