import React, { useState } from 'react';

import '../../styles/patients.css';
const DEMO_PATIENTS = [
  { id: 1, name: 'Adekunle Okafor', status: 'active', daysOnTreatment: 2, lastVerified: '2 hours ago', region: 'Lagos' },
  { id: 2, name: 'Amara Ejiro', status: 'completed', daysOnTreatment: 3, lastVerified: '1 day ago', region: 'Lagos' },
  { id: 3, name: 'Chukwu Eze', status: 'pending', daysOnTreatment: 1, lastVerified: 'Not verified', region: 'Lagos' },
  { id: 4, name: 'Fatima Abubakar', status: 'active', daysOnTreatment: 1, lastVerified: '4 hours ago', region: 'Lagos' },
  { id: 5, name: 'Giwa Oluwaseun', status: 'inactive', daysOnTreatment: 2, lastVerified: '5 days ago', region: 'Lagos' },
  { id: 6, name: 'Hauwa Ibrahim', status: 'active', daysOnTreatment: 3, lastVerified: '1 hour ago', region: 'Lagos' },
  { id: 7, name: 'Ikechukwu Nwafor', status: 'completed', daysOnTreatment: 3, lastVerified: '2 days ago', region: 'Lagos' },
  { id: 8, name: 'Jude Obi', status: 'pending', daysOnTreatment: 0, lastVerified: 'Not verified', region: 'Lagos' }
];

const DEMO_CHEMISTS = [
  { id: 1, name: 'Ikeja Pharmacy', location: 'Ilupeju, Lagos', lastStockUpdate: '1 day ago', status: 'active' },
  { id: 2, name: 'Lekki Health Center', location: 'Lekki, Lagos', lastStockUpdate: '3 days ago', status: 'needs_update' },
  { id: 3, name: 'Victoria Island Clinic', location: 'VI, Lagos', lastStockUpdate: '2 days ago', status: 'active' },
  { id: 4, name: 'Surulere Medical Store', location: 'Surulere, Lagos', lastStockUpdate: '1 week ago', status: 'inactive' },
  { id: 5, name: 'Ajah Pharmacy Plus', location: 'Ajah, Lagos', lastStockUpdate: 'Today', status: 'active' },
  { id: 6, name: 'Yaba Clinic & Shop', location: 'Yaba, Lagos', lastStockUpdate: '4 days ago', status: 'needs_update' },
  { id: 7, name: 'Badagry Health Store', location: 'Badagry, Lagos', lastStockUpdate: '2 weeks ago', status: 'inactive' }
];

const Icons = {
  Search: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  Filter: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  Plus: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Check: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
  Edit: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>,
};

export default function AgentPatients() {
  const [activeTab, setActiveTab] = useState('patients');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredPatients = DEMO_PATIENTS.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredChemists = DEMO_CHEMISTS.filter(chemist => {
    const matchesSearch = chemist.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="agent-patients-container">
      {/* Header */}
      <header className="agent-patients-header">
        <div>
          <h1>Manage {activeTab === 'patients' ? 'Patients' : 'Chemists'}</h1>
          <p>{activeTab === 'patients' ? 'Track and verify your assigned patients' : 'Monitor chemist stock updates'}</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="agent-patients-tabs">
        <button 
          className={`agent-tab-btn ${activeTab === 'patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('patients')}
        >
          Patients ({DEMO_PATIENTS.length})
        </button>
        <button 
          className={`agent-tab-btn ${activeTab === 'chemists' ? 'active' : ''}`}
          onClick={() => setActiveTab('chemists')}
        >
          Chemists ({DEMO_CHEMISTS.length})
        </button>
      </div>

      {/* Search & Filter */}
      <div className="agent-search-filter">
        <div className="agent-search-box">
          <Icons.Search />
          <input 
            type="text" 
            placeholder={activeTab === 'patients' ? 'Search patients...' : 'Search chemists...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        {activeTab === 'patients' && (
          <div className="agent-filter-group">
            <Icons.Filter />
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="agent-filter-select"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        )}
      </div>

      {/* Content */}
      {activeTab === 'patients' ? (
        <div className="agent-patients-grid">
          {filteredPatients.length === 0 ? (
            <div className="agent-empty-state">
              <p>No patients found</p>
            </div>
          ) : (
            filteredPatients.map(patient => (
              <div key={patient.id} className={`agent-patient-card ${patient.status}`}>
                <div className="agent-patient-header">
                  <h3>{patient.name}</h3>
                  <span className={`agent-status-badge ${patient.status}`}>
                    {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                  </span>
                </div>
                <div className="agent-patient-details">
                  <div className="agent-detail-row">
                    <span className="agent-detail-label">Treatment Day:</span>
                    <span className="agent-detail-value">{patient.daysOnTreatment} of 3</span>
                  </div>
                  <div className="agent-detail-row">
                    <span className="agent-detail-label">Last Verified:</span>
                    <span className="agent-detail-value">{patient.lastVerified}</span>
                  </div>
                  <div className="agent-detail-row">
                    <span className="agent-detail-label">Region:</span>
                    <span className="agent-detail-value">{patient.region}</span>
                  </div>
                </div>
                <div className="agent-patient-progress">
                  <div className="agent-progress-bar">
                    <div 
                      className="agent-progress-fill"
                      style={{width: `${(patient.daysOnTreatment / 3) * 100}%`}}
                    ></div>
                  </div>
                </div>
                <div className="agent-patient-actions">
                  <button className="agent-btn-verify">Verify Dose</button>
                  <button className="agent-btn-icon"><Icons.Edit /></button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="agent-chemists-list">
          {filteredChemists.length === 0 ? (
            <div className="agent-empty-state">
              <p>No chemists found</p>
            </div>
          ) : (
            filteredChemists.map(chemist => (
              <div key={chemist.id} className={`agent-chemist-row ${chemist.status}`}>
                <div className="agent-chemist-info">
                  <h3>{chemist.name}</h3>
                  <p className="agent-chemist-location">{chemist.location}</p>
                </div>
                <div className="agent-chemist-status">
                  <span className={`agent-chemist-badge ${chemist.status}`}>
                    {chemist.status === 'active' ? 'Active' : chemist.status === 'needs_update' ? 'Needs Update' : 'Inactive'}
                  </span>
                </div>
                <div className="agent-chemist-meta">
                  <span className="agent-meta-label">Stock Update:</span>
                  <span className="agent-meta-value">{chemist.lastStockUpdate}</span>
                </div>
                <div className="agent-chemist-actions">
                  <button className="agent-btn-update">Update Stock</button>
                  <button className="agent-btn-icon"><Icons.Edit /></button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
