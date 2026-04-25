import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../../utils/api';
import './paymentVerify.css';

const PaymentVerify = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('Verifying your payment...');

  useEffect(() => {
    verifyPayment();
  }, []);

  const verifyPayment = async () => {
    try {
      const reference = searchParams.get('reference');
      
      if (!reference) {
        setStatus('error');
        setMessage('No payment reference found');
        return;
      }

      const response = await api.post('/api/payments/verify', { reference });

      if (response.data.success) {
        setStatus('success');
        setMessage('Payment successful! Your subscription is now active.');
        
        // Redirect after 3 seconds
        setTimeout(() => {
          const userRole = localStorage.getItem('userRole');
          if (userRole === 'pharmacist') {
            navigate('/pharmacist/settings');
          } else if (userRole === 'chemist') {
            navigate('/chemist/settings');
          } else {
            navigate('/');
          }
        }, 3000);
      } else {
        setStatus('error');
        setMessage(response.data.message || 'Payment verification failed');
      }
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.message || 'An error occurred during verification');
    }
  };

  return (
    <div className="payment-verify-page">
      <div className="verify-container">
        <div className={`verify-card ${status}`}>
          {status === 'verifying' && (
            <>
              <div className="spinner"></div>
              <h2>Verifying Payment</h2>
              <p>{message}</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="success-icon">✓</div>
              <h2>Payment Successful!</h2>
              <p>{message}</p>
              <p className="redirect-text">Redirecting you...</p>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="error-icon">✕</div>
              <h2>Payment Failed</h2>
              <p>{message}</p>
              <button 
                onClick={() => window.history.back()}
                className="retry-btn"
              >
                Go Back & Try Again
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentVerify;
