export interface Schedule {
  uuid: string
  screen_uuid: string
  screen_name: string
  campaign_uuid: string
  campaign_name: string
  start_date: string
  end_date: string
  start_time: string | null
  end_time: string | null
  days_of_week: number[]
  priority: number
  status: 'ACTIVE' | 'INACTIVE' | 'EXPIRED'
}
