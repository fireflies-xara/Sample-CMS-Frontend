export type ContentType = 'VIDEO' | 'IMAGE' | 'GIF'
export type ContentStatus = 'ACTIVE' | 'INACTIVE' | 'PROCESSING'

export interface AudienceTargeting {
  genders: string[]
  minAge: number
  maxAge: number
  emotions: string[]
  aiMatchingEnabled: boolean
}

export interface ContentItem {
  id: string
  name: string
  categoryId: string
  categoryName: string
  description: string
  contentType: ContentType
  fileName: string
  fileSize: number
  resolution: string | null
  duration: number | null
  thumbnailUrl: string | null
  status: ContentStatus
  createdAt: string
  createdTime: string
  targeting: AudienceTargeting | null
}

export const mockContent: ContentItem[] = [
  { id: 'cnt-001', name: 'Dominos Pizza Ad', categoryId: 'cat-001', categoryName: 'Food', description: 'Dominos 30-sec commercial', contentType: 'VIDEO', fileName: 'Dominos.mp4', fileSize: 52428800, resolution: '1920x1080', duration: 30, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-01-12', createdTime: '10:30', targeting: { genders: ['Female', 'Male'], minAge: 18, maxAge: 35, emotions: ['Happy', 'Excited'], aiMatchingEnabled: true } },
  { id: 'cnt-002', name: 'Pizza Hut Promo', categoryId: 'cat-001', categoryName: 'Food', description: 'Pizza Hut new menu promo', contentType: 'VIDEO', fileName: 'PizzaHut.mp4', fileSize: 41943040, resolution: '1920x1080', duration: 25, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-01-13', createdTime: '14:15', targeting: { genders: ['Female'], minAge: 18, maxAge: 45, emotions: ['Happy'], aiMatchingEnabled: true } },
  { id: 'cnt-003', name: 'Burger King Banner', categoryId: 'cat-001', categoryName: 'Food', description: 'Burger King promotional banner', contentType: 'IMAGE', fileName: 'BurgerKing.jpg', fileSize: 2097152, resolution: '1280x720', duration: null, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-01-14', createdTime: '09:00', targeting: { genders: ['Male'], minAge: 13, maxAge: 30, emotions: ['Excited', 'Neutral'], aiMatchingEnabled: true } },
  { id: 'cnt-004', name: 'McDonalds Summer', categoryId: 'cat-001', categoryName: 'Food', description: 'McDonalds summer campaign video', contentType: 'VIDEO', fileName: 'McDonalds_Summer.mp4', fileSize: 78643200, resolution: '1920x1080', duration: 45, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-02-01', createdTime: '11:00', targeting: null },
  { id: 'cnt-005', name: 'KFC Special', categoryId: 'cat-001', categoryName: 'Food', description: 'KFC special offer image', contentType: 'IMAGE', fileName: 'KFC_Special.png', fileSize: 3145728, resolution: '1080x1080', duration: null, thumbnailUrl: null, status: 'PROCESSING', createdAt: '2026-02-05', createdTime: '16:45', targeting: null },
  { id: 'cnt-006', name: 'Samsung Galaxy Ad', categoryId: 'cat-002', categoryName: 'Electronics', description: 'Samsung Galaxy S26 launch', contentType: 'VIDEO', fileName: 'Samsung_Galaxy.mp4', fileSize: 104857600, resolution: '3840x2160', duration: 60, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-02-10', createdTime: '08:30', targeting: { genders: ['Male', 'Female'], minAge: 25, maxAge: 54, emotions: ['Excited', 'Neutral'], aiMatchingEnabled: true } },
  { id: 'cnt-007', name: 'iPhone Banner', categoryId: 'cat-002', categoryName: 'Electronics', description: 'iPhone 18 promotional banner', contentType: 'IMAGE', fileName: 'iPhone18.jpg', fileSize: 4194304, resolution: '1920x1080', duration: null, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-02-15', createdTime: '13:20', targeting: { genders: ['Male', 'Female', 'Transgender'], minAge: 18, maxAge: 65, emotions: ['Happy'], aiMatchingEnabled: false } },
  { id: 'cnt-008', name: 'Sony Headphones', categoryId: 'cat-002', categoryName: 'Electronics', description: 'Sony WH-2000 headphones ad', contentType: 'VIDEO', fileName: 'Sony_WH2000.mp4', fileSize: 31457280, resolution: '1920x1080', duration: 20, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-03-01', createdTime: '10:00', targeting: null },
  { id: 'cnt-009', name: 'Zara Collection', categoryId: 'cat-003', categoryName: 'Fashion', description: 'Zara spring collection', contentType: 'VIDEO', fileName: 'Zara_Spring.mp4', fileSize: 62914560, resolution: '1920x1080', duration: 35, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-03-05', createdTime: '15:30', targeting: { genders: ['Female'], minAge: 18, maxAge: 40, emotions: ['Happy', 'Excited'], aiMatchingEnabled: true } },
  { id: 'cnt-010', name: 'Nike Running', categoryId: 'cat-003', categoryName: 'Fashion', description: 'Nike running shoes campaign', contentType: 'IMAGE', fileName: 'Nike_Running.png', fileSize: 5242880, resolution: '1920x1080', duration: null, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-03-10', createdTime: '12:00', targeting: { genders: ['Male', 'Female'], minAge: 16, maxAge: 45, emotions: ['Excited'], aiMatchingEnabled: true } },
  { id: 'cnt-011', name: 'BMW X7 Launch', categoryId: 'cat-004', categoryName: 'Automotive', description: 'BMW X7 2026 launch video', contentType: 'VIDEO', fileName: 'BMW_X7.mp4', fileSize: 157286400, resolution: '3840x2160', duration: 90, thumbnailUrl: null, status: 'ACTIVE', createdAt: '2026-03-20', createdTime: '09:45', targeting: { genders: ['Male'], minAge: 30, maxAge: 60, emotions: ['Excited', 'Neutral'], aiMatchingEnabled: true } },
  { id: 'cnt-012', name: 'Mercedes Banner', categoryId: 'cat-004', categoryName: 'Automotive', description: 'Mercedes-Benz EQS banner', contentType: 'IMAGE', fileName: 'Mercedes_EQS.jpg', fileSize: 6291456, resolution: '1920x1080', duration: null, thumbnailUrl: null, status: 'INACTIVE', createdAt: '2026-04-01', createdTime: '17:00', targeting: null },
]

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
