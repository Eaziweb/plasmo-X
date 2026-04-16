import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import '../../styles/pharmacist.css';

export default function PharmacistSettings() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [shop, setShop] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShop();
  }, []);

  const fetchShop = async () => {
    try {
      const res = await api.get('/shops/my');
      setShop(res.data);
      setFormData(res.data);
    } catch (err) {
      console.error('Error fetching shop:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put('/shops/my', formData);
      setShop(formData);
      setEditing(false);
    } catch (err) {
      console.error('Error updating shop:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    setAuth(null);
    navigate('/');
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="page pharmacist-page">
      <header className="page-header">
        <button onClick={() => navigate('/pharmacist/home')} className="back-btn">← Back</button>
        <h1>Settings</h1>
      </header>

      <div className="settings-container">
        <div className="settings-card">
          <h2>Pharmacy Information</h2>

          {!editing ? (
            <div className="info-display">
              <div className="info-row">
                <label>Pharmacy Name</label>
                <span>{shop?.name}</span>
              </div>
              <div className="info-row">
                <label>Address</label>
                <span>{shop?.address}</span>
              </div>
              <div className="info-row">
                <label>Opening Hours</label>
                <span>{shop?.openingHours || 'Not set'}</span>
              </div>
              <div className="info-row">
                <label>Price Range</label>
                <span>{shop?.priceRange || 'Not set'}</span>
              </div>
              <button className="btn-edit" onClick={() => setEditing(true)}>
                Edit Information
              </button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="edit-form">
              <div className="form-group">
                <label>Pharmacy Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  value={formData.address || ''}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Opening Hours</label>
                <input
                  type="text"
                  placeholder="e.g., 8am-10pm"
                  value={formData.openingHours || ''}
                  onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Price Range</label>
                <input
                  type="text"
                  placeholder="e.g., ₦1,200-₦3,500"
                  value={formData.priceRange || ''}
                  onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-save">Save Changes</button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => {
                    setEditing(false);
                    setFormData(shop);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="settings-card">
          <h2>Account</h2>
          <div className="account-info">
            <p>Account Type: <strong>Pharmacist</strong></p>
            <p>Verification Status: <strong>✓ Verified</strong></p>
            <p>Rating: <strong>{shop?.rating || 0} / 5</strong></p>
          </div>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </div>
  );
}
