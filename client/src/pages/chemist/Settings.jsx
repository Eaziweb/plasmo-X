import React, { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Edit2, Save, X, LogOut, CreditCard, Check, AlertCircle } from 'lucide-react';
import api from '../../utils/api';
import PaymentModal from '../../components/PaymentModal';
import './Chemist.css';

export default function ChemistSettings() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { currentChemist } = useOutletContext() || {};
  const [shop, setShop] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);

  useEffect(() => {
    fetchShop();
    fetchSubscriptionStatus();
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

  const fetchSubscriptionStatus = async () => {
    try {
      const res = await api.get('/payments/subscription-status');
      setSubscriptionStatus(res.data);
    } catch (err) {
      console.error('Error fetching subscription:', err);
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
    localStorage.removeItem('currentChemist');
    logout();
    navigate('/');
  };

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <button onClick={() => navigate('/chemist/home')} className="back-btn-large">
          <ArrowLeft size={24} />
        </button>
        <h1 className="chemist-title">Settings</h1>
      </header>

      <div className="chemist-main">
        <div className="chemist-form">
          {currentChemist && !editing && (
            <div className="profile-card">
              <div className="profile-icon">{currentChemist.icon}</div>
              <h2>{currentChemist.name}</h2>
              <p className="profile-location">{currentChemist.address}</p>
            </div>
          )}

          {!editing ? (
            <>
              <div className="info-box">
                <div className="info-label">Shop Name</div>
                <div className="info-value">{currentChemist?.name || 'Not set'}</div>
              </div>

              <div className="info-box">
                <div className="info-label">Location</div>
                <div className="info-value">{currentChemist?.location || 'Not set'}</div>
              </div>

              <div className="info-box">
                <div className="info-label">Address</div>
                <div className="info-value">{currentChemist?.address || 'Not set'}</div>
              </div>

              <button onClick={() => setEditing(true)} className="big-btn primary">
                <Edit2 size={20} style={{ marginRight: '8px' }} />
                Edit Info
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
                <Save size={20} style={{ marginRight: '8px' }} />
                Save Changes
              </button>
              <button 
                onClick={() => {
                  setEditing(false);
                  setFormData(shop || {});
                }} 
                className="big-btn-secondary"
              >
                <X size={20} style={{ marginRight: '8px' }} />
                Cancel
              </button>
            </>
          )}

          <div className="subscription-card">
            <div className="sub-header">
              <CreditCard size={20} />
              <h3>Subscription Plan</h3>
            </div>
            
            <div className="sub-status">
              {subscriptionStatus?.isActive ? (
                <>
                  <Check size={24} color="#10b981" />
                  <div>
                    <p className="sub-active">Active Plan</p>
                    <p className="sub-price">₦1,500 per month</p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle size={24} color="#ef4444" />
                  <div>
                    <p className="sub-inactive">No Active Plan</p>
                    <p className="sub-desc">Activate to enjoy full features</p>
                  </div>
                </>
              )}
            </div>

            {subscriptionStatus?.nextBillingDate && (
              <p className="sub-date">Next billing: {new Date(subscriptionStatus.nextBillingDate).toLocaleDateString()}</p>
            )}

            <button 
              onClick={() => setShowPaymentModal(true)}
              className="big-btn primary"
            >
              <CreditCard size={20} style={{ marginRight: '8px' }} />
              {subscriptionStatus?.isActive ? 'Renew Subscription' : 'Activate Subscription'}
            </button>
          </div>

          <button onClick={handleLogout} className="big-btn-danger">
            <LogOut size={20} style={{ marginRight: '8px' }} />
            Logout
          </button>
        </div>
      </div>

      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        userRole="chemist"
        amount={1500}
        planName="Basic Chemist Plan"
        onSuccess={() => {
          setShowPaymentModal(false);
          fetchSubscriptionStatus();
        }}
      />
    </div>
  );
}
