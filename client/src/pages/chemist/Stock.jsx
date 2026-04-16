import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import '../../styles/chemist.css';


const DRUGS = ['Coartem', 'Artemether', 'Lonart', 'Lufarten', 'SP', 'Quinine'];

export default function ChemistStock() {
  const navigate = useNavigate();
  const [selectedDrug, setSelectedDrug] = useState(null);
  const [stockInput, setStockInput] = useState('');
  const [method, setMethod] = useState('manual');

  const handleQuickCount = async (drug, inStock) => {
    try {
      await api.post('/shops/my/inventory/update', {
        drugName: drug,
        inStock,
      });
      navigate('/chemist/home');
    } catch (err) {
      console.error('Error:', err);
    }
  };

  const handleVoiceInput = () => {
    if (!window.webkitSpeechRecognition && !window.SpeechRecognition) {
      alert('Voice input not supported on this device. Use quick buttons instead.');
      return;
    }
    // Voice input would be implemented here with Web Speech API
    alert('Voice input - say: "available" or "not available"');
  };

  if (!selectedDrug) {
    return (
      <div className="chemist-page">
        <header className="chemist-header">
          <button onClick={() => navigate('/chemist/home')} className="back-btn-large">←</button>
          <h1 className="chemist-title">Update Stock</h1>
        </header>

        <div className="chemist-main">
          <div className="method-selector">
            <button 
              className={`method-btn ${method === 'manual' ? 'active' : ''}`}
              onClick={() => setMethod('manual')}
            >
              Quick Count
            </button>
            <button 
              className={`method-btn ${method === 'voice' ? 'active' : ''}`}
              onClick={() => setMethod('voice')}
            >
              Voice
            </button>
          </div>

          <div className="drugs-grid">
            {DRUGS.map((drug) => (
              <button 
                key={drug}
                onClick={() => setSelectedDrug(drug)}
                className="drug-button"
              >
                <span className="drug-name">{drug}</span>
                <span className="arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chemist-page">
      <header className="chemist-header">
        <button onClick={() => setSelectedDrug(null)} className="back-btn-large">←</button>
        <h1 className="chemist-title">{selectedDrug}</h1>
      </header>

      <div className="chemist-main">
        {method === 'manual' && (
          <div className="manual-input">
            <div className="question">Do you have <strong>{selectedDrug}</strong> in stock?</div>

            <div className="big-buttons-vertical">
              <button 
                onClick={() => handleQuickCount(selectedDrug, true)}
                className="big-btn-answer yes"
              >
                <span className="answer-icon">✓</span>
                <span className="answer-text">Yes, I Have It</span>
              </button>

              <button 
                onClick={() => handleQuickCount(selectedDrug, false)}
                className="big-btn-answer no"
              >
                <span className="answer-icon">✕</span>
                <span className="answer-text">No, Out of Stock</span>
              </button>
            </div>
          </div>
        )}

        {method === 'voice' && (
          <div className="voice-input">
            <div className="question">Listening... Say "YES" or "NO"</div>
            <button 
              onClick={handleVoiceInput}
              className="voice-btn"
            >
              🎤 Tap to Speak
            </button>
            <div className="fallback-buttons">
              <button 
                onClick={() => handleQuickCount(selectedDrug, true)}
                className="fallback-btn yes"
              >
                Yes
              </button>
              <button 
                onClick={() => handleQuickCount(selectedDrug, false)}
                className="fallback-btn no"
              >
                No
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
