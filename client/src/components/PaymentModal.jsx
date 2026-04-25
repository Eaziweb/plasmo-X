import React, { useState } from 'react';
import api from '../utils/api';
import './PaymentModal.css';

const PaymentModal = ({ isOpen, onClose, userRole, amount, planName, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const handlePayment = async () => {
    if (!email || !phone || !fullName) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Initiate Flutterwave payment
      const response = await api.post('/api/payments/flutterwave', {
        amount: amount,
        email: email,
        phone: phone,
        fullName: fullName,
        planName: planName,
        userRole: userRole,
        currency: 'NGN'
      });

      if (response.data.data.link) {
        // Redirect to Flutterwave payment page
        window.location.href = response.data.data.link;
      } else {
        setError('Failed to initiate payment');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment initialization failed');
      console.error('Payment error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal">
        <div className="payment-modal-header">
          <h2>Upgrade Subscription</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="payment-modal-body">
          <div className="plan-summary">
            <div className="plan-info">
              <h3>{planName}</h3>
              <p className="plan-amount">₦{amount.toLocaleString()}/month</p>
              <p className="plan-description">
                {userRole === 'chemist' 
                  ? 'Perfect for small chemical shops'
                  : 'Ideal for pharmacies with multiple outlets'}
              </p>
            </div>
          </div>

          <div className="payment-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="+234..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={loading}
              />
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="payment-features">
              <h4>Plan includes:</h4>
              <ul>
                <li>✓ Stock Management System</li>
                <li>✓ Sales Analytics Dashboard</li>
                <li>✓ Customer Database</li>
                <li>✓ Low Stock Alerts</li>
                <li>✓ Monthly Reports</li>
                {userRole === 'pharmacist' && (
                  <>
                    <li>✓ Multi-outlet Management</li>
                    <li>✓ Advanced Analytics</li>
                    <li>✓ Priority Support</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="payment-modal-footer">
          <button 
            className="btn-cancel" 
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
          <button 
            className="btn-pay" 
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? 'Processing...' : `Pay ₦${amount.toLocaleString()}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
