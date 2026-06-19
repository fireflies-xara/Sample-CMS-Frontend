import type { UserRole } from './auth.types'

export interface User {
  uuid: string
  company_uuid: string
  company_name: string
  branch_uuid: string | null
  full_name: string
  email: string
  phone: string
  role: UserRole
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'
  created: string
}
