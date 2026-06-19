export type UserRole = 'SUPER_ADMIN' | 'COMPANY_ADMIN' | 'BRANCH_USER'

export interface UserProfile {
  uuid: string
  full_name: string
  email: string
  role: UserRole
  company_uuid: string | null
  company_name: string | null
}

export interface LoginRequest {
  email: string
  password: string
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
  user: UserProfile
}
