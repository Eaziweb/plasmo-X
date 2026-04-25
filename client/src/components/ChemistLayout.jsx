import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home,
  Package,
  BarChart3,
  Settings,
  LogOut,
  MapPin,
  Star,
  Users
} from 'lucide-react';
import './ChemistLayout.css';

const DEMO_CHEMISTS = [
  {
    id: 1,
    name: 'Osun Pharmacy',
    location: 'Osun State',
    address: '123 Main Street, Osogbo',
    rating: 4.7,
    customers: 156,
    weekViewCount: 892,
    newCustomers: 34,
    revenue: 285000,
    totalVisits: 524,
    icon: '💊'
  },
  {
    id: 2,
    name: 'Lagos Health Center',
    location: 'Lagos State',
    address: '456 Victoria Island',
    rating: 4.9,
    customers: 243,
    weekViewCount: 1240,
    newCustomers: 52,
    revenue: 425000,
    totalVisits: 876,
    icon: '🏥'
  },
  {
    id: 3,
    name: 'Abuja Medical Pharmacy',
    location: 'FCT Abuja',
    address: '789 Garki District',
    rating: 4.6,
    customers: 128,
    weekViewCount: 654,
    newCustomers: 28,
    revenue: 195000,
    totalVisits: 412,
    icon: '⚕️'
  },
  {
    id: 4,
    name: 'Kano Wellness Store',
    location: 'Kano State',
    address: '321 Zaria Road',
    rating: 4.8,
    customers: 187,
    weekViewCount: 945,
    newCustomers: 41,
    revenue: 345000,
    totalVisits: 623,
    icon: '🌿'
  },
  {
    id: 5,
    name: 'Port Harcourt Clinic',
    location: 'Rivers State',
    address: '654 Woji District',
    rating: 4.5,
    customers: 142,
    weekViewCount: 712,
    newCustomers: 32,
    revenue: 267000,
    totalVisits: 489,
    icon: '🔬'
  }
];

export default function ChemistLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [currentChemist, setCurrentChemist] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const storedChemist = localStorage.getItem('currentChemist');
    if (storedChemist) {
      setCurrentChemist(JSON.parse(storedChemist));
    } else {
      const randomChemist = DEMO_CHEMISTS[Math.floor(Math.random() * DEMO_CHEMISTS.length)];
      setCurrentChemist(randomChemist);
      localStorage.setItem('currentChemist', JSON.stringify(randomChemist));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentChemist');
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/chemist/home', label: 'Home', icon: Home },
    { path: '/chemist/stock', label: 'Stock', icon: Package },
    { path: '/chemist/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/chemist/settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="chemist-layout">
      <main className="chemist-content">
        <Outlet context={{ currentChemist }} />
      </main>

      <nav className="chemist-navbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path);
                setIsMenuOpen(false);
              }}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              title={item.label}
            >
              <Icon size={24} />
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}

        <button
          onClick={handleLogout}
          className="nav-item logout"
          title="Logout"
        >
          <LogOut size={24} />
          <span className="nav-label">Logout</span>
        </button>
      </nav>

      {currentChemist && (
        <div className="chemist-info-floating">
          <div className="info-content">
            <span className="info-icon">{currentChemist.icon}</span>
            <div className="info-text">
              <div className="info-name">{currentChemist.name}</div>
              <div className="info-location">
                <MapPin size={12} />
                {currentChemist.location}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
