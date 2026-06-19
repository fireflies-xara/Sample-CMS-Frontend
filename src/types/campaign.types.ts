export type CampaignStatus = 'DRAFT' | 'SCHEDULED' | 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'ARCHIVED'

export interface CampaignContentItem {
  uuid: string
  content_uuid: string
  content_name: string
  content_type: string
  display_order: number
  duration_sec: number
}

export interface Campaign {
  uuid: string
  company_uuid: string
  name: string
  description: string
  status: CampaignStatus
  start_date: string | null
  end_date: string | null
  screens_assigned: number
  content_items: CampaignContentItem[]
  created: string
}
