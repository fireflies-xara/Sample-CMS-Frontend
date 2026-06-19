export type PlaylistStatus = 'ACTIVE' | 'INACTIVE'

export interface PlaylistItem {
  id: string
  contentId: string  // Reference to ContentItem from mockContent
  sequence: number   // Display order (1, 2, 3, etc.)
  addedAt: string    // ISO date string
}

export interface Playlist {
  id: string
  name: string
  description: string
  items: PlaylistItem[]
  status: PlaylistStatus
  createdAt: string
  updatedAt: string
}

export const mockPlaylists: Playlist[] = [
  {
    id: 'plt-001',
    name: 'Food & Restaurant Ads',
    description: 'Collection of food industry promotional content',
    items: [
      { id: 'pli-001', contentId: 'cnt-001', sequence: 1, addedAt: '2026-06-15T10:30:00' },
      { id: 'pli-002', contentId: 'cnt-002', sequence: 2, addedAt: '2026-06-15T10:31:00' },
      { id: 'pli-003', contentId: 'cnt-003', sequence: 3, addedAt: '2026-06-15T10:32:00' },
      { id: 'pli-004', contentId: 'cnt-004', sequence: 4, addedAt: '2026-06-15T10:33:00' }
    ],
    status: 'ACTIVE',
    createdAt: '2026-06-15T10:30:00',
    updatedAt: '2026-06-15T10:33:00'
  },
  {
    id: 'plt-002',
    name: 'Tech Product Showcase',
    description: 'Latest technology and gadget advertisements',
    items: [
      { id: 'pli-005', contentId: 'cnt-006', sequence: 1, addedAt: '2026-06-16T14:15:00' },
      { id: 'pli-006', contentId: 'cnt-007', sequence: 2, addedAt: '2026-06-16T14:16:00' },
      { id: 'pli-007', contentId: 'cnt-008', sequence: 3, addedAt: '2026-06-16T14:17:00' }
    ],
    status: 'ACTIVE',
    createdAt: '2026-06-16T14:15:00',
    updatedAt: '2026-06-16T14:17:00'
  },
  {
    id: 'plt-003',
    name: 'Fashion & Lifestyle',
    description: 'Fashion brands and lifestyle content',
    items: [
      { id: 'pli-008', contentId: 'cnt-009', sequence: 1, addedAt: '2026-06-17T09:00:00' },
      { id: 'pli-009', contentId: 'cnt-010', sequence: 2, addedAt: '2026-06-17T09:01:00' }
    ],
    status: 'ACTIVE',
    createdAt: '2026-06-17T09:00:00',
    updatedAt: '2026-06-17T09:01:00'
  },
  {
    id: 'plt-004',
    name: 'Automotive Collection',
    description: 'Car and automotive industry advertisements',
    items: [
      { id: 'pli-010', contentId: 'cnt-011', sequence: 1, addedAt: '2026-06-17T11:30:00' }
    ],
    status: 'INACTIVE',
    createdAt: '2026-06-17T11:30:00',
    updatedAt: '2026-06-17T11:30:00'
  },
  {
    id: 'plt-005',
    name: 'Prime Time Mix',
    description: 'High-impact content for prime time slots',
    items: [],
    status: 'ACTIVE',
    createdAt: '2026-06-17T16:00:00',
    updatedAt: '2026-06-17T16:00:00'
  }
]

// Helper functions
export function getPlaylistDuration(playlist: Playlist): number {
  // This would need to calculate total duration from content items
  // For now, return a mock duration
  return playlist.items.length * 30 // Assume 30s per item average
}

export function getPlaylistItemCount(playlist: Playlist): number {
  return playlist.items.length
}

export function generatePlaylistItemId(): string {
  return `pli-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

export function generatePlaylistId(): string {
  return `plt-${Date.now()}`
}