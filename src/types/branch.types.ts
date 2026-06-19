export type InstallationStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETE' | 'FAILED'

export interface Branch {
  uuid: string
  location_uuid: string
  company_uuid: string
  location_name: string
  status: 'ACTIVE' | 'INACTIVE'
  installation_status: InstallationStatus
  screens: number
  last_seen: string | null
}
