import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Film, Image as ImageIcon, Edit2, Trash2, Eye, Clock } from 'lucide-react'
import { mockContent, formatFileSize, type ContentItem } from '../../data/mockContent'
import { mockCategories } from '../../data/mockCategories'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'

const TYPE_COLOR: Record<string, any> = { VIDEO: 'purple', IMAGE: 'blue', GIF: 'orange' }
const STATUS_COLOR: Record<string, any> = { ACTIVE: 'green', INACTIVE: 'gray', PROCESSING: 'yellow' }

export const ContentLibraryPage: React.FC = () => {
  const [content] = useState<ContentItem[]>(mockContent)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [viewItem, setViewItem] = useState<ContentItem | null>(null)
  const [editItem, setEditItem] = useState<ContentItem | null>(null)
  const [editForm, setEditForm] = useState({ name: '', description: '' })
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const filtered = content.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.fileName.toLowerCase().includes(search.toLowerCase())
    const matchType = !typeFilter || c.contentType === typeFilter
    const matchCat = !catFilter || c.categoryId === catFilter
    return matchSearch && matchType && matchCat
  })

  const handleDelete = (id: string) => {
    const idx = mockContent.findIndex((c) => c.id === id)
    if (idx !== -1) mockContent.splice(idx, 1)
    setDeleteConfirm(null)
  }

  const openEdit = (item: ContentItem) => {
    setEditItem(item)
    setEditForm({ name: item.name, description: item.description })
  }

  const handleEdit = () => {
    if (!editItem) return
    const idx = mockContent.findIndex((c) => c.id === editItem.id)
    if (idx !== -1) {
      mockContent[idx] = { ...mockContent[idx], name: editForm.name, description: editForm.description }
    }
    setEditItem(null)
  }

  return (
    <PageWrapper title="Content Library" subtitle={`${content.length} content assets`}
      action={<Link to="/content/upload"><Button leftIcon={<Plus className="w-4 h-4" />}>Upload Content</Button></Link>}>
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex-1 min-w-[200px]"><Input placeholder="Search content…" value={search} onChange={(e) => setSearch(e.target.value)} leftIcon={<Search className="w-4 h-4" />} /></div>
        <div className="w-36"><Select placeholder="All Types" value={typeFilter} onChange={setTypeFilter} options={[{ value: '', label: 'All Types' }, { value: 'VIDEO', label: 'Video' }, { value: 'IMAGE', label: 'Image' }, { value: 'GIF', label: 'GIF' }]} /></div>
        <div className="w-44"><Select placeholder="All Categories" value={catFilter} onChange={setCatFilter} options={[{ value: '', label: 'All Categories' }, ...mockCategories.map((c) => ({ value: c.id, label: c.name }))]} /></div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['', 'Content Name', 'Category', 'Type', 'Size', 'Duration', 'Target Gender', 'Target Age', 'Target Emotion', 'Created', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-3 py-3 text-left text-[10px] font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-3 py-2.5">
                    {item.thumbnailUrl ? (
                      <img src={item.thumbnailUrl} alt="" className="w-10 h-8 rounded object-cover" />
                    ) : (
                      <div className={`w-10 h-8 rounded flex items-center justify-center ${item.contentType === 'VIDEO' ? 'bg-purple-500/10' : 'bg-blue-500/10'}`}>
                        {item.contentType === 'VIDEO' ? <Film className="w-3.5 h-3.5 text-purple-400" /> : <ImageIcon className="w-3.5 h-3.5 text-blue-400" />}
                      </div>
                    )}
                  </td>
                  <td className="px-3 py-2.5"><p className="font-medium text-gray-200 text-xs">{item.name}</p><p className="text-[10px] text-gray-500">{item.fileName}</p></td>
                  <td className="px-3 py-2.5 text-gray-300 text-[11px]">{item.categoryName}</td>
                  <td className="px-3 py-2.5"><Badge color={TYPE_COLOR[item.contentType]} size="sm">{item.contentType}</Badge></td>
                  <td className="px-3 py-2.5 text-gray-400 text-[11px]">{formatFileSize(item.fileSize)}</td>
                  <td className="px-3 py-2.5 text-gray-400 text-[11px]">{item.duration ? `${item.duration}s` : '—'}</td>
                  <td className="px-3 py-2.5 text-[11px]">{item.targeting ? <span className="text-gray-300">{item.targeting.genders.join(', ')}</span> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-3 py-2.5 text-[11px]">{item.targeting ? <span className="text-gray-300">{item.targeting.minAge}–{item.targeting.maxAge}</span> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-3 py-2.5 text-[11px]">{item.targeting ? <span className="text-gray-300">{item.targeting.emotions.join(', ')}</span> : <span className="text-gray-600">—</span>}</td>
                  <td className="px-3 py-2.5 text-gray-500 text-[11px]">{item.createdAt}</td>
                  <td className="px-3 py-2.5"><Badge color={STATUS_COLOR[item.status]} size="sm" dot>{item.status}</Badge></td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-0.5">
                      <button onClick={() => setViewItem(item)} className="p-1 rounded text-gray-500 hover:text-blue-400 hover:bg-blue-500/10"><Eye className="w-3.5 h-3.5" /></button>
                      <button onClick={() => openEdit(item)} className="p-1 rounded text-gray-500 hover:text-brand-400 hover:bg-brand-500/10"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteConfirm(item.id)} className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-red-500/10"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={12} className="text-center py-12 text-gray-500">No content found</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      {/* View Modal */}
      <Modal isOpen={!!viewItem} onClose={() => setViewItem(null)} title="Content Details" size="lg" footer={<Button variant="secondary" onClick={() => setViewItem(null)}>Close</Button>}>
        {viewItem && (
          <div className="flex flex-col gap-3 text-sm">
            {viewItem.thumbnailUrl ? (
              <img src={viewItem.thumbnailUrl} alt="" className="w-full max-h-48 object-contain rounded-xl bg-dark-600" />
            ) : (
              <div className={`w-full h-32 rounded-xl flex items-center justify-center ${viewItem.contentType === 'VIDEO' ? 'bg-purple-500/5' : 'bg-blue-500/5'}`}>
                {viewItem.contentType === 'VIDEO' ? <Film className="w-10 h-10 text-purple-400/50" /> : <ImageIcon className="w-10 h-10 text-blue-400/50" />}
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              <div><span className="text-gray-500">Name:</span> <span className="text-gray-200 ml-1">{viewItem.name}</span></div>
              <div><span className="text-gray-500">File:</span> <span className="text-gray-300 ml-1 font-mono text-xs">{viewItem.fileName}</span></div>
              <div><span className="text-gray-500">Category:</span> <span className="text-gray-300 ml-1">{viewItem.categoryName}</span></div>
              <div><span className="text-gray-500">Resolution:</span> <span className="text-gray-300 ml-1">{viewItem.resolution || '—'}</span></div>
              <div><span className="text-gray-500">Size:</span> <span className="text-gray-300 ml-1">{formatFileSize(viewItem.fileSize)}</span></div>
              {viewItem.duration && <div><span className="text-gray-500">Duration:</span> <span className="text-gray-300 ml-1">{viewItem.duration}s</span></div>}
            </div>
            {viewItem.targeting && (
              <div className="mt-2 p-3 bg-brand-500/5 border border-brand-500/20 rounded-xl">
                <p className="text-[10px] font-semibold text-brand-400 uppercase tracking-wider mb-2">Audience Targeting</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div><span className="text-gray-500">Gender:</span> <span className="text-gray-300 ml-1">{viewItem.targeting.genders.join(', ')}</span></div>
                  <div><span className="text-gray-500">Age:</span> <span className="text-gray-300 ml-1">{viewItem.targeting.minAge}–{viewItem.targeting.maxAge}</span></div>
                  <div><span className="text-gray-500">Emotions:</span> <span className="text-gray-300 ml-1">{viewItem.targeting.emotions.join(', ')}</span></div>
                  <div><span className="text-gray-500">AI:</span> <span className={`ml-1 ${viewItem.targeting.aiMatchingEnabled ? 'text-emerald-400' : 'text-gray-500'}`}>{viewItem.targeting.aiMatchingEnabled ? 'Enabled' : 'Disabled'}</span></div>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Edit Modal (Name + Description only) */}
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="Edit Content" footer={<><Button variant="secondary" onClick={() => setEditItem(null)}>Cancel</Button><Button onClick={handleEdit}>Save</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label="Content Name" value={editForm.name} onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))} />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">Description</label>
            <textarea value={editForm.description} onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))} rows={3}
              className="w-full rounded-lg border border-dark-400 bg-dark-600 text-gray-100 placeholder-gray-500 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" />
          </div>
          <p className="text-xs text-gray-500 italic">Only Content Name and Description can be edited. All other fields are read-only.</p>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Content" size="sm"
        footer={<><Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button><Button variant="danger" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Delete</Button></>}>
        <p className="text-gray-300 text-sm">Are you sure? This cannot be undone.</p>
      </Modal>
    </PageWrapper>
  )
}
