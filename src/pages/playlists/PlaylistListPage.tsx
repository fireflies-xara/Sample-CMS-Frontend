import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, Edit2, Trash2, Eye, Clock, List, Play } from 'lucide-react'
import { mockPlaylists, getPlaylistDuration, getPlaylistItemCount, type Playlist } from '../../data/mockPlaylists'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'

const STATUS_COLOR: Record<string, any> = { ACTIVE: 'green', INACTIVE: 'gray' }

export const PlaylistListPage: React.FC = () => {
  const navigate = useNavigate()
  const [playlists] = useState<Playlist[]>(mockPlaylists)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [viewItem, setViewItem] = useState<Playlist | null>(null)
  const [editItem, setEditItem] = useState<Playlist | null>(null)
  const [editForm, setEditForm] = useState({ name: '', description: '' })
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const filtered = playlists.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || p.status === statusFilter
    return matchSearch && matchStatus
  })

  const handleDelete = (id: string) => {
    const idx = mockPlaylists.findIndex((p) => p.id === id)
    if (idx !== -1) mockPlaylists.splice(idx, 1)
    setDeleteConfirm(null)
  }

  const openEdit = (item: Playlist) => {
    setEditItem(item)
    setEditForm({ name: item.name, description: item.description })
  }

  const handleEdit = () => {
    if (!editItem) return
    const idx = mockPlaylists.findIndex((p) => p.id === editItem.id)
    if (idx !== -1) {
      mockPlaylists[idx] = { 
        ...mockPlaylists[idx], 
        name: editForm.name, 
        description: editForm.description,
        updatedAt: new Date().toISOString()
      }
    }
    setEditItem(null)
  }

  const handleCreateNew = () => {
    navigate('/playlists/create')
  }

  return (
    <PageWrapper 
      title="Playlists" 
      subtitle={`${playlists.length} playlists`}
      action={<Button onClick={handleCreateNew} leftIcon={<Plus className="w-4 h-4" />}>Create Playlist</Button>}
    >
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex-1 min-w-[200px]">
          <Input 
            placeholder="Search playlists…" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            leftIcon={<Search className="w-4 h-4" />} 
          />
        </div>
        <div className="w-36">
          <Select 
            placeholder="All Status" 
            value={statusFilter} 
            onChange={setStatusFilter} 
            options={[
              { value: '', label: 'All Status' }, 
              { value: 'ACTIVE', label: 'Active' }, 
              { value: 'INACTIVE', label: 'Inactive' }
            ]} 
          />
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['Playlist Name', 'Items', 'Duration', 'Status', 'Created', 'Updated', 'Actions'].map((h) => (
                  <th key={h} className="px-3 py-3 text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((playlist) => (
                <tr key={playlist.id} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-brand-500/10 flex items-center justify-center">
                        <List className="w-4 h-4 text-brand-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-200 text-xs">{playlist.name}</p>
                        <p className="text-[10px] text-gray-500 max-w-xs truncate">{playlist.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-gray-400 text-[11px]">{getPlaylistItemCount(playlist)} items</td>
                  <td className="px-3 py-2.5 text-gray-400 text-[11px]">{getPlaylistDuration(playlist)}s</td>
                  <td className="px-3 py-2.5">
                    <Badge color={STATUS_COLOR[playlist.status]} size="sm" dot>
                      {playlist.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-2.5 text-gray-500 text-[11px]">
                    {new Date(playlist.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2.5 text-gray-500 text-[11px]">
                    {new Date(playlist.updatedAt).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-0.5">
                      <button 
                        onClick={() => setViewItem(playlist)} 
                        className="p-1 rounded text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => navigate(`/playlists/${playlist.id}`)} 
                        className="p-1 rounded text-gray-500 hover:text-brand-400 hover:bg-brand-500/10"
                        title="Edit Playlist"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => navigate(`/playlists/${playlist.id}/preview`)} 
                        className="p-1 rounded text-gray-500 hover:text-green-400 hover:bg-green-500/10"
                        title="Preview Playlist"
                      >
                        <Play className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => setDeleteConfirm(playlist.id)} 
                        className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-red-500/10"
                        title="Delete Playlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-gray-500">
                    No playlists found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* View Modal */}
      <Modal 
        isOpen={!!viewItem} 
        onClose={() => setViewItem(null)} 
        title="Playlist Details" 
        size="lg"
        footer={<Button variant="secondary" onClick={() => setViewItem(null)}>Close</Button>}
      >
        {viewItem && (
          <div className="flex flex-col gap-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <div><span className="text-gray-500">Name:</span> <span className="text-gray-200 ml-1">{viewItem.name}</span></div>
              <div><span className="text-gray-500">Status:</span> <span className="text-gray-300 ml-1">{viewItem.status}</span></div>
              <div><span className="text-gray-500">Items:</span> <span className="text-gray-300 ml-1">{getPlaylistItemCount(viewItem)}</span></div>
              <div><span className="text-gray-500">Duration:</span> <span className="text-gray-300 ml-1">{getPlaylistDuration(viewItem)}s</span></div>
              <div><span className="text-gray-500">Created:</span> <span className="text-gray-300 ml-1">{new Date(viewItem.createdAt).toLocaleString()}</span></div>
              <div><span className="text-gray-500">Updated:</span> <span className="text-gray-300 ml-1">{new Date(viewItem.updatedAt).toLocaleString()}</span></div>
            </div>
            {viewItem.description && (
              <div>
                <span className="text-gray-500">Description:</span>
                <p className="text-gray-300 mt-1">{viewItem.description}</p>
              </div>
            )}
            {viewItem.items.length > 0 && (
              <div>
                <p className="text-gray-500 mb-2">Content Items:</p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {viewItem.items.map((item, idx) => (
                    <div key={item.id} className="text-xs text-gray-400 bg-dark-600/50 p-2 rounded">
                      {idx + 1}. Content ID: {item.contentId}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal 
        isOpen={!!editItem} 
        onClose={() => setEditItem(null)} 
        title="Edit Playlist" 
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditItem(null)}>Cancel</Button>
            <Button onClick={handleEdit}>Save</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input 
            label="Playlist Name" 
            value={editForm.name} 
            onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))} 
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">Description</label>
            <textarea 
              value={editForm.description} 
              onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))} 
              rows={3}
              className="w-full rounded-lg border border-dark-400 bg-dark-600 text-gray-100 placeholder-gray-500 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" 
            />
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal 
        isOpen={!!deleteConfirm} 
        onClose={() => setDeleteConfirm(null)} 
        title="Delete Playlist" 
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="danger" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Delete</Button>
          </>
        }
      >
        <p className="text-gray-300 text-sm">Are you sure you want to delete this playlist? This cannot be undone.</p>
      </Modal>
    </PageWrapper>
  )
}