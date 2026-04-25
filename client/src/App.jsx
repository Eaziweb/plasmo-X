import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './styles/app.css';

// Auth
import SignUpRole from './pages/auth/SignUpRole';
import SignUp from './pages/auth/SignUp';
import Login from './pages/auth/Login';

// User
import UserLayout from './components/UserLayout';
import UserHome from './pages/user/UserHome';
import UserMedications from './pages/user/UserMedications';
import UserMap from './pages/user/UserMap';
import UserSettings from './pages/user/UserSettings';
import UserLearn from './pages/user/UserLearn';

// Agent
import AgentLayout from './components/AgentLayout';
import AgentHome from './pages/agent/Home';
import AgentNotifications from './pages/agent/Notifications';
import AgentAnalytics from './pages/agent/Analytics';
import AgentPatients from './pages/agent/Patients';
import AgentSettings from './pages/agent/Settings';

// Pharmacist
import PharmacistLayout from './components/PharmacistLayout';
import PharmacistHome from './pages/pharmacist/Home';
import PharmacistInventory from './pages/pharmacist/Inventory';
import PharmacistAnalytics from './pages/pharmacist/Analytics';
import PharmacistSettings from './pages/pharmacist/Settings';

// Chemist
import ChemistHome from './pages/chemist/Home';
import ChemistStock from './pages/chemist/Stock';
import ChemistAnalytics from './pages/chemist/Analytics';
import ChemistSettings from './pages/chemist/Settings';

// Payment
import PaymentVerify from './pages/payment/PaymentVerify';
import Pricing from './pages/payment/Pricing';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';

const AppContent = () => {
  const { user, isAuthenticated, loading } = useAuth();

  // Loading State
  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', gap: '12px' }}>
      <div style={{ fontSize: '28px', fontWeight: 900, letterSpacing: '4px', color: '#c0392b' }}>PLASMO</div>
      <div style={{ width: '30px', height: '30px', border: '3px solid #f0f0f0', borderTopColor: '#c0392b', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  // Unauthenticated State (Goes straight to SignUpRole when newly opened)
  if (!isAuthenticated) return (
    <Routes>
      <Route path="/" element={<SignUpRole />} />
      <Route path="/signup/:role" element={<SignUp />} />
      <Route path="/login/:role" element={<Login />} />
      <Route path="/pricing" element={<Pricing />} />
      {/* Any unknown route redirects back to root (SignUpRole) */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  const role = user?.role;

  // Authenticated State
  return (
    <Routes>
      {/* Universal Authenticated Routes */}
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/payment/verify" element={<PaymentVerify />} />

      {/* USER ROUTES */}
      {role === 'user' && (
        <Route path="/user/*" element={<UserLayout />}>
          <Route path="home"        element={<UserHome />} />
          <Route path="medications" element={<UserMedications />} />
          <Route path="map"         element={<UserMap />} />
          <Route path="settings"    element={<UserSettings />} />
          <Route path="learn"       element={<UserLearn />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* PHARMACIST ROUTES */}
      {role === 'pharmacist' && (
        <Route path="/pharmacist/*" element={<PharmacistLayout />}>
          <Route path="home"      element={<PharmacistHome />} />
          <Route path="inventory" element={<PharmacistInventory />} />
          <Route path="analytics" element={<PharmacistAnalytics />} />
          <Route path="settings"  element={<PharmacistSettings />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* CHEMIST ROUTES */}
      {role === 'chemist' && (
        <Route path="/chemist/*">
          <Route path="home"      element={<ChemistHome />} />
          <Route path="stock"     element={<ChemistStock />} />
          <Route path="analytics" element={<ChemistAnalytics />} />
          <Route path="settings"  element={<ChemistSettings />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* AGENT ROUTES (Fully Integrated) */}
      {role === 'agent' && (
        <Route path="/agent/*" element={<AgentLayout />}>
          <Route path="home"          element={<AgentHome />} />
          <Route path="notifications" element={<AgentNotifications />} />
          <Route path="analytics"     element={<AgentAnalytics />} />
          <Route path="patients"      element={<AgentPatients />} />
          <Route path="settings"      element={<AgentSettings />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* ADMIN ROUTES */}
      {role === 'admin' && (
        <Route path="/admin/*" element={<AdminDashboard />} />
      )}

      {/* GLOBAL FALLBACK REDIRECT (Pushes users to their respective homeboards based on role) */}
      <Route path="*" element={
        <Navigate to={
          role === 'admin'       ? '/admin' :
          role === 'user'        ? '/user/home' :
          role === 'pharmacist'  ? '/pharmacist/home' :
          role === 'chemist'     ? '/chemist/home' :
          role === 'agent'       ? '/agent/home' :
          `/${role}`
        } replace />
      } />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;