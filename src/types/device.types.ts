export type DeviceStatus = 'REGISTERED' | 'ASSIGNED' | 'ACTIVE' | 'OFFLINE' | 'DECOMMISSIONED'

export interface Device {
  uuid: string
  company_uuid: string | null
  screen_uuid: string | null
  screen_name: string | null
  hostname: string
  mac_address: string
  machine_uuid: string
  camera_serial: string
  registration_status: DeviceStatus
  last_seen: string | null
}
