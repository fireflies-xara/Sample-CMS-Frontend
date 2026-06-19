export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  pages: number
}

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface SelectOption {
  value: string
  label: string
}

export type SortDir = 'asc' | 'desc'

export interface PaginationParams {
  page?: number
  page_size?: number
  search?: string
  sort_by?: string
  sort_dir?: SortDir
}
