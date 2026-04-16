import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import '../../styles/pharmacist.css';


const DRUG_LIST = ['Coartem', 'Artemether', 'Lonart', 'Lufarten', 'SP', 'Quinine'];

export default function PharmacistInventory() {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingDrug, setEditingDrug] = useState(null);

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      const res = await api.get('/shops/my/inventory');
      setInventory(res.data || []);
    } catch (err) {
      console.error('Error fetching inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStock = async (drugName, inStock) => {
    try {
      await api.post('/shops/my/inventory/update', {
        drugName,
        inStock,
      });
      fetchInventory();
      setEditingDrug(null);
    } catch (err) {
      console.error('Error updating stock:', err);
    }
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="page pharmacist-page">
      <header className="page-header">
        <button onClick={() => navigate('/pharmacist/home')} className="back-btn">← Back</button>
        <h1>Inventory Management</h1>
      </header>

      <div className="inventory-container">
        <div className="inventory-header">
          <h2>Antimalarial Drugs Stock</h2>
          <p className="subtitle">Update your available stock in real-time</p>
        </div>

        <div className="inventory-table">
          <div className="table-header">
            <div>Drug Name</div>
            <div>Status</div>
            <div>Action</div>
            <div>Last Updated</div>
          </div>

          {DRUG_LIST.map((drug) => {
            const item = inventory.find(i => i.drugName === drug) || { drugName: drug, inStock: null };
            const isEditing = editingDrug === drug;

            return (
              <div key={drug} className={`table-row ${item.inStock ? 'in-stock' : item.inStock === false ? 'out-of-stock' : 'unknown'}`}>
                <div className="col-drug">{drug}</div>
                <div className="col-status">
                  {item.inStock === null ? (
                    <span className="status-badge unknown">Not Set</span>
                  ) : item.inStock ? (
                    <span className="status-badge in">In Stock</span>
                  ) : (
                    <span className="status-badge out">Out of Stock</span>
                  )}
                </div>
                <div className="col-action">
                  {!isEditing ? (
                    <button 
                      onClick={() => setEditingDrug(drug)}
                      className="btn-edit-small"
                    >
                      Edit
                    </button>
                  ) : (
                    <div className="quick-actions">
                      <button 
                        onClick={() => handleUpdateStock(drug, true)}
                        className="btn-in"
                      >
                        ✓ In
                      </button>
                      <button 
                        onClick={() => handleUpdateStock(drug, false)}
                        className="btn-out"
                      >
                        ✕ Out
                      </button>
                    </div>
                  )}
                </div>
                <div className="col-time">
                  {item.lastUpdated 
                    ? new Date(item.lastUpdated).toLocaleDateString()
                    : 'Never'
                  }
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
