import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';

// Common Components
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { DemoAccountBanner } from './components/common/DemoAccountBanner';

// Public Pages
import { Home } from './pages/public/Home';
import { DeviceCatalog } from './pages/public/DeviceCatalog';
import { Login } from './pages/public/Login';
import { Register } from './pages/public/Register';

// Resident Pages
import { ResidentDashboard } from './pages/resident/ResidentDashboard';
import { DeviceConfigurator } from './pages/resident/DeviceConfigurator';
import { EnergyAnalytics } from './pages/resident/EnergyAnalytics';
import { GuestInvitePanel } from './pages/resident/GuestInvitePanel';
import { SubscriptionCheckout } from './pages/resident/SubscriptionCheckout';

// Guest Pages
import { GuestDashboard } from './pages/guest/GuestDashboard';
import { MyAccessKey } from './pages/guest/MyAccessKey';
import { UsageLogs } from './pages/guest/UsageLogs';
import { AccessProfile } from './pages/guest/AccessProfile';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { GlobalDeviceRegistry } from './pages/admin/GlobalDeviceRegistry';
import { AuditLogsPage } from './pages/admin/AuditLogsPage';

// Protected Route Guard
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div style={{ color: '#fff', padding: '40px', textAlign: 'center' }}>Loading application...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to proper role dashboard if unauthorized
    if (user.role === 'Admin') return <Navigate to="/admin" replace />;
    if (user.role === 'Guest') return <Navigate to="/guest" replace />;
    return <Navigate to="/resident" replace />;
  }

  return children;
};

export function AppContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <DemoAccountBanner />
      <Navbar />
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<DeviceCatalog />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Resident Protected Routes */}
            <Route path="/resident" element={
              <ProtectedRoute allowedRoles={['Resident']}>
                <ResidentDashboard />
              </ProtectedRoute>
            } />
            <Route path="/resident/devices" element={
              <ProtectedRoute allowedRoles={['Resident']}>
                <DeviceConfigurator />
              </ProtectedRoute>
            } />
            <Route path="/resident/energy" element={
              <ProtectedRoute allowedRoles={['Resident']}>
                <EnergyAnalytics />
              </ProtectedRoute>
            } />
            <Route path="/resident/guest-invite" element={
              <ProtectedRoute allowedRoles={['Resident']}>
                <GuestInvitePanel />
              </ProtectedRoute>
            } />
            <Route path="/resident/subscriptions" element={
              <ProtectedRoute allowedRoles={['Resident']}>
                <SubscriptionCheckout />
              </ProtectedRoute>
            } />

            {/* Guest Protected Routes */}
            <Route path="/guest" element={
              <ProtectedRoute allowedRoles={['Guest']}>
                <GuestDashboard />
              </ProtectedRoute>
            } />
            <Route path="/guest/my-key" element={
              <ProtectedRoute allowedRoles={['Guest']}>
                <MyAccessKey />
              </ProtectedRoute>
            } />
            <Route path="/guest/logs" element={
              <ProtectedRoute allowedRoles={['Guest']}>
                <UsageLogs />
              </ProtectedRoute>
            } />
            <Route path="/guest/profile" element={
              <ProtectedRoute allowedRoles={['Guest']}>
                <AccessProfile />
              </ProtectedRoute>
            } />

            {/* Admin Protected Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/registries" element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <GlobalDeviceRegistry />
              </ProtectedRoute>
            } />
            <Route path="/admin/audits" element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <AuditLogsPage />
              </ProtectedRoute>
            } />

            {/* Catch All Redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <Router>
          <AppContent />
        </Router>
      </SocketProvider>
    </AuthProvider>
  );
}
