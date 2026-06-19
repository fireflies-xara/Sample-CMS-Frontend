import React, { useState } from 'react'
import { Plus, Search, MapPin, Edit2, Trash2 } from 'lucide-react'
import { locations as mockLocations } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { StatusBadge } from '../../components/data-display/StatusBadge'

export const LocationListPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [data, setData] = useState(mockLocations)
  const [form, setForm] = useState({ name: '', city: '', state: '', country: 'USA', pincode: '', phone: '', address: '' })

  const set = (k: keyof typeof form) => (v: string) => setForm((p) => ({ ...p, [k]: v }))

  const filtered = data.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!form.name || !form.city) return
    setData((p) => [
      ...p,
      {
        ...form,
        uuid: `LOC-00${p.length + 1}`,
        company_uuid: 'COM-001',
        status: 'ACTIVE' as const,
      },
    ])
    setForm({ name: '', city: '', state: '', country: 'USA', pincode: '', phone: '', address: '' })
    setShowModal(false)
  }

  return (
    <PageWrapper
      title="Locations"
      subtitle={`${data.length} physical locations`}
      action={
        <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>
          Add Location
        </Button>
      }
    >
      <Card>
        <div className="p-4 border-b border-dark-500/40">
          <Input
            placeholder="Search locations…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['Location', 'City', 'State', 'Country', 'Phone', 'Status', 'Actions'].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr
                  key={l.uuid}
                  className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-teal-500/15 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-teal-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{l.name}</p>
                        <p className="text-xs text-gray-500">{l.uuid}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-300">{l.city}</td>
                  <td className="px-4 py-3.5 text-gray-400">{l.state}</td>
                  <td className="px-4 py-3.5 text-gray-400">{l.country}</td>
                  <td className="px-4 py-3.5 text-gray-400 text-xs">{l.phone}</td>
                  <td className="px-4 py-3.5">
                    <StatusBadge status={l.status} />
                  </td>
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
            <p className="text-center text-gray-500 py-10">No locations found</p>
          )}
        </div>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add Location"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Create</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Input label="Location Name" value={form.name} onChange={(e) => set('name')(e.target.value)} required />
          <Input label="Address" value={form.address} onChange={(e) => set('address')(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="City" value={form.city} onChange={(e) => set('city')(e.target.value)} required />
            <Input label="State" value={form.state} onChange={(e) => set('state')(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Country" value={form.country} onChange={(e) => set('country')(e.target.value)} />
            <Input label="Pincode" value={form.pincode} onChange={(e) => set('pincode')(e.target.value)} />
          </div>
          <Input label="Phone" value={form.phone} onChange={(e) => set('phone')(e.target.value)} />
        </div>
      </Modal>
    </PageWrapper>
  )
}
