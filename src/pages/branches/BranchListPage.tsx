import React, { useState } from 'react'
import { GitBranch, Search, Monitor, Clock } from 'lucide-react'
import { branches, getRelativeTime } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { StatusBadge } from '../../components/data-display/StatusBadge'
import { Badge } from '../../components/ui/Badge'

const INSTALL_COLOR: Record<string, any> = {
  COMPLETE: 'green', IN_PROGRESS: 'yellow', PENDING: 'orange', FAILED: 'red',
}

export const BranchListPage: React.FC = () => {
  const [search, setSearch] = useState('')

  const filtered = branches.filter((b) =>
    b.location_name.toLowerCase().includes(search.toLowerCase()) ||
    b.uuid.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PageWrapper title="Branches" subtitle={`${branches.length} branch locations`}>
      <Card>
        <div className="p-4 border-b border-dark-500/40">
          <Input placeholder="Search branches…" value={search} onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['Branch ID', 'Location', 'Status', 'Installation', 'Screens', 'Last Seen'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.uuid} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-teal-500/15 flex items-center justify-center">
                        <GitBranch className="w-3.5 h-3.5 text-teal-400" />
                      </div>
                      <span className="font-mono text-xs text-gray-400">{b.uuid}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-gray-200">{b.location_name}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={b.status} /></td>
                  <td className="px-4 py-3.5">
                    <Badge color={INSTALL_COLOR[b.installation_status] || 'gray'}>
                      {b.installation_status.replace('_', ' ')}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-gray-300">
                      <Monitor className="w-3.5 h-3.5 text-gray-500" />
                      {b.screens}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                      <Clock className="w-3.5 h-3.5" />
                      {getRelativeTime(b.last_seen)}
                    </div>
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
