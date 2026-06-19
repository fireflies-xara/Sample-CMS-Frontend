import React, { useState } from 'react'
import { Plus, Megaphone, Calendar, Monitor, Image } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { campaigns as mockCampaigns } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { StatusBadge } from '../../components/data-display/StatusBadge'

const STATUS_COLOR: Record<string, any> = {
  ACTIVE: 'green', SCHEDULED: 'blue', DRAFT: 'gray', PAUSED: 'yellow', COMPLETED: 'purple', ARCHIVED: 'gray'
}
const STATUS_TABS = ['ALL', 'DRAFT', 'SCHEDULED', 'ACTIVE', 'PAUSED', 'COMPLETED']

export const CampaignListPage: React.FC = () => {
  const navigate = useNavigate()
  const [tab, setTab] = useState('ALL')

  const filtered = mockCampaigns.filter((c) => tab === 'ALL' || c.status === tab)

  return (
    <PageWrapper
      title="Campaigns"
      subtitle={`${mockCampaigns.length} campaigns`}
      action={<Link to="/campaigns/new"><Button leftIcon={<Plus className="w-4 h-4" />}>New Campaign</Button></Link>}
    >
      {/* Status tabs */}
      <div className="flex gap-1 bg-dark-700 rounded-xl p-1 border border-dark-500/50 overflow-x-auto flex-shrink-0">
        {STATUS_TABS.map((t) => {
          const count = t === 'ALL' ? mockCampaigns.length : mockCampaigns.filter((c) => c.status === t).length
          return (
            <button key={t} onClick={() => setTab(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 ${
                tab === t ? 'bg-brand-500/20 text-brand-400' : 'text-gray-400 hover:text-gray-200'
              }`}>
              {t.charAt(0) + t.slice(1).toLowerCase()}
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${tab === t ? 'bg-brand-500/30' : 'bg-dark-500'}`}>{count}</span>
            </button>
          )
        })}
      </div>

      {/* Campaign cards */}
      <div className="flex flex-col gap-3">
        {filtered.map((c) => (
          <div key={c.uuid} className="bg-dark-700 border border-dark-500/60 rounded-xl p-5 hover:border-brand-500/30 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-brand-500/15 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Megaphone className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-200">{c.name}</h3>
                    <Badge color={STATUS_COLOR[c.status]} size="sm" dot>{c.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">{c.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {c.start_date ? `${c.start_date} → ${c.end_date}` : 'Dates not set'}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5" />{c.screens_assigned} screens
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Image className="w-3.5 h-3.5" />{c.content_items.length} items
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link to={`/campaigns/${c.uuid}/builder`}>
                  <Button variant="secondary" size="sm">Builder</Button>
                </Link>
                <Link to={`/campaigns/${c.uuid}/assign`}>
                  <Button variant="outline" size="sm">Assign</Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">No campaigns found</div>
        )}
      </div>
    </PageWrapper>
  )
}
