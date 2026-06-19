import React from 'react'

interface FormSectionProps {
  title: string
  description?: string
  children: React.ReactNode
}

export const FormSection: React.FC<FormSectionProps> = ({ title, description, children }) => (
  <div className="flex flex-col gap-4">
    <div className="border-b border-dark-500/50 pb-3">
      <h3 className="font-semibold text-white">{title}</h3>
      {description && <p className="text-sm text-gray-400 mt-0.5">{description}</p>}
    </div>
    {children}
  </div>
)
