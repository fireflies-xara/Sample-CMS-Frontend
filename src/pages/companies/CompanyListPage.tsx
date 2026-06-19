import React, { useState } from 'react'
import { Plus, Search, Building2, Edit2, Trash2 } from 'lucide-react'
import { companies as mockCompanies } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { StatusBadge } from '../../components/data-display/StatusBadge'

const STATUS_COLOR: Record<string, any> = { ACTIVE: 'green', INACTIVE: 'gray', SUSPENDED: 'red' }

export const CompanyListPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [data, setData] = useState(mockCompanies)
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' })

  const filtered = data.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!form.name || !form.email) return
    setData((prev) => [...prev, { ...form, uuid: `COM-00${prev.length + 1}`, status: 'ACTIVE', locations: 0, screens: 0, devices: 0, created: new Date().toISOString().slice(0, 10) }])
    setForm({ name: '', email: '', phone: '', address: '' })
    setShowModal(false)
  }

  return (
    <PageWrapper
      title="Companies"
      subtitle={`${data.length} registered companies`}
      action={<Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>Add Company</Button>}
    >
      <Card>
        <div className="p-4 border-b border-dark-500/40">
          <Input placeholder="Search companies…" value={search} onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['Company', 'Email', 'Status', 'Locations', 'Screens', 'Devices', 'Created', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.uuid} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-4 h-4 text-brand-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{c.name}</p>
                        <p className="text-xs text-gray-500">{c.uuid}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-400">{c.email}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={c.status} /></td>
                  <td className="px-4 py-3.5 text-gray-300 text-center">{c.locations}</td>
                  <td className="px-4 py-3.5 text-gray-300 text-center">{c.screens}</td>
                  <td className="px-4 py-3.5 text-gray-300 text-center">{c.devices}</td>
                  <td className="px-4 py-3.5 text-gray-500 text-xs">{c.created}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded-lg text-gray-500 hover:text-brand-400 hover:bg-brand-500/10 transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-10">No companies found</p>
          )}
        </div>
      </Card>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Company"
        footer={<><Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button><Button onClick={handleAdd}>Create</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label="Company Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} required />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
          <Input label="Address" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
        </div>
      </Modal>
    </PageWrapper>
  )
}
