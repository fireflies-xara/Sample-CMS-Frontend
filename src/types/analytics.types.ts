export interface DailyTrend {
  date: string
  count: number
  impressions: number
}

export interface HourlyBreakdown {
  hour: string
  count: number
}

export interface TopScreen {
  screen_name: string
  branch: string
  total: number
  peak: number
}

export interface AnalyticsKpis {
  totalCompanies: number
  activeDevices: number
  runningCampaigns: number
  impressionsToday: number
  activeScreens: number
  devicesOnline: number
}
