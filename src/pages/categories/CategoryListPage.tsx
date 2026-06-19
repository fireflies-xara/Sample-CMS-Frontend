import React, { useState } from 'react'
import { Plus, FolderOpen, Edit2, Trash2, Search, Eye } from 'lucide-react'
import { mockCategories, type Category } from '../../data/mockCategories'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import { Badge } from '../../components/ui/Badge'

export const CategoryListPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>(mockCategories)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [viewItem, setViewItem] = useState<Category | null>(null)
  const [form, setForm] = useState({ name: '', description: '', status: 'ACTIVE' })
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const filtered = categories.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => {
    setEditingId(null)
    setForm({ name: '', description: '', status: 'ACTIVE' })
    setShowModal(true)
  }

  const openEdit = (cat: Category) => {
    setEditingId(cat.id)
    setForm({ name: cat.name, description: cat.description, status: cat.status })
    setShowModal(true)
  }

  const handleSave = () => {
    if (!form.name.trim()) return
    if (editingId) {
      setCategories((prev) => prev.map((c) => c.id === editingId ? { ...c, name: form.name, description: form.description, status: form.status as 'ACTIVE' | 'INACTIVE' } : c))
    } else {
      const newCat: Category = {
        id: `cat-${Date.now()}`,
        name: form.name,
        description: form.description,
        contentCount: 0,
        status: form.status as 'ACTIVE' | 'INACTIVE',
        createdAt: new Date().toISOString().slice(0, 10),
      }
      setCategories((prev) => [...prev, newCat])
    }
    setShowModal(false)
    setEditingId(null)
  }

  const handleDelete = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
    setDeleteConfirm(null)
  }

  return (
    <PageWrapper
      title="Categories"
      subtitle={`${categories.length} advertisement categories`}
      action={<Button leftIcon={<Plus className="w-4 h-4" />} onClick={openAdd}>Add Category</Button>}
    >
      <div className="mb-4">
        <Input placeholder="Search categories…" value={search} onChange={(e) => setSearch(e.target.value)} leftIcon={<Search className="w-4 h-4" />} />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['Category Name', 'Description', 'Content', 'Status', 'Created Date', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((cat) => (
                <tr key={cat.id} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-brand-500/15 rounded-lg flex items-center justify-center"><FolderOpen className="w-4 h-4 text-brand-400" /></div>
                      <span className="font-medium text-gray-200">{cat.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-400 text-xs max-w-[220px] truncate">{cat.description || '—'}</td>
                  <td className="px-4 py-3.5"><span className="text-gray-300 font-medium">{cat.contentCount}</span> <span className="text-gray-600 text-xs">items</span></td>
                  <td className="px-4 py-3.5"><Badge color={cat.status === 'ACTIVE' ? 'green' : 'gray'} size="sm" dot>{cat.status === 'ACTIVE' ? 'Active' : 'Inactive'}</Badge></td>
                  <td className="px-4 py-3.5 text-gray-500 text-xs">{cat.createdAt}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setViewItem(cat)} className="p-1.5 rounded-lg text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 transition-colors" title="View"><Eye className="w-3.5 h-3.5" /></button>
                      <button onClick={() => openEdit(cat)} className="p-1.5 rounded-lg text-gray-500 hover:text-brand-400 hover:bg-brand-500/10 transition-colors" title="Edit"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteConfirm(cat.id)} className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (<tr><td colSpan={6} className="text-center py-12 text-gray-500">No categories found</td></tr>)}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingId(null) }} title={editingId ? 'Edit Category' : 'Add Category'}
        footer={<><Button variant="secondary" onClick={() => { setShowModal(false); setEditingId(null) }}>Cancel</Button><Button onClick={handleSave}>Save</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label="Category Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g. Food" required />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-gray-300">Description</label>
            <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} placeholder="Category description…" rows={3}
              className="w-full rounded-lg border border-dark-400 bg-dark-600 text-gray-100 placeholder-gray-500 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none" />
          </div>
          <Select label="Status" value={form.status} onChange={(v) => setForm((p) => ({ ...p, status: v }))} options={[{ value: 'ACTIVE', label: 'Active' }, { value: 'INACTIVE', label: 'Inactive' }]} required />
        </div>
      </Modal>

      {/* View Modal */}
      <Modal isOpen={!!viewItem} onClose={() => setViewItem(null)} title="Category Details" size="sm"
        footer={<Button variant="secondary" onClick={() => setViewItem(null)}>Close</Button>}>
        {viewItem && (
          <div className="flex flex-col gap-3 text-sm">
            <div><span className="text-gray-500">Name:</span> <span className="text-gray-200 font-medium ml-2">{viewItem.name}</span></div>
            <div><span className="text-gray-500">Description:</span> <span className="text-gray-300 ml-2">{viewItem.description || '—'}</span></div>
            <div><span className="text-gray-500">Status:</span> <Badge color={viewItem.status === 'ACTIVE' ? 'green' : 'gray'} size="sm" className="ml-2">{viewItem.status}</Badge></div>
            <div><span className="text-gray-500">Content Count:</span> <span className="text-gray-300 ml-2">{viewItem.contentCount}</span></div>
            <div><span className="text-gray-500">Created:</span> <span className="text-gray-300 ml-2">{viewItem.createdAt}</span></div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Delete Category" size="sm"
        footer={<><Button variant="secondary" onClick={() => setDeleteConfirm(null)}>Cancel</Button><Button variant="danger" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Delete</Button></>}>
        <p className="text-gray-300 text-sm">Are you sure you want to delete this category? Content assigned to it will become uncategorized.</p>
      </Modal>
    </PageWrapper>
  )
}
