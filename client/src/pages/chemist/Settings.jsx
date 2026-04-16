import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/chemist.css';


export default function ChemistSettings() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [shop, setShop] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchShop();
  }, []);

  const fetchShop = async () => {
    try {
      const res = await api.get('/shops/my');
      setShop(res.data);
      setFormData(res.data);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put('/shops/my', formData);
      setShop(formData);
      setEditing(false);
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    setAuth(null);
    navigate('/');
  };

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <button onClick={() => navigate('/chemist/home')} className="back-btn-large">←</button>
        <h1 className="chemist-title">Settings</h1>
      </header>

      <div className="chemist-main">
        <div className="chemist-form">
          {!editing ? (
            <>
              <div className="info-box">
                <div className="info-label">Shop Name</div>
                <div className="info-value">{shop?.name}</div>
              </div>

              <div className="info-box">
                <div className="info-label">Address</div>
                <div className="info-value">{shop?.address}</div>
              </div>

              <div className="info-box">
                <div className="info-label">Hours</div>
                <div className="info-value">{shop?.openingHours || 'Not set'}</div>
              </div>

              <button onClick={() => setEditing(true)} className="big-btn primary">
                ✏️ Edit Info
              </button>
            </>
          ) : (
            <>
              <div className="form-group-simple">
                <label>Shop Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group-simple">
                <label>Address</label>
                <input
                  type="text"
                  value={formData.address || ''}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="form-group-simple">
                <label>Opening Hours</label>
                <input
                  type="text"
                  placeholder="e.g., 8am-9pm"
                  value={formData.openingHours || ''}
                  onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                />
              </div>

              <button onClick={handleSave} className="big-btn primary">
                ✓ Save Changes
              </button>
              <button 
                onClick={() => {
                  setEditing(false);
                  setFormData(shop);
                }} 
                className="big-btn-secondary"
              >
                Cancel
              </button>
            </>
          )}

          <button onClick={handleLogout} className="big-btn-danger">
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}
