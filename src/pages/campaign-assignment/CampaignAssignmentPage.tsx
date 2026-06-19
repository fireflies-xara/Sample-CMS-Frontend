import React, { useState } from 'react'
import { Link2, Monitor, Megaphone, CheckCircle, Calendar, Plus, Search, X, Clock } from 'lucide-react'
import { campaigns, screens, schedules, DAY_LABELS } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'

const STATUS_COLOR: Record<string, any> = {
  ACTIVE: 'green', SCHEDULED: 'blue', DRAFT: 'gray', PAUSED: 'yellow', COMPLETED: 'purple',
}

export const CampaignAssignmentPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [showAssign, setShowAssign] = useState(false)
  const [assignForm, setAssignForm] = useState({
    campaign: '',
    screen: '',
    startDate: '',
    endDate: '',
    startTime: '08:00',
    endTime: '22:00',
    priority: '1',
  })
  const [assignments, setAssignments] = useState(schedules)
  const [successMsg, setSuccessMsg] = useState('')

  const activeCampaigns = campaigns.filter((c) => ['ACTIVE', 'SCHEDULED', 'DRAFT'].includes(c.status))
  const availableScreens = screens.filter((s) => s.status === 'ACTIVE')

  const filtered = assignments.filter((a) =>
    a.campaign_name.toLowerCase().includes(search.toLowerCase()) ||
    a.screen_name.toLowerCase().includes(search.toLowerCase())
  )

  const handleAssign = () => {
    if (!assignForm.campaign || !assignForm.screen || !assignForm.startDate || !assignForm.endDate) return
    const campaign = campaigns.find((c) => c.uuid === assignForm.campaign)
    const screen = screens.find((s) => s.uuid === assignForm.screen)
    if (!campaign || !screen) return

    const newAssignment = {
      uuid: `SCH-${Date.now()}`,
      screen_uuid: screen.uuid,
      screen_name: screen.name,
      campaign_uuid: campaign.uuid,
      campaign_name: campaign.name,
      start_date: assignForm.startDate,
      end_date: assignForm.endDate,
      start_time: assignForm.startTime,
      end_time: assignForm.endTime,
      days_of_week: [0, 1, 2, 3, 4, 5, 6],
      priority: parseInt(assignForm.priority),
      status: 'ACTIVE' as const,
    }

    setAssignments((prev) => [newAssignment, ...prev])
    setShowAssign(false)
    setAssignForm({ campaign: '', screen: '', startDate: '', endDate: '', startTime: '08:00', endTime: '22:00', priority: '1' })
    setSuccessMsg(`"${campaign.name}" assigned to "${screen.name}" successfully`)
    setTimeout(() => setSuccessMsg(''), 4000)
  }

  const handleRemove = (uuid: string) => {
    setAssignments((prev) => prev.filter((a) => a.uuid !== uuid))
  }

  return (
    <PageWrapper
      title="Campaign Assignment"
      subtitle="Assign campaigns to screens with scheduling rules"
      action={
        <Button leftIcon={<Plus className="w-4 h-4" />} onClick={() => setShowAssign(true)}>
          Assign Campaign
        </Button>
      }
    >
      {/* Success Banner */}
      {successMsg && (
        <div className="mb-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <p className="text-sm text-emerald-400 flex-1">{successMsg}</p>
          <button onClick={() => setSuccessMsg('')} className="text-emerald-400/60 hover:text-emerald-400">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-dark-700 border border-dark-500/60 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-brand-500/20"><Link2 className="w-5 h-5 text-brand-400" /></div>
          <div>
            <p className="text-2xl font-bold text-white">{assignments.length}</p>
            <p className="text-xs text-gray-500">Active Assignments</p>
          </div>
        </div>
        <div className="bg-dark-700 border border-dark-500/60 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/20"><Monitor className="w-5 h-5 text-emerald-400" /></div>
          <div>
            <p className="text-2xl font-bold text-white">{new Set(assignments.map((a) => a.screen_uuid)).size}</p>
            <p className="text-xs text-gray-500">Screens with Campaigns</p>
          </div>
        </div>
        <div className="bg-dark-700 border border-dark-500/60 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/20"><Megaphone className="w-5 h-5 text-blue-400" /></div>
          <div>
            <p className="text-2xl font-bold text-white">{new Set(assignments.map((a) => a.campaign_uuid)).size}</p>
            <p className="text-xs text-gray-500">Campaigns Assigned</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <Input
          placeholder="Search by campaign or screen name…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          leftIcon={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Assignment Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500/60">
                {['Campaign', 'Screen', 'Date Range', 'Time Window', 'Days', 'Priority', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.uuid} className="border-b border-dark-500/20 hover:bg-dark-600/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <Megaphone className="w-3.5 h-3.5 text-brand-400" />
                      <span className="font-medium text-gray-200">{a.campaign_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <Monitor className="w-3.5 h-3.5 text-gray-500" />
                      <span className="text-gray-300">{a.screen_name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-400">
                    {a.start_date} → {a.end_date}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {a.start_time || '00:00'} – {a.end_time || '24:00'}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-0.5">
                      {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                        <span
                          key={d}
                          className={`w-5 h-5 rounded text-[9px] flex items-center justify-center font-medium ${
                            a.days_of_week.includes(d)
                              ? 'bg-brand-500/20 text-brand-400'
                              : 'bg-dark-600 text-gray-600'
                          }`}
                        >
                          {DAY_LABELS[d][0]}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-dark-600 text-gray-300">
                      P{a.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge color={STATUS_COLOR[a.status] || 'gray'} size="sm" dot>{a.status}</Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() => handleRemove(a.uuid)}
                      className="text-gray-500 hover:text-red-400 transition-colors p-1 rounded hover:bg-red-500/10"
                      title="Remove assignment"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-gray-500">
                    No assignments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Assign Modal */}
      <Modal isOpen={showAssign} onClose={() => setShowAssign(false)} title="Assign Campaign to Screen" size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowAssign(false)}>Cancel</Button>
            <Button onClick={handleAssign} leftIcon={<Link2 className="w-4 h-4" />}>Assign</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Select
            label="Campaign"
            value={assignForm.campaign}
            onChange={(v) => setAssignForm((p) => ({ ...p, campaign: v }))}
            placeholder="Select a campaign"
            options={activeCampaigns.map((c) => ({ value: c.uuid, label: `${c.name} (${c.status})` }))}
            required
          />
          <Select
            label="Screen"
            value={assignForm.screen}
            onChange={(v) => setAssignForm((p) => ({ ...p, screen: v }))}
            placeholder="Select a screen"
            options={availableScreens.map((s) => ({ value: s.uuid, label: `${s.name} — ${s.branch_name}` }))}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Start Date"
              type="date"
              value={assignForm.startDate}
              onChange={(e) => setAssignForm((p) => ({ ...p, startDate: e.target.value }))}
              required
            />
            <Input
              label="End Date"
              type="date"
              value={assignForm.endDate}
              onChange={(e) => setAssignForm((p) => ({ ...p, endDate: e.target.value }))}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Start Time"
              type="time"
              value={assignForm.startTime}
              onChange={(e) => setAssignForm((p) => ({ ...p, startTime: e.target.value }))}
            />
            <Input
              label="End Time"
              type="time"
              value={assignForm.endTime}
              onChange={(e) => setAssignForm((p) => ({ ...p, endTime: e.target.value }))}
            />
          </div>
          <Select
            label="Priority"
            value={assignForm.priority}
            onChange={(v) => setAssignForm((p) => ({ ...p, priority: v }))}
            options={[
              { value: '1', label: 'Priority 1 (Highest)' },
              { value: '2', label: 'Priority 2' },
              { value: '3', label: 'Priority 3' },
              { value: '4', label: 'Priority 4' },
              { value: '5', label: 'Priority 5 (Lowest)' },
            ]}
          />
        </div>
      </Modal>
    </PageWrapper>
  )
}
