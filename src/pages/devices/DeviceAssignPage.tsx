import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CheckCircle, Cpu, Monitor, ChevronRight } from 'lucide-react'
import { devices, screens, branches, locations } from '../../data/mock'
import { PageWrapper } from '../../layouts/PageWrapper'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'

export const DeviceAssignPage: React.FC = () => {
  const { uuid } = useParams()
  const navigate = useNavigate()
  const device = devices.find((d) => d.uuid === uuid) || devices[8]

  const [selectedScreen, setSelectedScreen] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const availableScreens = screens.filter((s) => !s.device_uuid && s.status === 'ACTIVE')

  const handleAssign = () => {
    if (!selectedScreen) return
    setDone(true)
  }

  if (done) {
    const screen = screens.find((s) => s.uuid === selectedScreen)
    return (
      <PageWrapper title="Device Assigned">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-emerald-500/15 rounded-2xl flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Assignment Complete</h2>
          <p className="text-gray-400 mb-1"><span className="text-gray-200 font-medium">{device.hostname}</span> has been assigned to</p>
          <p className="text-brand-400 font-semibold text-lg mb-6">{screen?.name}</p>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => navigate('/devices')}>Back to Devices</Button>
            <Button onClick={() => navigate('/screens')}>View Screens</Button>
          </div>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper title="Assign Device" subtitle="Select a screen to assign this device to">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device info */}
        <Card title="Device">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-dark-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Cpu className="w-6 h-6 text-brand-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-200 text-lg">{device.hostname}</h3>
              <p className="text-sm text-gray-500 font-mono mt-0.5">{device.uuid}</p>
              <div className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
                {[
                  { label: 'MAC Address', value: device.mac_address },
                  { label: 'Machine UUID', value: device.machine_uuid.slice(0, 20) + '…' },
                  { label: 'Camera Serial', value: device.camera_serial },
                  { label: 'Status', value: device.registration_status },
                ].map((row) => (
                  <div key={row.label}>
                    <p className="text-xs text-gray-500">{row.label}</p>
                    <p className="text-gray-300 font-mono text-xs">{row.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Screen selector */}
        <Card title="Select Screen" subtitle={`${availableScreens.length} screens available`}>
          <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
            {availableScreens.length === 0 && (
              <p className="text-center text-gray-500 py-8">No unassigned screens available</p>
            )}
            {availableScreens.map((s) => (
              <button
                key={s.uuid}
                onClick={() => setSelectedScreen(s.uuid)}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                  selectedScreen === s.uuid
                    ? 'border-brand-500 bg-brand-500/10'
                    : 'border-dark-400 hover:border-dark-300 bg-dark-600/40'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${selectedScreen === s.uuid ? 'bg-brand-500/20' : 'bg-dark-500'}`}>
                  <Monitor className={`w-4 h-4 ${selectedScreen === s.uuid ? 'text-brand-400' : 'text-gray-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-200 text-sm">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.branch_name} · {s.type}</p>
                </div>
                {selectedScreen === s.uuid && <CheckCircle className="w-4 h-4 text-brand-400 flex-shrink-0" />}
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-dark-500/40 flex gap-3">
            <Button variant="secondary" onClick={() => navigate('/devices')} className="flex-1">Cancel</Button>
            <Button onClick={handleAssign} disabled={!selectedScreen} className="flex-1"
              rightIcon={<ChevronRight className="w-4 h-4" />}>
              Assign Device
            </Button>
          </div>
        </Card>
      </div>
    </PageWrapper>
  )
}
