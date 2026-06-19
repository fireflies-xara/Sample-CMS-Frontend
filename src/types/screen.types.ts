export type ScreenType = 'INDOOR' | 'OUTDOOR' | 'KIOSK' | 'WINDOW'
export type ScreenStatus = 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE'
export type Orientation = 'LANDSCAPE' | 'PORTRAIT'

export interface Screen {
  uuid: string
  branch_uuid: string
  branch_name: string
  name: string
  type: ScreenType
  orientation: Orientation
  resolution: string
  status: ScreenStatus
  device_uuid: string | null
  active_campaign: string | null
}
