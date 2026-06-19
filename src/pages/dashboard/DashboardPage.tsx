import React from 'react'
import { Link } from 'react-router-dom'
import {
  Building2, Monitor, Cpu, Megaphone, TrendingUp,
  Users, BarChart3, Activity, ArrowRight, Circle
} from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts'
import { useAuthStore } from '../../store/auth.store'
import { analyticsData, campaigns, screens, devices, companies } from '../../data/mock'
import { StatCard } from '../../components/data-display/StatCard'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { StatusBadge } from '../../components/data-display/StatusBadge'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Button } from '../../components/ui/Button'

const CAMPAIGN_COLORS: Record<string, string> = {
  ACTIVE: 'green', SCHEDULED: 'blue', DRAFT: 'gray', PAUSED: 'yellow', COMPLETED: 'purple'
}

// ─── Super Admin Dashboard ────────────────────────────────────────────────────
const SuperAdminDashboard: React.FC = () => {
  const { kpis, dailyTrend } = analyticsData
  return (
    <PageWrapper title="Platform Overview" subtitle="Global XARA Platform status and metrics">
      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Companies" value={kpis.totalCompanies} icon={<Building2 className="w-5 h-5" />} color="purple"
          trend="positive" trendValue="+3 this month" subtitle="vs last month" />
        <StatCard title="Active Devices" value={kpis.activeDevices} icon={<Cpu className="w-5 h-5" />} color="emerald"
          trend="positive" trendValue="+12" subtitle="online now" />
        <StatCard title="Running Campaigns" value={kpis.runningCampaigns} icon={<Megaphone className="w-5 h-5" />} color="blue"
          trend="neutral" trendValue="steady" />
        <StatCard title="Impressions Today" value={kpis.impressionsToday.toLocaleString()} icon={<BarChart3 className="w-5 h-5" />} color="orange"
          trend="positive" trendValue="+18%" subtitle="vs yesterday" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Trend chart */}
        <Card title="7-Day Impression Trend" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252a3d" />
              <XAxis dataKey="date" stroke="#4a5168" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <YAxis stroke="#4a5168" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1e2235', border: '1px solid #363d55', borderRadius: 8, color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="impressions" stroke="#6366f1" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="count" stroke="#22d3ee" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Companies overview */}
        <Card title="Companies" action={<Link to="/companies"><Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View All</Button></Link>}>
          <div className="flex flex-col gap-2">
            {companies.map((c) => (
              <div key={c.uuid} className="flex items-center justify-between p-2 rounded-lg hover:bg-dark-600 transition-colors">
                <div>
                  <p className="text-sm font-medium text-gray-200">{c.name}</p>
                  <p className="text-xs text-gray-500">{c.locations} locations · {c.devices} devices</p>
                </div>
                <StatusBadge status={c.status} size="sm" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top screens */}
      <Card title="Top Screens by Impressions" subtitle="Today">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-dark-500/60">
              {['Rank', 'Screen', 'Location', 'Total', 'Peak'].map((h) => (
                <th key={h} className="px-4 py-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {analyticsData.topScreens.map((s, i) => (
                <tr key={i} className="border-b border-dark-500/20 hover:bg-dark-600/30">
                  <td className="px-4 py-3 text-gray-400 font-mono">#{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-200">{s.screen_name}</td>
                  <td className="px-4 py-3 text-gray-400">{s.branch}</td>
                  <td className="px-4 py-3 text-brand-400 font-semibold">{s.total.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-300">{s.peak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageWrapper>
  )
}

// ─── Company Admin Dashboard ──────────────────────────────────────────────────
const CompanyAdminDashboard: React.FC = () => {
  const { kpis, hourlyToday, dailyTrend } = analyticsData
  const activeCampaigns = campaigns.filter((c) => c.status === 'ACTIVE')
  const onlineDevices = devices.filter((d) => d.registration_status === 'ACTIVE').length

  return (
    <PageWrapper title="Company Dashboard" subtitle="Retail Corp — real-time overview">
      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Active Screens" value={kpis.activeScreens} icon={<Monitor className="w-5 h-5" />} color="purple"
          trend="neutral" trendValue="stable" />
        <StatCard title="Devices Online" value={onlineDevices} icon={<Cpu className="w-5 h-5" />} color="emerald"
          trend="positive" trendValue={`${onlineDevices}/${devices.filter(d => d.company_uuid === 'COM-001').length} online`} />
        <StatCard title="Active Campaigns" value={activeCampaigns.length} icon={<Megaphone className="w-5 h-5" />} color="blue"
          trend="positive" trendValue="+1 this week" />
        <StatCard title="Impressions Today" value={kpis.impressionsToday.toLocaleString()} icon={<TrendingUp className="w-5 h-5" />} color="orange"
          trend="positive" trendValue="+18%" subtitle="vs yesterday" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Hourly chart */}
        <Card title="Today's Hourly Impressions" className="xl:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={hourlyToday}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252a3d" />
              <XAxis dataKey="hour" stroke="#4a5168" tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <YAxis stroke="#4a5168" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1e2235', border: '1px solid #363d55', borderRadius: 8, color: '#e2e8f0' }} />
              <Bar dataKey="count" fill="#6366f1" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Active campaigns */}
        <Card title="Active Campaigns" action={<Link to="/campaigns"><Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>All</Button></Link>}>
          <div className="flex flex-col gap-2">
            {activeCampaigns.map((c) => (
              <div key={c.uuid} className="p-3 rounded-lg bg-dark-600/50 border border-dark-400/30">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-gray-200 truncate">{c.name}</p>
                  <Badge color={CAMPAIGN_COLORS[c.status] as any} size="sm">{c.status}</Badge>
                </div>
                <p className="text-xs text-gray-500">{c.screens_assigned} screens · {c.content_items.length} items</p>
                <p className="text-xs text-gray-500 mt-0.5">Ends {c.end_date}</p>
              </div>
            ))}
            <Link to="/campaigns/new">
              <Button variant="outline" size="sm" className="w-full mt-1">New Campaign</Button>
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Screen health */}
        <Card title="Screen Status" action={<Link to="/screens"><Button variant="ghost" size="sm">View All</Button></Link>}>
          <div className="grid grid-cols-2 gap-2">
            {screens.slice(0, 6).map((s) => (
              <div key={s.uuid} className="flex items-center gap-2 p-2.5 rounded-lg bg-dark-600/40">
                <Circle className={`w-2.5 h-2.5 flex-shrink-0 ${s.status === 'ACTIVE' ? 'fill-emerald-400 text-emerald-400' : s.status === 'MAINTENANCE' ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-400 text-gray-400'}`} />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-200 truncate">{s.name}</p>
                  <p className="text-[10px] text-gray-500">{s.branch_name}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 7-day trend */}
        <Card title="7-Day Trend">
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252a3d" />
              <XAxis dataKey="date" stroke="#4a5168" tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <YAxis stroke="#4a5168" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1e2235', border: '1px solid #363d55', borderRadius: 8, color: '#e2e8f0' }} />
              <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </PageWrapper>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export const DashboardPage: React.FC = () => {
  const { user } = useAuthStore()
  return user?.role === 'SUPER_ADMIN' ? <SuperAdminDashboard /> : <CompanyAdminDashboard />
}
