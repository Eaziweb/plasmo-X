import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './styles/app.css';

// Authentication Pages
import SignUpRole from './pages/auth/SignUpRole';
import SignUp from './pages/auth/SignUp';
import Login from './pages/auth/Login';

// User Pages & Layout
import UserLayout from './components/UserLayout';
import UserHome from './pages/user/UserHome';
import UserMedications from './pages/user/UserMedications';
import UserMap from './pages/user/UserMap';
import UserSettings from './pages/user/UserSettings';
import UserLearn from './pages/user/UserLearn';

// Pharmacist Pages
import PharmacistHome from './pages/pharmacist/Home';
import PharmacistInventory from './pages/pharmacist/Inventory';
import PharmacistAnalytics from './pages/pharmacist/Analytics';
import PharmacistSettings from './pages/pharmacist/Settings';

// Chemist Pages
import ChemistHome from './pages/chemist/Home';
import ChemistStock from './pages/chemist/Stock';
import ChemistAnalytics from './pages/chemist/Analytics';
import ChemistSettings from './pages/chemist/Settings';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';

// Placeholder for future roles
const PlaceholderDashboard = ({ role }) => (
  <div className="mobile-container" style={{ padding: '40px 20px', textAlign: 'center' }}>
    <div style={{ fontSize: '48px', marginBottom: '16px' }}>🚧</div>
    <h2 style={{ color: '#1a1a1a', marginBottom: '8px' }}>
      {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard
    </h2>
    <p style={{ color: '#888', marginBottom: '24px' }}>This area is currently under construction.</p>
    <button
      onClick={() => window.location.href = '/'}
      style={{
        background: '#c0392b', color: 'white', border: 'none',
        padding: '12px 28px', borderRadius: '12px',
        fontWeight: 700, fontSize: '15px', cursor: 'pointer'
      }}
    >
      Go Home
    </button>
  </div>
);

// --- Main Routing Logic ---

const AppContent = () => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        height: '100vh', background: '#fdf8f8', flexDirection: 'column', gap: '12px'
      }}>
        <div style={{ fontSize: '28px', fontWeight: 900, letterSpacing: '4px', color: '#c0392b' }}>
          PLASMO
        </div>
        <div style={{
          width: '30px', height: '30px', border: '3px solid #f0f0f0',
          borderTopColor: '#c0392b', borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }}/>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/" element={<SignUpRole />} />
        <Route path="/signup/:role" element={<SignUp />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  const role = user?.role;

  return (
    <Routes>
      {/* USER ROUTES */}
      {role === 'user' && (
        <Route path="/user/*" element={<UserLayout />}>
          <Route path="home" element={<UserHome />} />
          <Route path="medications" element={<UserMedications />} />
          <Route path="map" element={<UserMap />} />
          <Route path="settings" element={<UserSettings />} />
          <Route path="learn" element={<UserLearn />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* PHARMACIST ROUTES */}
      {role === 'pharmacist' && (
        <Route path="/pharmacist/*">
          <Route path="home" element={<PharmacistHome />} />
          <Route path="inventory" element={<PharmacistInventory />} />
          <Route path="analytics" element={<PharmacistAnalytics />} />
          <Route path="settings" element={<PharmacistSettings />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* CHEMIST ROUTES */}
      {role === 'chemist' && (
        <Route path="/chemist/*">
          <Route path="home" element={<ChemistHome />} />
          <Route path="stock" element={<ChemistStock />} />
          <Route path="analytics" element={<ChemistAnalytics />} />
          <Route path="settings" element={<ChemistSettings />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>
      )}

      {/* ADMIN ROUTES */}
      {role === 'admin' && (
        <Route path="/admin/*" element={<AdminDashboard />} />
      )}

      {/* PLACEHOLDER ROUTES (Only for roles without defined pages yet) */}
      {role === 'agent' && (
        <Route path={`/${role}/*`} element={<PlaceholderDashboard role={role} />} />
      )}

      {/* GLOBAL REDIRECT based on role */}
      <Route
        path="*"
        element={
          <Navigate
            to={
              role === 'admin' ? '/admin' :
              role === 'user' ? '/user/home' :
              role === 'pharmacist' ? '/pharmacist/home' :
              role === 'chemist' ? '/chemist/home' :
              `/${role}` // Catch-all for agent or incomplete roles
            }
            replace
          />
        }
      />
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