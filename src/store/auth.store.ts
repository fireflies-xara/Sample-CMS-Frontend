import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = 'SUPER_ADMIN' | 'COMPANY_ADMIN' | 'BRANCH_USER'

export interface User {
  uuid: string
  full_name: string
  email: string
  role: UserRole
  company_uuid: string | null
  company_name: string | null
}

interface AuthStore {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => boolean
  logout: () => void
}

const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'super@xara.com': {
    password: 'super123',
    user: {
      uuid: 'usr-super-001',
      full_name: 'Alex Morgan',
      email: 'super@xara.com',
      role: 'SUPER_ADMIN',
      company_uuid: null,
      company_name: null,
    },
  },
  'admin@company.com': {
    password: 'admin123',
    user: {
      uuid: 'usr-admin-001',
      full_name: 'Sarah Johnson',
      email: 'admin@company.com',
      role: 'COMPANY_ADMIN',
      company_uuid: 'COM-001',
      company_name: 'Retail Corp',
    },
  },
  'branch@company.com': {
    password: 'branch123',
    user: {
      uuid: 'usr-branch-001',
      full_name: 'Mike Wilson',
      email: 'branch@company.com',
      role: 'BRANCH_USER',
      company_uuid: 'COM-001',
      company_name: 'Retail Corp',
    },
  },
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (email: string, password: string): boolean => {
        const record = MOCK_USERS[email.toLowerCase()]
        if (record && record.password === password) {
          set({
            user: record.user,
            token: `mock-jwt-token-${Date.now()}`,
            isAuthenticated: true,
          })
          return true
        }
        return false
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: 'xara-auth',
    },
  ),
)
