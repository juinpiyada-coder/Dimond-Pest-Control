import React, { forwardRef } from 'react';

const GuaranteeCardPrint = forwardRef(({ booking }, ref) => {
  if (!booking) return null;

  const getServiceType = () => {
    if (!booking.service_name) return 'PEST CONTROL TREATMENT';
    return booking.service_name.toUpperCase();
  };

  const getServiceTypeSmall = () => {
    if (!booking.service_name) return 'pest control';
    const name = booking.service_name.toLowerCase();
    if (name.includes('termite')) return 'termite';
    if (name.includes('cockroach')) return 'cockroach';
    if (name.includes('bed bug')) return 'bed bug';
    if (name.includes('rodent')) return 'rodent';
    if (name.includes('ant')) return 'ant';
    return 'pest control';
  };

  const serviceTypeSmall = getServiceTypeSmall();
  const treatmentDate = booking.booking_date 
    ? new Date(booking.booking_date).toLocaleDateString('en-GB') 
    : '___________';

  // Assuming warranty period is standard 1 or 5 years, could be dynamic from a field
  const warrantyPeriod = booking.warranty_period || '1 year';

  return (
    <div ref={ref} style={{
      padding: '40px',
      fontFamily: '"Times New Roman", Times, serif',
      color: '#000',
      backgroundColor: '#fff',
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto',
      boxSizing: 'border-box'
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #000', paddingBottom: '20px' }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', margin: '0 0 10px 0', letterSpacing: '2px' }}>DIAMOND PEST CONTROL</h1>
        <p style={{ fontSize: '14px', margin: '0' }}>
          Head Office: Kolkata-700 032 23/1, Bikramgarh, P.O.- Jadavpur, Kolkata-700 032
        </p>
        <p style={{ fontSize: '14px', margin: '5px 0 0 0' }}>
          Website : www.diamondpestcontrolpvt.com | Email : diamondpestcontrol3@gmail.com
        </p>
      </div>

      {/* Warranty Card Title */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', textDecoration: 'underline', margin: '0 0 10px 0' }}>
          WARRANTY CARD
        </h2>
        <h3 style={{ fontSize: '22px', fontWeight: 'bold', margin: '0' }}>
          {getServiceType()}
        </h3>
      </div>

      {/* Reference & Date */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px', fontSize: '16px' }}>
        <div><strong>Enquiry No. :</strong> {booking.booking_reference || '________________'}</div>
        <div><strong>Date :</strong> {treatmentDate}</div>
      </div>

      {/* Customer Details */}
      <div style={{ marginBottom: '30px', fontSize: '16px', lineHeight: '1.8' }}>
        <div style={{ display: 'flex', marginBottom: '10px' }}>
          <strong style={{ width: '120px' }}>Name :</strong>
          <div style={{ borderBottom: '1px dotted #000', flex: 1 }}>{booking.customer_name || '___________________________'}</div>
        </div>
        <div style={{ display: 'flex', marginBottom: '10px' }}>
          <strong style={{ width: '120px' }}>Address :</strong>
          <div style={{ borderBottom: '1px dotted #000', flex: 1 }}>
             {booking.address_line1 ? `${booking.address_line1}, ${booking.city || ''}` : '__________________________________________________________________'}
          </div>
        </div>
      </div>

      {/* Body Text */}
      <div style={{ fontSize: '18px', lineHeight: '2', textAlign: 'justify', marginBottom: '50px' }}>
        <p>
          We have executed the total {serviceTypeSmall} control and elimination treatment satisfactorily under warranty, and the treatment concluded on <strong>{warrantyPeriod}</strong> against any kind of {serviceTypeSmall} attack whatsoever at your above-mentioned address. Special drilling injection and spray services for {serviceTypeSmall} control have been extensively and effectively carried out to our satisfaction.
        </p>
        <p style={{ marginTop: '20px' }}>
          Assuring you always of our best attention and services at all times.
        </p>
      </div>

      {/* Footer / Signatures */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '80px', fontSize: '16px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ borderTop: '1px solid #000', paddingTop: '10px', width: '200px' }}>
            Customer Signature
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: '10px' }}>For <strong>DIAMOND PEST CONTROL</strong></div>
          <div style={{ height: '50px' }}></div> {/* Space for signature */}
          <div style={{ borderTop: '1px solid #000', paddingTop: '10px', width: '200px' }}>
            Partner / Authorized Signatory
          </div>
        </div>
      </div>
    </div>
  );
});

export default GuaranteeCardPrint;
