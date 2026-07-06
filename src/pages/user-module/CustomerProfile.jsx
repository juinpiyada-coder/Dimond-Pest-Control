import React, { useState } from 'react';
import { User, CheckCircle, AlertCircle, Save } from 'lucide-react';
import { apiCall } from '../../utils/api';

const CustomerProfile = ({ user }) => {
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [isFocused, setIsFocused] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const userId = user.user_id || user.id;
      const result = await apiCall(`/users/${userId}`, 'PUT', { full_name: fullName });
      
      if (result && !result.error) {
        setSuccess('Profile updated successfully!');
        // Update local storage so Header picks it up
        const updatedUser = { ...user, full_name: fullName };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        // Minor hack to force header re-render if it listens to window events
        window.dispatchEvent(new Event('storage'));
      } else {
        throw new Error(result?.error || 'Failed to update profile');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while saving.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="dashboard-page-header-flex">
        <div className="dashboard-header-icon bg-gradient-purple">
          <User size={24} color="white" />
        </div>
        <div>
          <h1 className="dashboard-page-title">My Profile</h1>
          <p className="dashboard-page-subtitle">Update your personal details here.</p>
        </div>
      </div>
      
      <div className="dashboard-panel dashboard-panel-max">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {error && (
            <div className="dashboard-alert dashboard-alert-error">
              <AlertCircle size={20} /> {error}
            </div>
          )}
          
          {success && (
            <div className="dashboard-alert dashboard-alert-success">
              <CheckCircle size={20} /> {success}
            </div>
          )}

          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Full Name</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="dashboard-form-input"
            />
          </div>

          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Email Address</label>
            <input 
              type="email" 
              defaultValue={user?.email} 
              disabled
              className="dashboard-form-input"
            />
            <span style={{ fontSize: '0.85rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
              <AlertCircle size={14} /> Email cannot be changed directly. Contact support to update.
            </span>
          </div>

          <button 
            onClick={handleSave}
            disabled={loading || !fullName || fullName === user?.full_name}
            className="dashboard-btn-primary bg-gradient-purple"
            style={{ 
              alignSelf: 'flex-start', 
              marginTop: '1rem',
              backgroundColor: (loading || !fullName || fullName === user?.full_name) ? '#cbd5e1' : undefined,
              background: (loading || !fullName || fullName === user?.full_name) ? '#cbd5e1' : undefined,
              cursor: (loading || !fullName || fullName === user?.full_name) ? 'not-allowed' : 'pointer',
              boxShadow: (loading || !fullName || fullName === user?.full_name) ? 'none' : '0 4px 15px rgba(139,92,246,0.3)'
            }}
          >
            <Save size={20} />
            {loading ? 'Saving Changes...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
