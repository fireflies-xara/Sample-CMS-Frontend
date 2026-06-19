import React, { useState } from 'react'
import { Plus, Search, Monitor, LayoutGrid, List, Circle, Edit2 } from 'lucide-react'
import { screens as mockScreens } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { StatusBadge } from '../../components/data-display/StatusBadge'

const TYPE_COLOR: Record<string, any> = { INDOOR: 'blue', OUTDOOR: 'orange', KIOSK: 'purple', WINDOW: 'teal' }

export const ScreenListPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [showModal, setShowModal] = useState(false)
  const [data, setData] = useState(mockScreens)
  const [form, setForm] = useState({ name: '', type: 'INDOOR', orientation: 'LANDSCAPE' })

  const filtered = data.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.branch_name.toLowerCase().includes(search.toLowerCase())
  )

  const handleAdd = () => {
    if (!form.name) return
    setData((p) => [...p, {
      uuid: `SCR-0${p.length + 11}`, branch_uuid: 'FCT-A1B2C3D4', branch_name: 'Downtown Store',
      name: form.name, type: form.type as any, orientation: form.orientation as any,
      resolution: '1920x1080', status: 'ACTIVE', device_uuid: null, active_campaign: null,
    }])
    setShowModal(false)
    setForm({ name: '', type: 'INDOOR', orientation: 'LANDSCAPE' })
  }

  return (
    <PageWrapper
      title="Screens"
      subtitle={`${data.length} screens across all branches`}
      action={
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border border-dark-400 overflow-hidden">
            <button onClick={() => setView('grid')} className={`p-2 ${view === 'grid' ? 'bg-brand-500/20 text-brand-400' : 'text-gray-400 hover:text-white'}`}><LayoutGrid className="w-4 h-4" /></button>
            <button onClick={() => setView('list')} className={`p-2 ${view === 'list' ? 'bg-brand-500/20 text-brand-400' : 'text-gray-400 hover:text-white'}`}><List className="w-4 h-4" /></button>
          </div>
          <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowModal(true)}>Add Screen</Button>
        </div>
      }
    >
      <div className="mb-4">
        <Input placeholder="Search screens…" value={search} onChange={(e) => setSearch(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />} />
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {filtered.map((s) => (
            <div key={s.uuid} className="bg-dark-700 border border-dark-500/60 rounded-xl p-4 hover:border-brand-500/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-dark-600 rounded-xl flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-brand-400" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Circle className={`w-2 h-2 ${s.status === 'ACTIVE' ? 'fill-emerald-400 text-emerald-400' : s.status === 'MAINTENANCE' ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-400 text-gray-400'}`} />
                  <span className="text-xs text-gray-500">{s.status}</span>
                </div>
              </div>
              <h3 className="font-semibold text-gray-200 mb-0.5">{s.name}</h3>
              <p className="text-xs text-gray-500 mb-3">{s.branch_name}</p>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge color={TYPE_COLOR[s.type] || 'gray'} size="sm">{s.type}</Badge>
                <Badge color="gray" size="sm">{s.orientation}</Badge>
                {s.device_uuid ? <Badge color="green" size="sm" dot>Device</Badge> : <Badge color="red" size="sm" dot>No Device</Badge>}
              </div>
              {s.active_campaign && (
                <p className="text-xs text-brand-400 mt-2 truncate">▶ {s.active_campaign}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-dark-500/60">
                {['Screen', 'Branch', 'Type', 'Status', 'Device', 'Campaign'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.uuid} className="border-b border-dark-500/20 hover:bg-dark-600/30">
                    <td className="px-4 py-3.5 font-medium text-gray-200">{s.name}</td>
                    <td className="px-4 py-3.5 text-gray-400">{s.branch_name}</td>
                    <td className="px-4 py-3.5"><Badge color={TYPE_COLOR[s.type] || 'gray'} size="sm">{s.type}</Badge></td>
                    <td className="px-4 py-3.5"><StatusBadge status={s.status} /></td>
                    <td className="px-4 py-3.5">{s.device_uuid ? <Badge color="green" size="sm" dot>Assigned</Badge> : <Badge color="gray" size="sm">Unassigned</Badge>}</td>
                    <td className="px-4 py-3.5 text-xs text-brand-400">{s.active_campaign || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Screen"
        footer={<><Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button><Button onClick={handleAdd}>Create</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label="Screen Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
          <Select label="Type" value={form.type} onChange={(v) => setForm((p) => ({ ...p, type: v }))}
            options={[{ value: 'INDOOR', label: 'Indoor' }, { value: 'OUTDOOR', label: 'Outdoor' }, { value: 'KIOSK', label: 'Kiosk' }, { value: 'WINDOW', label: 'Window' }]} />
          <Select label="Orientation" value={form.orientation} onChange={(v) => setForm((p) => ({ ...p, orientation: v }))}
            options={[{ value: 'LANDSCAPE', label: 'Landscape' }, { value: 'PORTRAIT', label: 'Portrait' }]} />
        </div>
      </Modal>
    </PageWrapper>
  )
}
