import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import '../../styles/userMap.css';

const DRUG_FILTERS = ['All', 'Artemether', 'Coartem', 'Lonart', 'Lufarten', 'SP'];

const MOCK_SHOPS = [
  { _id: '1', name: 'HealthPlus Pharmacy', distance: '0.3 km', openHours: '8am–10pm', priceRange: '₦1,200–₦3,500', drugs: ['Coartem', 'Artemether'], inStock: true, rating: 4.5, lat: 6.455, lng: 3.385 },
  { _id: '2', name: 'Roxy Chemist', distance: '0.7 km', openHours: '7am–9pm', priceRange: '₦800–₦2,800', drugs: ['Lonart', 'Coartem'], inStock: true, rating: 4.2, lat: 6.452, lng: 3.382 },
];

export default function UserMap() {
  const [shops, setShops] = useState(MOCK_SHOPS);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [searchQ, setSearchQ] = useState('');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => { window.removeEventListener('online', handleOnline); window.removeEventListener('offline', handleOffline); };
  }, []);

  useEffect(() => { fetchShops(); }, []);

  const fetchShops = async () => {
    try {
      const res = await api.get('/shops/near');
      if (res.data?.length > 0) setShops(res.data);
    } catch { /* use mock/offline cache */ }
  };

  const filtered = shops.filter(s => {
    const matchFilter = filter === 'All' || s.drugs?.includes(filter);
    const matchSearch = s.name.toLowerCase().includes(searchQ.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="map-page">
      <div className="map-page-header">
        <h1 className="map-page-title">Drug Finder</h1>
        <p className="map-page-sub">
          Nearest pharmacies with ACTs in stock {isOffline && <span style={{color: '#e67e22', fontWeight:'bold'}}>(Offline Mode)</span>}
        </p>
      </div>

      <div className="map-search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search outlet name..."
          value={searchQ}
          onChange={e => setSearchQ(e.target.value)}
          className="map-search-input"
        />
      </div>

      <div className="filter-chips">
        {DRUG_FILTERS.map(f => (
          <button key={f} className={`filter-chip ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="map-container" onClick={() => setSelected(null)}>
        <svg viewBox="0 0 380 220" className="map-full-svg">
          <rect width="380" height="220" fill="#e8f0e4"/>
          {/* Grid roads */}
          <line x1="0" y1="110" x2="380" y2="110" stroke="#fff" strokeWidth="10"/>
          <line x1="190" y1="0" x2="190" y2="220" stroke="#fff" strokeWidth="10"/>
          
          {filtered.map((s, i) => {
            const positions = [[100,100],[165,150]];
            const [px, py] = positions[i % positions.length];
            return (
              <g key={s._id} transform={`translate(${px},${py})`} onClick={(e) => { e.stopPropagation(); setSelected(s); }} style={{cursor:'pointer'}}>
                <circle cx="0" cy="0" r="16" fill={s.inStock ? '#27ae60' : '#e74c3c'} opacity="0.2"/>
                <circle cx="0" cy="0" r="10" fill={s.inStock ? '#27ae60' : '#e74c3c'}/>
                <circle cx="0" cy="0" r="4" fill="white"/>
              </g>
            );
          })}
          <g transform="translate(190,110)">
            <circle cx="0" cy="0" r="16" fill="#3498db" opacity="0.2"/>
            <circle cx="0" cy="0" r="9" fill="#3498db"/>
            <circle cx="0" cy="0" r="4" fill="white"/>
          </g>
        </svg>
        <div className="map-legend">
          <span className="legend-dot green"/>In Stock &nbsp; <span className="legend-dot red"/>Out of Stock &nbsp; <span className="legend-dot blue"/>You
        </div>
      </div>

      <div className="shop-list">
        <h3 className="shop-list-title">{filtered.length} outlets nearby</h3>
        {filtered.map(shop => (
          <div key={shop._id} className={`shop-card ${selected?._id === shop._id ? 'selected' : ''}`} onClick={() => setSelected(selected?._id === shop._id ? null : shop)}>
            <div className="shop-card-top">
              <div className="shop-info">
                <div className="shop-name">{shop.name}</div>
                <div className="shop-meta">
                  <span>📍 {shop.distance}</span>
                  <span>🕐 {shop.openHours}</span>
                </div>
              </div>
              <div className="shop-right">
                <span className={`stock-badge ${shop.inStock ? 'in' : 'out'}`}>{shop.inStock ? 'In Stock' : 'Out'}</span>
                <div className="shop-rating">★ {shop.rating}</div>
              </div>
            </div>
            {selected?._id === shop._id && (
              <div className="shop-details">
                <div className="shop-detail-row"><span className="detail-label">Price Range</span><span>{shop.priceRange}</span></div>
                <div className="shop-detail-row"><span className="detail-label">Available Drugs</span><div className="drug-tags">{shop.drugs?.map(d => <span key={d} className="drug-tag">{d}</span>)}</div></div>
                <button className="navigate-btn" onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${shop.lat || '6.455'},${shop.lng || '3.385'}`, '_blank')}>🗺️ Get Directions</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}