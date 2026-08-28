import React, { useState, useEffect, useRef } from 'react';
import { FiSave, FiX, FiCheck, FiAlertCircle, FiMail } from 'react-icons/fi';
import { apiCall } from '../../utils/api';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import GuaranteeCardTemplate from '../../components/GuaranteeCardTemplate';

const GuaranteeCardDataEntry = ({ entityId, onClose }) => {
  const [formData, setFormData] = useState({ customer_id: '', booking_id: '', warranty_period: '', treatment_date: '', treatment_type: '', enquiry_no: '' });
  const [customerName, setCustomerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(!!entityId);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const templateRef = useRef(null);

  const [customersList, setCustomersList] = useState([]);
  const [bookingsList, setBookingsList] = useState([]);

  useEffect(() => {
    if (entityId) fetchEntity();
    
    // Fetch customers and bookings for the dropdowns
    const fetchDropdownData = async () => {
      try {
        const users = await apiCall('/users');
        if (Array.isArray(users)) {
          // Customers or users with bookings
          setCustomersList(users);
        }
        const bookings = await apiCall('/bookings');
        if (Array.isArray(bookings)) {
          setBookingsList(bookings);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchDropdownData();
  }, [entityId]);

  useEffect(() => {
    if (formData.customer_id) {
      // Debounce fetch customer name for the live preview
      const fetchCustomer = async () => {
        try {
          const customer = await apiCall(`/users/${formData.customer_id}`);
          if (customer && customer.full_name) {
            setCustomerName(customer.full_name);
          } else {
            setCustomerName('');
          }
        } catch (err) {
          // ignore
        }
      };
      const timeoutId = setTimeout(fetchCustomer, 500);
      return () => clearTimeout(timeoutId);
    } else {
      setCustomerName('');
    }
  }, [formData.customer_id]);

  const fetchEntity = async () => {
    try {
      const data = await apiCall('/guarantee-cards/' + entityId);
      if (data && !data.error) {
        setFormData(data);
      } else setError('Failed to fetch details');
    } catch (err) {
      setError(err.message || 'Error fetching details');
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      let result;
      if (entityId) {
        result = await apiCall('/guarantee-cards/' + entityId, 'PUT', formData);
      } else {
        result = await apiCall('/guarantee-cards', 'POST', formData);
      }
      if (result && !result.error) {
        setSuccess('Saved successfully!');
        onClose();
      } else {
        throw new Error(result?.error || 'Unknown error occurred');
      }
    } catch (err) {
      setError(err.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  const generatePDFBase64 = async () => {
    if (!templateRef.current) throw new Error("Template reference missing");
    
    // FIX: html2canvas has a known bug where CSS transform: scale() on a parent element
    // causes text to overlap and become a squashed, hazy mess. 
    // We temporarily remove the scale before capturing, then put it back.
    const parentContainer = templateRef.current.parentElement;
    const originalTransform = parentContainer.style.transform;
    parentContainer.style.transform = 'none';

    try {
      // Use html2canvas to capture the element
      const canvas = await html2canvas(templateRef.current, {
        scale: 1.5, // Reduced from 2 to save payload size
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      // Use JPEG with 0.8 quality instead of PNG for massive size reduction
      const imgData = canvas.toDataURL('image/jpeg', 0.8);
      
      // A4 landscape is exactly 841.89 x 595.28 points.
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: 'a4'
      });
      
      // Stretch to fit the A4 page perfectly
      pdf.addImage(imgData, 'JPEG', 0, 0, 841.89, 595.28);
      const pdfBase64DataUri = pdf.output('datauristring');
      const base64Only = pdfBase64DataUri.split(',')[1]; 
      
      return base64Only;
    } finally {
      // Always restore the transform even if it fails
      parentContainer.style.transform = originalTransform;
    }
  };
    


  const handleSaveAndEmail = async (e) => {
    e.preventDefault();
    if (!formData.customer_id) {
      setError('Customer ID is required');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      let result;
      if (entityId) {
        result = await apiCall('/guarantee-cards/' + entityId, 'PUT', formData);
      } else {
        result = await apiCall('/guarantee-cards', 'POST', formData);
      }
      if (result && result.error) throw new Error(result.error);
      
      const customer = await apiCall(`/users/${formData.customer_id}`);
      if (!customer || !customer.email) throw new Error('Customer does not have a registered email address.');
      
      const pdfBase64 = await generatePDFBase64();
      
      const emailPayload = {
        to: customer.email,
        subject: 'Your Guarantee Card from Diamond Pest Control',
        body: 'Dear Customer,\n\nPlease find attached your guarantee card for the recent treatment.\n\nBest Regards,\nDiamond Pest Control',
        attachments: [{
          name: 'Guarantee_Card.pdf',
          type: 'application/pdf',
          data: pdfBase64
        }]
      };
      
      const emailRes = await apiCall('/admin/send-email', 'POST', emailPayload);
      if (emailRes && emailRes.error) throw new Error(emailRes.error);
      if (emailRes && emailRes.failed > 0) throw new Error('Failed to send email via SMTP.');
      
      setSuccess('Saved and Email sent successfully!');
      setTimeout(() => onClose(), 2000);
      
    } catch (err) {
      setError(err.message || 'Failed to save and email');
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookingsList.filter(b => b.customer_id == formData.customer_id);

  // Auto-fill booking if there is exactly 1 match
  useEffect(() => {
    if (formData.customer_id && filteredBookings.length === 1 && !formData.booking_id) {
      setFormData(prev => ({ ...prev, booking_id: filteredBookings[0].booking_id }));
    }
  }, [formData.customer_id, filteredBookings.length, formData.booking_id]);

  if (fetching) return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
      <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>{entityId ? 'Edit Guarantee Card' : 'Create Guarantee Card'}</h2>
        <button type='button' onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><FiX size={20} /></button>
      </div>
      
      <div style={{ padding: '2rem' }}>
        {error && <div style={{ color: '#b91c1c', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiAlertCircle /> {error}</div>}
        {success && <div style={{ color: '#15803d', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FiCheck /> {success}</div>}
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          
          {/* Left Column: Form Details */}
          <div>
            <h3 style={{ marginBottom: '1.5rem', color: '#334155', fontSize: '1.1rem', fontWeight: 600 }}>Card Details</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Select Customer</label>
                <select name='customer_id' value={formData.customer_id || ''} onChange={handleChange} required style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', backgroundColor: 'white' }}>
                  <option value="">-- Search & Select Customer --</option>
                  {customersList.map(c => (
                    <option key={c.user_id} value={c.user_id}>{c.full_name} (ID: {c.user_id}) - {c.phone}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Select Booking (Optional)</label>
                <select name='booking_id' value={formData.booking_id || ''} onChange={handleChange} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', backgroundColor: 'white' }}>
                  <option value="">-- Select Booking --</option>
                  {filteredBookings.map(b => (
                    <option key={b.booking_id} value={b.booking_id}>Booking #{b.booking_reference || b.booking_id} ({new Date(b.booking_date).toLocaleDateString()})</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}><label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Warranty Period (e.g., 5 Years)</label><input type='text' name='warranty_period' value={formData.warranty_period || ''} onChange={handleChange} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}><label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Treatment Date</label><input type='date' name='treatment_date' value={formData.treatment_date || ''} onChange={handleChange} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}><label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Treatment Type</label><input type='text' name='treatment_type' value={formData.treatment_type || ''} onChange={handleChange} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}><label style={{ fontWeight: 500, fontSize: '0.875rem' }}>Enquiry No.</label><input type='text' name='enquiry_no' value={formData.enquiry_no || ''} onChange={handleChange} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }} /></div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid #f1f5f9' }}>
                <button type='button' onClick={onClose} style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', cursor: 'pointer' }}>Cancel</button>
                <button type='submit' disabled={loading} style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', backgroundColor: '#2563eb', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FiSave /> {loading ? 'Saving...' : 'Save'}
                </button>
                <button type='button' onClick={handleSaveAndEmail} disabled={loading} style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', backgroundColor: '#059669', color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, justifyContent: 'center' }}>
                  <FiMail /> {loading ? 'Processing...' : 'Save & Email PDF'}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: PDF Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#334155', fontSize: '1.1rem', fontWeight: 600 }}>Live Digital Preview</h3>
            
            <div style={{ 
              flex: 1, 
              backgroundColor: '#f8fafc', 
              borderRadius: '0.5rem', 
              border: '1px solid #cbd5e1', 
              overflowX: 'auto',
              overflowY: 'hidden',
              display: 'flex',
              justifyContent: 'center',
              padding: '1rem',
              position: 'relative',
              minHeight: '400px'
            }}>
              
              {/* Actual Template Container (Scaled down for preview) */}
              <div style={{ width: '800px', transform: 'scale(0.65)', transformOrigin: 'top center', marginBottom: '-190px' }}>
                <div ref={templateRef} style={{ width: '800px' }}>
                  <GuaranteeCardTemplate data={formData} customerName={customerName} />
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
export default GuaranteeCardDataEntry;
