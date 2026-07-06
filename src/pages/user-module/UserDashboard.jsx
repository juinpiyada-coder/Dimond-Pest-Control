import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, User, MapPin, Shield, Headphones, CreditCard, LogOut, Grid, Menu, X } from 'lucide-react';

import CustomerOverview from './CustomerOverview';
import CustomerBookings from './CustomerBookings';
import CustomerProfile from './CustomerProfile';
import CustomerSecurity from './CustomerSecurity';
import CustomerAddresses from './CustomerAddresses';
import CustomerPayments from './CustomerPayments';
import FifaLoader from '../../components/FifaLoader';

const UserDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('tab') || 'overview';
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/profile');
    }
  }, [user, navigate]);

  // Sync tab state when URL changes (if navigated via internal link)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (tab && tab !== activeTab) {
      setActiveTab(tab);
    }
  }, [window.location.search]);

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/'; 
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <Grid size={20} /> },
    { id: 'bookings', label: 'My Bookings', icon: <Package size={20} /> },
    { id: 'security', label: 'Login & Security', icon: <Shield size={20} /> },
    { id: 'profile', label: 'My Profile', icon: <User size={20} /> },
    { id: 'addresses', label: 'My Addresses', icon: <MapPin size={20} /> },
    { id: 'payments', label: 'Payment Methods', icon: <CreditCard size={20} /> }
  ];

  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return <CustomerOverview onNavigate={setActiveTab} user={user} />;
      case 'bookings': return <CustomerBookings user={user} />;
      case 'profile': return <CustomerProfile user={user} />;
      case 'security': return <CustomerSecurity user={user} />;
      case 'addresses': return <CustomerAddresses user={user} />;
      case 'payments': return <CustomerPayments user={user} />;
      default: return <CustomerOverview onNavigate={setActiveTab} user={user} />;
    }
  };

  return (
    <>
      <div className="dashboard-layout">
        
        {/* Mobile Sidebar Toggle */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="dashboard-mobile-toggle"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Sidebar */}
        <div className={`dashboard-sidebar ${isSidebarOpen ? 'open fixed inset-y-0 left-0 translate-x-0' : 'fixed inset-y-0 -translate-x-full md:static md:translate-x-0'}`}>
          <div className="dashboard-sidebar-header">
            <div>
              <h2 className="dashboard-sidebar-title">My Account</h2>
              <p className="dashboard-sidebar-subtitle">{user.full_name}</p>
            </div>
            {isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 text-slate-400 hover:text-slate-700 border-none bg-transparent transition-colors cursor-pointer">
                <X size={20} />
              </button>
            )}
          </div>

          <div className="dashboard-sidebar-nav">
            {navItems.map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                  className={`dashboard-nav-item ${isActive ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>

          <div className="dashboard-sidebar-footer">
            <button
              onClick={handleLogout}
              className="dashboard-logout-btn"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="dashboard-overlay"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content Area */}
        <div className="dashboard-main">
          <div className="dashboard-content-wrapper">
            {renderContent()}
          </div>
        </div>

      </div>
    </>
  );
};

export default UserDashboard;
