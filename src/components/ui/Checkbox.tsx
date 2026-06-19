import React from 'react'
import { clsx } from 'clsx'

interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  className?: string
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  disabled,
  className,
}) => {
  return (
    <label className={clsx('flex items-center gap-2 cursor-pointer group', disabled && 'opacity-50 cursor-not-allowed', className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="sr-only"
      />
      <div
        className={clsx(
          'w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150',
          checked
            ? 'bg-brand-500 border-brand-500'
            : 'bg-dark-600 border-dark-400 group-hover:border-brand-400'
        )}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      {label && <span className="text-sm text-gray-300">{label}</span>}
    </label>
  )
}
