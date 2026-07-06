import React, { useState, useEffect } from 'react';
import { CreditCard, FileText, CheckCircle, Clock } from 'lucide-react';
import { apiCall } from '../../utils/api';

const CustomerPayments = ({ user }) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);
        // We will fetch bookings first to find which bookings belong to the user
        // Then we fetch payments and map them.
        const [bookingsRes, paymentsRes] = await Promise.all([
          apiCall('/bookings'),
          apiCall('/payments')
        ]);

        if (Array.isArray(bookingsRes) && Array.isArray(paymentsRes)) {
          const userId = user.user_id || user.id;
          const userBookings = bookingsRes.filter(b => b.customer_id === userId);
          const bookingIds = userBookings.map(b => b.booking_id);

          // Payments usually have a booking_id or invoice_id. 
          // Assuming payment table has booking_id.
          const userPayments = paymentsRes.filter(p => bookingIds.includes(p.booking_id));
          
          // Attach booking details for display
          const enrichedPayments = userPayments.map(p => {
            const booking = userBookings.find(b => b.booking_id === p.booking_id);
            return {
              ...p,
              booking_reference: booking ? booking.booking_reference : 'Unknown',
              booking_date: booking ? booking.booking_date : 'Unknown'
            };
          });

          setPayments(enrichedPayments);
        }
      } catch (err) {
        console.error('Failed to load payment history:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [user]);

  return (
    <div>
      <div className="dashboard-page-header-between">
        <div className="dashboard-page-header-flex" style={{ marginBottom: 0 }}>
          <div className="dashboard-header-icon bg-gradient-purple">
            <CreditCard size={24} color="white" />
          </div>
          <div>
            <h1 className="dashboard-page-title">Payment History</h1>
            <p className="dashboard-page-subtitle">View and download your past transaction receipts.</p>
          </div>
        </div>
      </div>
      
      {error ? (
        <div className="dashboard-alert dashboard-alert-error">
          <XCircle size={24} /> {error}
        </div>
      ) : payments.length === 0 ? (
        <div className="dashboard-empty-state">
          <div className="dashboard-empty-icon bg-gradient-purple">
            <CreditCard size={40} className="text-white" />
          </div>
          <h3 className="dashboard-empty-title">No payments found</h3>
          <p className="dashboard-empty-desc">You haven't made any payments yet. All your future transaction receipts will appear here.</p>
        </div>
      ) : (
        <div className="dashboard-table-container">
          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment Method</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Receipt</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(payment => (
                  <tr key={payment.payment_id}>
                    <td style={{ color: '#475569', fontWeight: 600 }}>
                      {payment.transaction_id || `TXN-${payment.payment_id}`}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#334155', fontWeight: 500 }}>
                        <Calendar size={14} color="#94a3b8" /> 
                        {new Date(payment.payment_date || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </div>
                    </td>
                    <td style={{ color: '#0f172a', fontWeight: 800, fontSize: '1.1rem' }}>
                      ₹{Number(payment.amount || 0).toFixed(2)}
                    </td>
                    <td style={{ color: '#64748b', fontWeight: 500, textTransform: 'capitalize' }}>
                      {payment.payment_method?.replace('_', ' ') || 'Online'}
                    </td>
                    <td>
                      <span 
                        className="dashboard-badge"
                        style={{ 
                          backgroundColor: payment.payment_status === 'COMPLETED' ? '#d1fae5' : payment.payment_status === 'FAILED' ? '#fee2e2' : '#fef3c7',
                          color: payment.payment_status === 'COMPLETED' ? '#059669' : payment.payment_status === 'FAILED' ? '#dc2626' : '#d97706'
                        }}
                      >
                        {payment.payment_status === 'COMPLETED' ? <CheckCircle size={14} /> : payment.payment_status === 'FAILED' ? <XCircle size={14} /> : <Clock size={14} />}
                        {payment.payment_status || 'PENDING'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="dashboard-btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        title="Download Receipt"
                      >
                        <Download size={16} /> Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerPayments;
