import { create } from 'zustand'

interface CompanyStore {
  selectedCompanyUuid: string | null
  setSelectedCompany: (uuid: string | null) => void
}

export const useCompanyStore = create<CompanyStore>((set) => ({
  selectedCompanyUuid: null,
  setSelectedCompany: (uuid) => set({ selectedCompanyUuid: uuid }),
}))
