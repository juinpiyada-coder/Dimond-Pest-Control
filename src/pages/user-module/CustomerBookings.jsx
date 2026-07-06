import React, { useState, useEffect } from 'react';
import { Package, Calendar, Clock, FileText, CheckCircle, Clock as PendingIcon, XCircle, MapPin, Search } from 'lucide-react';
import { apiCall } from '../../utils/api';
import BookingOverview from '../admin-module/BookingOverview';
import GuaranteeCardModal from '../../components/GuaranteeCardModal';
import { Link } from 'react-router-dom';

const CustomerBookings = ({ user }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [warrantyBooking, setWarrantyBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await apiCall('/bookings');
      // Ensure we only show bookings belonging to the logged in customer
      const userId = user.user_id || user.id;
      const userBookings = Array.isArray(res) ? res.filter(b => b.customer_id === userId) : [];
      setBookings(userBookings);
    } catch (err) {
      setError('Failed to load bookings.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    switch(status?.toUpperCase()) {
      case 'COMPLETED': return { color: '#059669', bg: '#d1fae5', icon: <CheckCircle size={14} /> };
      case 'CANCELLED': return { color: '#dc2626', bg: '#fee2e2', icon: <XCircle size={14} /> };
      default: return { color: '#d97706', bg: '#fef3c7', icon: <PendingIcon size={14} /> }; // PENDING
    }
  };

  if (selectedBooking) {
    return <BookingOverview booking={selectedBooking} onClose={() => setSelectedBooking(null)} />;
  }

  return (
    <div>
      {warrantyBooking && <GuaranteeCardModal booking={warrantyBooking} onClose={() => setWarrantyBooking(null)} />}
      <div className="dashboard-page-header-between">
        <div>
          <h1 className="dashboard-page-title bg-gradient-blue bg-clip-text text-transparent">My Bookings</h1>
          <p className="dashboard-page-subtitle">Track all your current and past pest control services.</p>
        </div>
      </div>
      
      {error ? (
        <div className="dashboard-alert dashboard-alert-error">
          <XCircle size={24} /> {error}
        </div>
      ) : bookings.length === 0 ? (
        <div className="dashboard-empty-state">
          <div className="dashboard-empty-icon bg-gradient-blue">
            <Package size={40} className="text-white" />
          </div>
          <h3 className="dashboard-empty-title">No bookings found</h3>
          <p className="dashboard-empty-desc">You haven't scheduled any pest control services yet. Ready to protect your home?</p>
          <Link 
            to="/services" 
            className="dashboard-btn-primary bg-gradient-blue"
          >
            Book a Service Now
          </Link>
        </div>
      ) : (
        <div className="dashboard-table-container">
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Booking Ref</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => {
                  const statusConfig = getStatusConfig(booking.status);
                  const isCompleted = booking.status?.toUpperCase() === 'COMPLETED';
                  
                  return (
                    <tr key={booking.booking_id}>
                      <td style={{ color: '#64748b', fontWeight: 600 }}>
                        {booking.booking_reference || `BKG-${booking.booking_id}`}
                      </td>
                      <td style={{ color: '#0f172a', fontWeight: 700, fontSize: '1.05rem' }}>
                        {booking.service_name || 'Pest Control Service'}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155', fontWeight: 500, marginBottom: '0.25rem' }}>
                          <Calendar size={14} color="#94a3b8" /> {booking.booking_date ? new Date(booking.booking_date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.85rem' }}>
                          <Clock size={14} color="#cbd5e1" /> {booking.booking_time || 'N/A'}
                        </div>
                      </td>
                      <td style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>
                        ₹{Number(booking.total_amount || 0).toFixed(2)}
                      </td>
                      <td>
                        <span 
                          className="dashboard-badge"
                          style={{ backgroundColor: statusConfig.bg, color: statusConfig.color }}
                        >
                          {statusConfig.icon}
                          {booking.status?.toUpperCase() === 'PENDING' ? 'UPCOMING' : booking.status?.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          {isCompleted && (
                            <button 
                              onClick={() => setWarrantyBooking(booking)}
                              className="dashboard-btn-secondary"
                              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            >
                              Warranty Card
                            </button>
                          )}
                          <button 
                            onClick={() => setSelectedBooking(booking)}
                            className="dashboard-btn-primary bg-gradient-blue"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                          >
                            View Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerBookings;
