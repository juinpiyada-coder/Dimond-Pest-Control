import React from 'react';
import { Package, User, MapPin, Shield, Headphones, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomerOverview = ({ onNavigate, user }) => {
  const cards = [
    { id: 'bookings', title: 'Your Bookings', description: 'Track, view, or manage your service bookings', icon: <Package size={28} color="white" />, gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
    { id: 'security', title: 'Login & Security', description: 'Edit login, name, and mobile number', icon: <Shield size={28} color="white" />, gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
    { id: 'profile', title: 'Your Profile', description: 'Manage your personal details', icon: <User size={28} color="white" />, gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' },
    { id: 'addresses', title: 'Your Addresses', description: 'Edit addresses for services', icon: <MapPin size={28} color="white" />, gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
    { id: 'payments', title: 'Payment Methods', description: 'Manage payment options', icon: <CreditCard size={28} color="white" />, gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' },
    { id: 'contact', title: 'Contact Us', description: 'Get support for your pest issues', icon: <Headphones size={28} color="white" />, gradient: 'linear-gradient(135deg, #64748b 0%, #475569 100%)', link: '/contact' },
  ];

  return (
    <div>
      <div className="dashboard-page-header">
        <h1 className="dashboard-page-title dashboard-page-title-gradient">
          Welcome back, {user?.full_name?.split(' ')[0] || 'User'}!
        </h1>
        <p className="dashboard-page-subtitle">Manage your account settings and track your services.</p>
      </div>
      
      <div className="dashboard-grid">
        {cards.map((card, index) => {
          
          const CardContent = (
            <div className="dashboard-card">
              <div 
                className="dashboard-card-icon"
                style={{ background: card.gradient }}
              >
                {card.icon}
              </div>
              <div>
                <h2 className="dashboard-card-title">{card.title}</h2>
                <p className="dashboard-card-desc">{card.description}</p>
              </div>
            </div>
          );

          if (card.link) {
            return <Link to={card.link} key={index} className="no-underline block">{CardContent}</Link>;
          }

          return (
            <div key={index} onClick={() => onNavigate(card.id)} className="h-full block">
              {CardContent}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CustomerOverview;
