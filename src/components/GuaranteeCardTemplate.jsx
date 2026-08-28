import React from 'react';
const GuaranteeCardTemplate = ({ data, customerName }) => {
  return (
    <div 
      id="guarantee-card-template" 
      style={{
        width: '800px',
        minHeight: '560px',
        background: 'linear-gradient(to right, #facc15, #eab308)',
        padding: '12px',
        fontFamily: '"Times New Roman", Times, serif',
        color: 'black',
        boxSizing: 'border-box'
      }}
    >
      {/* Outer Decorative Border */}
      <div style={{
        border: '4px double #1e3a8a',
        padding: '4px',
        height: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Inner Decorative Border */}
        <div style={{
          border: '2px dashed #2563eb',
          padding: '24px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          boxSizing: 'border-box'
        }}>
          
          {/* Header Section */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            
            {/* Logo */}
            <div style={{ width: '120px' }}>
              <img src="/logo.png" alt="Diamond Pest Control Logo" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} crossOrigin="anonymous" />
            </div>

            {/* Main Title */}
            <div style={{ flex: 1, textAlign: 'center', padding: '0 20px' }}>
              <h1 style={{ margin: 0, color: '#1e3a8a', fontSize: '36px', fontWeight: 'bold' }}>
                DIAMOND PEST CONTROL
              </h1>
              <div style={{ fontSize: '20px', fontWeight: 'bold', margin: '4px 0' }}>Govt. Approved</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', margin: '4px 0' }}>Estd : 1992</div>
              
              <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
                <div style={{ backgroundColor: '#991b1b', color: 'white', padding: '4px 16px', fontWeight: 'bold', fontSize: '18px', borderRadius: '4px', border: '1px solid #7f1d1d' }}>
                  WARRANTY CARD
                </div>
              </div>
              
              <div style={{ color: '#2563eb', fontSize: '18px', fontWeight: 'bold', textDecoration: 'underline', textTransform: 'uppercase' }}>
                {data?.treatment_type || 'TERMITE TREATMENT'}
              </div>
            </div>

            {/* Badges Placeholder */}
            <div style={{ width: '120px', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img src="/pma.png" alt="PMA Badge" style={{ width: '100%', height: '100%', objectFit: 'contain' }} crossOrigin="anonymous" />
                </div>
                <span style={{ fontSize: '10px', fontWeight: 'bold', marginTop: '4px' }}>PMA</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img src="/pcai.png" alt="PCAI Badge" style={{ width: '100%', height: '100%', objectFit: 'contain' }} crossOrigin="anonymous" />
                </div>
                <span style={{ fontSize: '10px', fontWeight: 'bold', marginTop: '4px' }}>PCAI</span>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div style={{ fontSize: '18px', lineHeight: '1.8', flex: 1 }}>
            <div style={{ marginBottom: '16px' }}>
              <strong>To</strong> <span style={{ borderBottom: '1px solid black', display: 'inline-block', width: '300px', paddingLeft: '8px', fontFamily: 'Arial, sans-serif' }}>
                {customerName || (data?.customer_id ? `Customer ID: ${data.customer_id}` : '')}
              </span>
            </div>
            
            <p style={{ margin: '0 0 16px 0', textAlign: 'left' }}>
              We have executed the total termite control and elimination treatment satisfactorily under warranty, and the treatment, concluded on <span style={{ borderBottom: '1px solid black', padding: '0 8px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>{data?.treatment_date || '___________'}</span>, bears a warranty period of <span style={{ borderBottom: '1px solid black', padding: '0 8px', fontWeight: 'bold', fontFamily: 'Arial, sans-serif' }}>{data?.warranty_period || '___ Years'}</span> against any kind of termite/white ant attack whatsoever at your above-mentioned address. Special drilling injection and spray services for termite control have been extensively and effectively carried out to our satisfaction.
            </p>
            
            <p style={{ textAlign: 'center', margin: '24px 0', fontWeight: 'bold' }}>
              Assuring you always of our best attention and services at all times.
            </p>
          </div>

          {/* Footer Address & Signature */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', alignItems: 'flex-end', marginTop: 'auto' }}>
            {/* Left: Address */}
            <div style={{ lineHeight: '1.4' }}>
              <strong>Head Office:</strong><br />
              23/1, Bikramgarh, P.O.- Jadavpur,<br />
              Kolkata - 700 032<br />
              50B, Jadavpur Central Road,<br />
              Kolkata - 700 032<br />
              <strong>Mob. : 9836868444</strong><br />
              <br />
              Subhaspally, Malda
            </div>

            {/* Right: Signature */}
            <div style={{ textAlign: 'center' }}>
              <div>Yours faithfully</div>
              {/* Pseudo-signature */}
              <div style={{ fontFamily: '"Brush Script MT", cursive', fontSize: '36px', color: '#166534', margin: '4px 0', lineHeight: '1' }}>
                B. Kar
              </div>
              <div style={{ fontWeight: 'bold' }}>(B. Kar)</div>
              <div>Partner</div>
              <div style={{ fontWeight: 'bold' }}>For DIAMOND PEST CONTROL</div>
            </div>
          </div>

          {/* Bottom Contact Bar */}
          <div style={{ borderTop: '1px solid rgba(0,0,0,0.2)', marginTop: '16px', paddingTop: '12px', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
            Website : www.diamondpestcontrolpvt.com // Email: diamondpestcontrol3@gmail.com
            <div style={{ fontSize: '28px', color: '#1e3a8a', marginTop: '8px', letterSpacing: '2px', fontFamily: 'Arial, sans-serif' }}>
              Enquiry No. : {data?.enquiry_no || '________________'}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GuaranteeCardTemplate;
