import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles } from 'lucide-react';

const FifaLoader = () => {
  return (
    <div className="pest-loader-container">
      <style>{`
        .pest-loader-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: linear-gradient(135deg, #0b1138 0%, #1e2682 50%, #0f172a 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 99999;
          font-family: 'Inter', sans-serif;
          overflow: hidden;
        }

        .pest-background-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(37,99,235,0.25) 0%, rgba(250,204,21,0.08) 50%, rgba(0,0,0,0) 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          z-index: 1;
        }

        .loader-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .shield-wrapper {
          position: relative;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .radar-ring {
          position: absolute;
          border-radius: 50%;
          border: 2px solid rgba(250, 204, 21, 0.4);
        }

        .brand-title {
          font-size: 1.75rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: 0.5px;
          margin-bottom: 0.5rem;
        }

        .brand-subtitle {
          font-size: 0.95rem;
          color: #93c5fd;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .loading-bar-wrapper {
          width: 200px;
          height: 4px;
          background-color: rgba(255, 255, 255, 0.15);
          border-radius: 999px;
          overflow: hidden;
          position: relative;
          margin-bottom: 1rem;
        }

        .loading-bar {
          height: 100%;
          width: 50%;
          background: linear-gradient(90deg, #2563eb, #facc15, #10b981);
          border-radius: 999px;
        }

        .trust-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 6px 16px;
          border-radius: 999px;
          color: #cbd5e1;
          font-size: 0.8rem;
          font-weight: 600;
        }
      `}</style>

      {/* Background Ambience */}
      <div className="pest-background-glow"></div>

      <div className="loader-content">
        {/* Animated Santa Claus */}
        <motion.div
          animate={{
            y: [0, -14, 0],
            rotate: [-6, 6, -6],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            fontSize: '3.5rem',
            marginBottom: '0.75rem',
            filter: 'drop-shadow(0 6px 14px rgba(250, 204, 21, 0.4))',
            userSelect: 'none',
          }}
          aria-label="Santa Claus"
        >
          🎅
        </motion.div>

        {/* Animated Shield / Logo Icon */}
        <div className="shield-wrapper">
          {/* Radar Ring 1 */}
          <motion.div 
            className="radar-ring"
            style={{ width: '100%', height: '100%' }}
            animate={{ 
              scale: [1, 1.4, 1],
              opacity: [0.6, 0.08, 0.6],
              borderColor: ['rgba(250, 204, 21, 0.6)', 'rgba(37, 99, 235, 0.4)', 'rgba(250, 204, 21, 0.6)']
            }}
            transition={{ 
              duration: 3.6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />

          {/* Radar Ring 2 */}
          <motion.div 
            className="radar-ring"
            style={{ width: '100%', height: '100%' }}
            animate={{ 
              scale: [1.2, 1.7, 1.2],
              opacity: [0.35, 0, 0.35],
              borderColor: ['rgba(16, 185, 129, 0.5)', 'rgba(250, 204, 21, 0.25)', 'rgba(16, 185, 129, 0.5)']
            }}
            transition={{ 
              duration: 3.6, 
              repeat: Infinity, 
              delay: 0.8,
              ease: "easeInOut" 
            }}
          />

          {/* Center Logo / Shield Container */}
          <motion.div
            style={{
              width: '92px',
              height: '92px',
              backgroundColor: '#ffffff',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(0,0,0,0.4), 0 0 20px rgba(250,204,21,0.25)',
              position: 'relative',
              zIndex: 5
            }}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <img 
              src="/logo1.png" 
              alt="Diamond Pest Control" 
              style={{ width: '56px', height: '56px', objectFit: 'contain' }}
            />
          </motion.div>
        </div>

        {/* Brand Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="brand-title">
            Diamond <span style={{ color: '#facc15' }}>Pest Control</span>
          </div>
          <motion.div 
            className="brand-subtitle"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            Safe • Reliable • Government Certified
          </motion.div>
        </motion.div>

        {/* Progress Bar */}
        <div className="loading-bar-wrapper">
          <motion.div 
            className="loading-bar"
            animate={{ 
              x: ['-100%', '200%']
            }}
            transition={{ 
              duration: 2.8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
        </div>

        {/* Trust Badge */}
        <motion.div 
          className="trust-badge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <ShieldCheck size={16} color="#10b981" />
          <span>Protecting Homes & Businesses in Kolkata</span>
        </motion.div>
      </div>
    </div>
  );
};

export default FifaLoader;
