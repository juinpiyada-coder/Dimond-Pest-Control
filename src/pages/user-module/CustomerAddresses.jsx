import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Edit2, Trash2 } from 'lucide-react';
import { apiCall } from '../../utils/api';

const CustomerAddresses = ({ user }) => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [focusedInput, setFocusedInput] = useState(null);

  useEffect(() => {
    fetchAddresses();
  }, [user]);

  const fetchAddresses = async () => {
    try {
      setLoading(true);
      const res = await apiCall('/addresses');
      if (Array.isArray(res)) {
        const userId = user.user_id || user.id;
        const userAddresses = res.filter(a => a.user_id === userId);
        setAddresses(userAddresses);
      }
    } catch (err) {
      console.error('Failed to load addresses:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        user_id: user.user_id || user.id
      };

      if (editingId) {
        await apiCall(`/addresses/${editingId}`, 'PUT', payload);
      } else {
        await apiCall('/addresses', 'POST', payload);
      }
      
      setIsFormOpen(false);
      fetchAddresses();
    } catch (err) {
      alert('Failed to save address: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this address?')) return;
    try {
      await apiCall(`/addresses/${id}`, 'DELETE');
      fetchAddresses();
    } catch (err) {
      alert('Failed to delete address: ' + err.message);
    }
  };

  const openForm = (address = null) => {
    if (address) {
      setEditingId(address.address_id);
      setFormData({
        address_line1: address.address_line1 || '',
        address_line2: address.address_line2 || '',
        city: address.city || '',
        state: address.state || '',
        pincode: address.pincode || ''
      });
    } else {
      setEditingId(null);
      setFormData({ address_line1: '', address_line2: '', city: '', state: '', pincode: '' });
    }
    setIsFormOpen(true);
  };

  const getInputStyle = (name) => ({
    padding: '1rem 1.25rem',
    borderRadius: '0.75rem',
    border: focusedInput === name ? '2px solid #f59e0b' : '2px solid #e2e8f0',
    backgroundColor: focusedInput === name ? 'white' : '#f8fafc',
    fontSize: '1.05rem',
    color: '#0f172a',
    outline: 'none',
    transition: 'all 0.2s ease',
    boxShadow: focusedInput === name ? '0 0 0 4px rgba(245, 158, 11, 0.1)' : 'none',
    width: '100%',
    boxSizing: 'border-box'
  });

  return (
    <div>
      <div className="dashboard-page-header-between">
        <div className="dashboard-page-header-flex" style={{ marginBottom: 0 }}>
          <div className="dashboard-header-icon bg-gradient-amber">
            <MapPin size={24} color="white" />
          </div>
          <div>
            <h1 className="dashboard-page-title">My Addresses</h1>
            <p className="dashboard-page-subtitle">Manage your service locations.</p>
          </div>
        </div>
        {!isFormOpen && (
          <button 
            onClick={() => openForm()} 
            className="dashboard-btn-primary bg-gradient-amber"
            style={{ boxShadow: '0 4px 15px rgba(245,158,11,0.3)' }}
          >
            <Plus size={20} /> Add Address
          </button>
        )}
      </div>
      
      {isFormOpen ? (
        <div className="dashboard-panel dashboard-panel-max">
          <h2 style={{ margin: '0 0 2rem 0', fontSize: '1.5rem', color: '#0f172a' }}>{editingId ? 'Edit Address' : 'Add New Address'}</h2>
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="dashboard-form-group">
              <label className="dashboard-form-label">Address Line 1</label>
              <input 
                required 
                value={formData.address_line1} 
                onChange={(e) => setFormData({...formData, address_line1: e.target.value})} 
                className="dashboard-form-input"
              />
            </div>
            <div className="dashboard-form-group">
              <label className="dashboard-form-label">Address Line 2 (Optional)</label>
              <input 
                value={formData.address_line2} 
                onChange={(e) => setFormData({...formData, address_line2: e.target.value})} 
                className="dashboard-form-input"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="dashboard-form-group">
                <label className="dashboard-form-label">City</label>
                <input 
                  required 
                  value={formData.city} 
                  onChange={(e) => setFormData({...formData, city: e.target.value})} 
                  className="dashboard-form-input"
                />
              </div>
              <div className="dashboard-form-group">
                <label className="dashboard-form-label">State</label>
                <input 
                  required 
                  value={formData.state} 
                  onChange={(e) => setFormData({...formData, state: e.target.value})} 
                  className="dashboard-form-input"
                />
              </div>
            </div>
            <div className="dashboard-form-group">
              <label className="dashboard-form-label">ZIP / Pincode</label>
              <input 
                required 
                value={formData.pincode} 
                onChange={(e) => setFormData({...formData, pincode: e.target.value})} 
                className="dashboard-form-input"
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button 
                type="button" 
                onClick={() => setIsFormOpen(false)} 
                className="dashboard-btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="dashboard-btn-primary bg-gradient-amber"
                style={{ flex: 1, boxShadow: '0 4px 15px rgba(245,158,11,0.3)' }}
              >
                Save Address
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="dashboard-grid">
          {addresses.length === 0 ? (
            <div 
              onClick={() => openForm()} 
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                backdropFilter: 'blur(4px)',
                borderRadius: '1.5rem',
                border: '2px dashed #cbd5e1',
                padding: '4rem',
                textAlign: 'center',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.8)'; e.currentTarget.style.borderColor = '#f59e0b'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = '#cbd5e1'; }}
            >
              <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', backgroundColor: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Plus size={32} color="#f59e0b" />
              </div>
              <h3 style={{ fontSize: '1.25rem', color: '#0f172a', margin: '0 0 0.5rem 0', fontWeight: 700 }}>Add a new address</h3>
              <p style={{ margin: 0, color: '#64748b' }}>We'll use this for your service appointments.</p>
            </div>
          ) : (
            addresses.map(address => (
              <div 
                key={address.address_id} 
                className="dashboard-card"
                style={{ position: 'relative' }}
              >
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={(e) => { e.stopPropagation(); openForm(address); }} 
                    style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b', transition: 'all 0.2s' }}
                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f59e0b'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#f59e0b'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDelete(address.address_id); }} 
                    style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#ef4444', transition: 'all 0.2s' }}
                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#ef4444'; e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = '#ef4444'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', paddingRight: '4rem' }}>
                  <div style={{ marginTop: '0.25rem' }}>
                    <MapPin size={24} color="#f59e0b" />
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', color: '#0f172a', fontWeight: 700 }}>{address.address_line1}</h3>
                    {address.address_line2 && <p style={{ margin: '0 0 0.5rem 0', color: '#64748b', fontSize: '0.875rem' }}>{address.address_line2}</p>}
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.875rem', fontWeight: 500 }}>{address.city}, {address.state} {address.pincode}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default CustomerAddresses;
