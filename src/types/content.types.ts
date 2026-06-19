export type ContentType = 'IMAGE' | 'VIDEO' | 'HTML' | 'URL'
export type ContentStatus = 'ACTIVE' | 'INACTIVE' | 'PROCESSING' | 'FAILED'

export interface ContentItem {
  uuid: string
  company_uuid: string
  category_uuid: string
  category_name: string
  name: string
  type: ContentType
  file_url: string
  duration_sec: number
  file_size_bytes: number
  status: ContentStatus
  tags: string[]
  created: string
}
