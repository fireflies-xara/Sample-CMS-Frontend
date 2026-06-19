import React, { useState } from 'react'
import { Search, Cpu, Link as LinkIcon, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { devices, getRelativeTime } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { StatusBadge } from '../../components/data-display/StatusBadge'

const DOT: Record<string, string> = {
  ACTIVE: 'bg-emerald-400', OFFLINE: 'bg-red-400', REGISTERED: 'bg-blue-400',
  ASSIGNED: 'bg-yellow-400', DECOMMISSIONED: 'bg-gray-500',
}

export const DeviceListPage: React.FC = () => {
  const [search, setSearch] = useState('')

  const filtered = devices.filter((d) =>
    d.hostname.toLowerCase().includes(search.toLowerCase()) ||
    d.mac_address.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageWrapper title="Devices" subtitle={`${devices.length} registered devices`}>
      <Card>
        <div className="p-4 border-b border-dark-500/40">
          <Input placeholder="Search by hostname or MAC…" value={search}
            onChange={(e) => setSearch(e.target.value)} leftIcon={<Search className="w-4 h-4" />} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-dark-500/60">
              {['Device', 'MAC Address', 'Status', 'Assigned Screen', 'Last Seen', 'Actions'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.uuid} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="relative">
                        <div className="w-8 h-8 bg-dark-600 rounded-lg flex items-center justify-center">
                          <Cpu className="w-4 h-4 text-gray-400" />
                        </div>
                        <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-dark-700 ${DOT[d.registration_status] || 'bg-gray-400'}`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{d.hostname}</p>
                        <p className="text-xs text-gray-500 font-mono">{d.uuid}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-gray-400">{d.mac_address}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={d.registration_status} /></td>
                  <td className="px-4 py-3.5">
                    {d.screen_name ? (
                      <span className="text-gray-300 text-xs">{d.screen_name}</span>
                    ) : (
                      <span className="text-gray-600 text-xs">Unassigned</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <Clock className="w-3.5 h-3.5" />
                      {getRelativeTime(d.last_seen)}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <Link to={`/devices/${d.uuid}/assign`}>
                      <Button variant="outline" size="sm" leftIcon={<LinkIcon className="w-3.5 h-3.5" />}>Assign</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageWrapper>
  )
}
