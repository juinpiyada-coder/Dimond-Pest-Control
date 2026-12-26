import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const NewYearPopup = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(12, 74, 110, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '20px',
          }}
          onClick={() => setVisible(false)}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #0C4A6E 0%, #0369A1 60%, #0EA5E9 100%)',
              border: '2px solid #38BDF8',
              borderRadius: '20px',
              padding: '32px 28px',
              maxWidth: '420px',
              width: '100%',
              textAlign: 'center',
              color: '#ffffff',
              boxShadow: '0 20px 50px rgba(3, 105, 161, 0.45)',
            }}
          >
            <button
              onClick={() => setVisible(false)}
              aria-label="Close popup"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'rgba(255, 255, 255, 0.15)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🎉🎅✨</div>
            <h2
              style={{
                fontSize: '1.75rem',
                fontWeight: 800,
                marginBottom: '8px',
                color: '#E0F2FE',
              }}
            >
              Happy New Year!
            </h2>
            <p
              style={{
                fontSize: '1rem',
                color: '#BAE6FD',
                lineHeight: 1.5,
                marginBottom: '18px',
              }}
            >
              Wishing you a safe, healthy, and pest-free year ahead from{' '}
              <strong style={{ color: '#ffffff' }}>Diamond Pest Control</strong>!
            </p>
            <button
              onClick={() => setVisible(false)}
              style={{
                backgroundColor: '#38BDF8',
                color: '#0F172A',
                border: 'none',
                borderRadius: '999px',
                padding: '10px 26px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
              }}
            >
              Continue
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NewYearPopup;
