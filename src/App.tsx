import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthLayout } from './layouts/AuthLayout'
import { DashboardLayout } from './layouts/DashboardLayout'
import { ProtectedRoute } from './routes/ProtectedRoute'

import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { UnauthorizedPage } from './pages/auth/UnauthorizedPage'

import { DashboardPage } from './pages/dashboard/DashboardPage'

import { CompanyListPage } from './pages/companies/CompanyListPage'
import { BranchListPage } from './pages/branches/BranchListPage'
import { ScreenListPage } from './pages/screens/ScreenListPage'
import { DeviceListPage } from './pages/devices/DeviceListPage'
import { DeviceAssignPage } from './pages/devices/DeviceAssignPage'
import { LocationListPage } from './pages/locations/LocationListPage'
import { UserListPage } from './pages/users/UserListPage'

import { ContentLibraryPage } from './pages/content/ContentLibraryPage'
import { ContentUploadPage } from './pages/content/ContentUploadPage'
import { CategoryListPage } from './pages/categories/CategoryListPage'

import { PlaylistListPage } from './pages/playlists/PlaylistListPage'
import { PlaylistDetailPage } from './pages/playlists/PlaylistDetailPage'
import { PlaylistPreviewPage } from './pages/playlists/PlaylistPreviewPage'

import { CampaignListPage } from './pages/campaigns/CampaignListPage'
import { CampaignFormPage } from './pages/campaigns/CampaignFormPage'
import { CampaignBuilderPage } from './pages/campaigns/CampaignBuilderPage'
import { CampaignAssignmentPage } from './pages/campaign-assignment/CampaignAssignmentPage'
// import { CampaignAssignPage } from './pages/campaigns/CampaignAssignPage'

import { ScheduleListPage } from './pages/schedules/ScheduleListPage'
import { AnalyticsDashboardPage } from './pages/analytics/AnalyticsDashboardPage'
import { SuperAdminPage } from './pages/admin/SuperAdminPage'

import { ToastContainer } from './components/feedback/Toast'

const App: React.FC = () => (
  <BrowserRouter>
    <ToastContainer />
    <Routes>
      {/* Auth routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
      </Route>

      {/* Protected dashboard routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Companies (Super Admin) */}
          <Route path="/companies" element={<CompanyListPage />} />

          {/* Locations */}
          <Route path="/locations" element={<LocationListPage />} />

          {/* Branches */}
          <Route path="/branches" element={<BranchListPage />} />

          {/* Screens */}
          <Route path="/screens" element={<ScreenListPage />} />

          {/* Devices */}
          <Route path="/devices" element={<DeviceListPage />} />
          <Route path="/devices/:uuid/assign" element={<DeviceAssignPage />} />

          {/* Users */}
          <Route path="/users" element={<UserListPage />} />

          {/* Content */}
          <Route path="/content" element={<ContentLibraryPage />} />
          <Route path="/content/upload" element={<ContentUploadPage />} />
          <Route path="/categories" element={<CategoryListPage />} />

          {/* Playlists */}
          <Route path="/playlists" element={<PlaylistListPage />} />
          <Route path="/playlists/:id" element={<PlaylistDetailPage />} />
          <Route path="/playlists/:id/preview" element={<PlaylistPreviewPage />} />

          {/* Campaigns */}
          <Route path="/campaigns" element={<CampaignListPage />} />
          <Route path="/campaigns/new" element={<CampaignFormPage />} />
          <Route path="/campaigns/:uuid/builder" element={<CampaignBuilderPage />} />
          <Route path="/campaign-assignment" element={<CampaignAssignmentPage />} />
         

          {/* Schedules */}
          <Route path="/schedules" element={<ScheduleListPage />} />

          {/* Analytics */}
          <Route path="/analytics" element={<AnalyticsDashboardPage />} />

          {/* Super Admin */}
          <Route path="/admin" element={<SuperAdminPage />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  </BrowserRouter>
)

export default App
