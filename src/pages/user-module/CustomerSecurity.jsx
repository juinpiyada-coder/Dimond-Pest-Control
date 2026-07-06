import React, { useState } from 'react';
import { Shield, CheckCircle, AlertCircle, Lock } from 'lucide-react';
import { apiCall } from '../../utils/api';

const CustomerSecurity = ({ user }) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [focusedInput, setFocusedInput] = useState(null);

  const handleUpdatePassword = async () => {
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const userId = user.user_id || user.id;
      const result = await apiCall(`/users/${userId}`, 'PUT', { password_hash: password });
      
      if (result && !result.error) {
        setSuccess('Password updated successfully!');
        setPassword('');
        setConfirmPassword('');
      } else {
        throw new Error(result?.error || 'Failed to update password');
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
        <div className="dashboard-header-icon bg-gradient-emerald">
          <Shield size={24} color="white" />
        </div>
        <div>
          <h1 className="dashboard-page-title">Login & Security</h1>
          <p className="dashboard-page-subtitle">Update your password and secure your account.</p>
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
            <label className="dashboard-form-label">New Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="dashboard-form-input"
            />
          </div>

          <div className="dashboard-form-group">
            <label className="dashboard-form-label">Confirm New Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="dashboard-form-input"
            />
          </div>

          <button 
            onClick={handleUpdatePassword}
            disabled={loading || !password || !confirmPassword}
            className="dashboard-btn-primary bg-gradient-emerald"
            style={{ 
              alignSelf: 'flex-start', 
              marginTop: '1rem',
              backgroundColor: (loading || !password || !confirmPassword) ? '#cbd5e1' : undefined,
              background: (loading || !password || !confirmPassword) ? '#cbd5e1' : undefined,
              cursor: (loading || !password || !confirmPassword) ? 'not-allowed' : 'pointer',
              boxShadow: (loading || !password || !confirmPassword) ? 'none' : '0 4px 15px rgba(16,185,129,0.3)'
            }}
          >
            <Lock size={20} />
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerSecurity;
