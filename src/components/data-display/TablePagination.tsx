import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'

interface TablePaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  total: number
  pageSize: number
}

export const TablePagination: React.FC<TablePaginationProps> = ({
  page, totalPages, onPageChange, total, pageSize,
}) => {
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-dark-500/50">
      <p className="text-xs text-gray-400">
        Showing {from}–{to} of {total} results
      </p>
      <div className="flex gap-1">
        <button
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={clsx(
              'w-7 h-7 rounded text-xs font-medium transition-colors',
              p === page
                ? 'bg-brand-500 text-white'
                : 'text-gray-400 hover:text-white hover:bg-dark-500'
            )}
          >
            {p}
          </button>
        ))}
        <button
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-dark-500 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
