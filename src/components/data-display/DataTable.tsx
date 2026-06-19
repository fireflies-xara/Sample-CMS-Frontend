import React from 'react'
import { clsx } from 'clsx'
import { Spinner } from '../ui/Spinner'

export interface Column<T> {
  key: string
  label: string
  render?: (row: T) => React.ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  isLoading?: boolean
  emptyMessage?: string
  rowKey?: keyof T | ((row: T) => string)
  onRowClick?: (row: T) => void
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  isLoading = false,
  emptyMessage = 'No data found',
  rowKey,
  onRowClick,
}: DataTableProps<T>) {
  const getKey = (row: T, idx: number): string => {
    if (!rowKey) return String(idx)
    if (typeof rowKey === 'function') return rowKey(row)
    return String(row[rowKey])
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-dark-500/60">
            {columns.map((col) => (
              <th
                key={col.key}
                className={clsx(
                  'px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap',
                  col.className
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={columns.length} className="py-16 text-center">
                <div className="flex justify-center">
                  <Spinner />
                </div>
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-12 text-center text-gray-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={getKey(row, idx)}
                onClick={() => onRowClick?.(row)}
                className={clsx(
                  'border-b border-dark-500/30 transition-colors',
                  onRowClick ? 'cursor-pointer hover:bg-dark-600/50' : 'hover:bg-dark-600/30'
                )}
              >
                {columns.map((col) => (
                  <td key={col.key} className={clsx('px-4 py-3.5 text-gray-300', col.className)}>
                    {col.render ? col.render(row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
