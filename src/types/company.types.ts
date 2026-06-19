export type CompanyStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'

export interface Company {
  uuid: string
  name: string
  email: string
  phone: string
  address?: string
  logo_url?: string
  status: CompanyStatus
  locations?: number
  screens?: number
  devices?: number
  created: string
}
