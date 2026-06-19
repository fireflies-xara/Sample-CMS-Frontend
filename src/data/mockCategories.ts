export interface Category {
  id: string
  name: string
  description: string
  status: 'ACTIVE' | 'INACTIVE'
  contentCount: number
  createdAt: string
}

export const mockCategories: Category[] = [
  { id: 'cat-001', name: 'Food', description: 'Food and restaurant advertisements', status: 'ACTIVE', contentCount: 5, createdAt: '2026-01-10' },
  { id: 'cat-002', name: 'Electronics', description: 'Technology and electronics promotions', status: 'ACTIVE', contentCount: 3, createdAt: '2026-01-15' },
  { id: 'cat-003', name: 'Fashion', description: 'Clothing and fashion brand content', status: 'ACTIVE', contentCount: 4, createdAt: '2026-02-01' },
  { id: 'cat-004', name: 'Automotive', description: 'Car and vehicle advertisements', status: 'ACTIVE', contentCount: 2, createdAt: '2026-02-10' },
  { id: 'cat-005', name: 'Real Estate', description: 'Property and real estate promotions', status: 'INACTIVE', contentCount: 1, createdAt: '2026-03-01' },
  { id: 'cat-006', name: 'Healthcare', description: 'Hospital and healthcare content', status: 'ACTIVE', contentCount: 2, createdAt: '2026-03-15' },
]
