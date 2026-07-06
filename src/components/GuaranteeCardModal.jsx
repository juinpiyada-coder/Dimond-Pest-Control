import React, { useRef, useState } from 'react';
import GuaranteeCardPrint from './GuaranteeCardPrint';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { FiX, FiDownload } from 'react-icons/fi';

const GuaranteeCardModal = ({ booking, onClose }) => {
  const printRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    if (!printRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(printRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Guarantee_Card_${booking.booking_reference || booking.booking_id}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#f8fafc',
        borderRadius: '1rem',
        width: '100%',
        maxWidth: '900px',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600 }}>Warranty Card Preview</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
            <FiX size={24} />
          </button>
        </div>
        
        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem', backgroundColor: '#e2e8f0' }}>
          <div style={{ boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', backgroundColor: 'white', maxWidth: '800px', margin: '0 auto' }}>
            <GuaranteeCardPrint ref={printRef} booking={booking} />
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '1.5rem', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', gap: '1rem', backgroundColor: 'white', borderBottomLeftRadius: '1rem', borderBottomRightRadius: '1rem' }}>
          <button onClick={onClose} style={{ padding: '0.75rem 1.5rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', backgroundColor: 'white', color: '#475569', fontWeight: 500, cursor: 'pointer' }}>
            Cancel
          </button>
          <button onClick={handleDownloadPdf} disabled={downloading} style={{ padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', backgroundColor: '#2563eb', color: 'white', fontWeight: 500, cursor: downloading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FiDownload size={18} /> {downloading ? 'Generating PDF...' : 'Download PDF'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuaranteeCardModal;
