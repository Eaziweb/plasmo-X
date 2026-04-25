import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Pricing.css';

const Pricing = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const pricingPlans = {
    chemist: {
      name: 'Chemical Shop',
      price: '₦1,500',
      period: '/month',
      features: [
        '✓ Stock Management System',
        '✓ Customer Location Map',
        '✓ Daily Sales Tracking',
        '✓ Low Stock Alerts',
        '✓ Mobile-Friendly Interface',
        '✓ Basic Analytics',
        '✓ Email Support'
      ],
      bestFor: 'Small Chemical Shops',
      color: '#4CAF50'
    },
    pharmacist: {
      name: 'Premium Pharmacy',
      price: '₦10,000',
      period: '/month',
      features: [
        '✓ Advanced Inventory Management',
        '✓ Multi-Outlet Support',
        '✓ Advanced Analytics & Reports',
        '✓ POS Integration Ready',
        '✓ Real-time Sales Dashboard',
        '✓ Customer Database',
        '✓ Priority Support',
        '✓ Custom Branding',
        '✓ API Access'
      ],
      bestFor: 'Pharmacies & Chains',
      color: '#2196F3'
    }
  };

  const handleSelectPlan = (role) => {
    setSelectedRole(role);
  };

  const handleGetStarted = (role) => {
    navigate(`/signup/${role}`);
  };

  return (
    <div className="pricing-page">
      <header className="pricing-header">
        <button onClick={() => navigate('/')} className="back-to-home">← Home</button>
        <h1>Choose Your Plan</h1>
        <p>Start managing your pharmacy or chemical shop today</p>
      </header>

      <div className="pricing-container">
        <div className="pricing-grid">
          {/* Chemist Plan */}
          <div 
            className={`pricing-card ${selectedRole === 'chemist' ? 'selected' : ''}`}
            style={{ borderTopColor: pricingPlans.chemist.color }}
          >
            <div className="card-header">
              <h2>{pricingPlans.chemist.name}</h2>
              <p className="best-for">{pricingPlans.chemist.bestFor}</p>
            </div>

            <div className="price-section">
              <div className="price">{pricingPlans.chemist.price}</div>
              <div className="period">{pricingPlans.chemist.period}</div>
            </div>

            <div className="features-list">
              {pricingPlans.chemist.features.map((feature, idx) => (
                <div key={idx} className="feature">{feature}</div>
              ))}
            </div>

            <button 
              className="get-started-btn"
              style={{ 
                backgroundColor: pricingPlans.chemist.color,
                borderColor: pricingPlans.chemist.color 
              }}
              onClick={() => handleGetStarted('chemist')}
            >
              Get Started Now
            </button>

            <p className="no-card-required">No card required to start</p>
          </div>

          {/* Pharmacist Plan */}
          <div 
            className={`pricing-card featured ${selectedRole === 'pharmacist' ? 'selected' : ''}`}
            style={{ borderTopColor: pricingPlans.pharmacist.color }}
          >
            <div className="most-popular">MOST POPULAR</div>
            
            <div className="card-header">
              <h2>{pricingPlans.pharmacist.name}</h2>
              <p className="best-for">{pricingPlans.pharmacist.bestFor}</p>
            </div>

            <div className="price-section">
              <div className="price">{pricingPlans.pharmacist.price}</div>
              <div className="period">{pricingPlans.pharmacist.period}</div>
            </div>

            <div className="features-list">
              {pricingPlans.pharmacist.features.map((feature, idx) => (
                <div key={idx} className="feature">{feature}</div>
              ))}
            </div>

            <button 
              className="get-started-btn primary"
              style={{ 
                backgroundColor: pricingPlans.pharmacist.color,
                borderColor: pricingPlans.pharmacist.color 
              }}
              onClick={() => handleGetStarted('pharmacist')}
            >
              Get Started Now
            </button>

            <p className="no-card-required">No card required to start</p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h3>Frequently Asked Questions</h3>
          
          <div className="faq-item">
            <h4>Can I change my plan later?</h4>
            <p>Yes! You can upgrade or downgrade your plan anytime. Changes take effect immediately.</p>
          </div>

          <div className="faq-item">
            <h4>Is there a free trial?</h4>
            <p>Yes, you get 7 days free access to all features. No credit card required to start.</p>
          </div>

          <div className="faq-item">
            <h4>What if I cancel my subscription?</h4>
            <p>You can cancel anytime. Your data is retained for 30 days in case you want to reactivate.</p>
          </div>

          <div className="faq-item">
            <h4>Is there a setup fee?</h4>
            <p>No! There are no setup fees or hidden charges. You only pay the monthly subscription.</p>
          </div>

          <div className="faq-item">
            <h4>Do you offer support?</h4>
            <p>Yes! All plans include email support. Premium plans get priority support via phone.</p>
          </div>

          <div className="faq-item">
            <h4>Can multiple people use one account?</h4>
            <p>Yes! Premium plans support multiple users. Contact support for custom multi-user setups.</p>
          </div>
        </div>
      </div>

      <div className="pricing-footer">
        <p>Have questions? <a href="mailto:support@plasmox.com">Contact our sales team</a></p>
      </div>
    </div>
  );
};

export default Pricing;
