import React from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, ArrowRight, MapPin, Phone, Clock, Award, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

const ServiceLayout = ({ serviceName, title, description, image, features, customKeywords, customDescription }) => {
  const priorityLocations = [
    { zone: 'Primary Service Zones', color: '#dc2626', bg: '#fef2f2', border: '#fecaca', list: ['Golf Green', 'Jadavpur', 'Tollygunge', 'Garia', 'Gariahat', 'Dhakuria', 'Kasba', 'Ballygunge', 'Lake Gardens'] },
    { zone: 'South & Central Kolkata', color: '#ea580c', bg: '#fff7ed', border: '#fed7aa', list: ['Bansdroni', 'Behala', 'New Alipore', 'Alipore', 'Park Circus', 'Rash Behari', 'Kalighat', 'Santoshpur', 'Joka', 'Dum Dum'] },
    { zone: 'North & East Kolkata', color: '#ca8a04', bg: '#fefce8', border: '#fef08a', list: ['Salt Lake', 'Rajarhat', 'New Town', 'Kestopur', 'Baguiati', 'Lake Town', 'Shyambazar', 'Maniktala', 'Sealdah', 'Tangra', 'Topsia'] }
  ];

  const allKeywords = `Pest Control Golf Green, Pest Control Jadavpur, Pest Control Tollygunge, Pest Control Garia, Pest Control Gariahat, Pest Control Dhakuria, Pest Control Kasba, Pest Control Ballygunge, Pest Control Lake Gardens, Pest Control Bansdroni, Pest Control Behala, Pest Control New Alipore, Pest Control Alipore, Pest Control Park Circus, Pest Control Rash Behari, Pest Control Kalighat, Pest Control Santoshpur, Pest Control Joka, Pest Control Dum Dum, Pest Control Salt Lake, Pest Control Rajarhat, Pest Control New Town, Pest Control Kestopur, Pest Control Baguiati, Pest Control Lake Town, Pest Control Shyambazar, Pest Control Maniktala, Pest Control Sealdah, Pest Control Tangra, Pest Control Topsia, ${serviceName} control Kolkata, ${serviceName} treatment Kolkata, best ${serviceName} pest control, ${customKeywords || ''}`;

  const metaDesc = customDescription || `Looking for top-rated ${serviceName} treatment in Kolkata? Diamond Pest Control provides certified, safe, and guaranteed pest eradication across Golf Green, Jadavpur, Tollygunge, Garia, Kasba, Behala, Salt Lake, New Town and all Kolkata areas.`;

  return (
    <div className="service-details-page" style={{ backgroundColor: '#f8fafc' }}>
      <SEO 
        title={`${serviceName} Control & Treatment in Kolkata | Diamond Pest Control`}
        description={metaDesc}
        keywords={allKeywords}
      />

      {/* Header Banner */}
      <div className="page-header" style={{ padding: '60px 0', background: 'linear-gradient(135deg, #1e2682 0%, #1e3a8a 60%, #172554 100%)' }}>
        <div className="container">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '6px', 
              backgroundColor: 'rgba(250, 204, 21, 0.2)', 
              color: '#facc15', 
              padding: '4px 14px', 
              borderRadius: '999px', 
              fontSize: '0.85rem', 
              fontWeight: 700,
              marginBottom: '0.75rem',
              border: '1px solid rgba(250, 204, 21, 0.4)'
            }}>
              <Sparkles size={14} /> Certified Kolkata Pest Control Specialist
            </span>
            <h1 style={{ color: '#ffffff', fontSize: '2.8rem', fontWeight: 800, margin: '0 0 10px 0', letterSpacing: '-0.5px' }}>
              {serviceName} Treatment & Removal
            </h1>
            <p style={{ color: '#93c5fd', fontSize: '1.15rem', textTransform: 'uppercase', letterSpacing: '1px', margin: 0, fontWeight: 600 }}>
              Professional Extermination • 100% Eco-Friendly • Guaranteed Protection
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container" style={{ padding: '4rem 1.25rem 2rem 1.25rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '40px', alignItems: 'flex-start' }}>
          
          {/* Image & Guarantee Card */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', marginBottom: '1.5rem' }}>
              <img src={image} alt={`${serviceName} Control in Kolkata`} style={{ width: '100%', height: '360px', objectFit: 'cover' }} />
            </div>

            {/* Quick Benefits Box */}
            <div style={{ backgroundColor: '#eff6ff', borderRadius: '14px', padding: '1.5rem', border: '1.5px solid #bfdbfe' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <Award size={24} color="#2563eb" />
                <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#1e3a8a' }}>Diamond Service Assurance</h4>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#334155' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={16} color="#16a34a" /> <span>Government Certified & WHO Approved Chemicals</span></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={16} color="#16a34a" /> <span>Safe for Children, Elderly & Household Pets</span></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle size={16} color="#16a34a" /> <span>Warranty Covered with Free Re-treatment</span></li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={16} color="#16a34a" /> <span>Same-Day Rapid Inspection in Kolkata</span></li>
              </ul>
            </div>
          </motion.div>

          {/* Description & Action */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.25rem', lineHeight: 1.2 }}>
              {title}
            </h2>
            <div style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.8, marginBottom: '2rem' }}>
              {description}
            </div>
            
            {/* Features List */}
            <div style={{ marginBottom: '2rem', backgroundColor: '#ffffff', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={20} color="#2563eb" /> Why Choose Diamond Pest Control?
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
                {features.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#334155', fontSize: '0.95rem' }}>
                    <CheckCircle size={18} color="#16a34a" style={{ minWidth: '18px', marginTop: '2px' }} /> 
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link 
                to={`/book?pest=${encodeURIComponent(serviceName)}`} 
                style={{ 
                  flex: 1,
                  minWidth: '220px',
                  padding: '1rem 1.5rem', 
                  fontSize: '1.1rem', 
                  fontWeight: 700,
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(37,99,235,0.25)',
                  transition: 'background-color 0.2s'
                }}
              >
                Book {serviceName} Service <ArrowRight size={20} />
              </Link>

              <a 
                href="tel:+919051931617" 
                style={{ 
                  padding: '1rem 1.5rem', 
                  fontSize: '1.1rem', 
                  fontWeight: 700,
                  backgroundColor: '#facc15',
                  color: '#0f172a',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
              >
                <Phone size={20} /> Call Now
              </a>
            </div>
          </motion.div>
        </div>

        {/* Local Area Coverage & SEO Ranking Section */}
        <div style={{ marginTop: '4.5rem', backgroundColor: '#ffffff', borderRadius: '16px', padding: '2.5rem 2rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#2563eb', backgroundColor: '#eff6ff', padding: '4px 14px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              <MapPin size={15} /> Kolkata Service Network
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.75rem 0' }}>
              Professional {serviceName} Control Across Kolkata & Suburbs
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
              Diamond Pest Control offers rapid on-site inspection and guaranteed {serviceName.toLowerCase()} eradication services in all prime residential and commercial zones across Kolkata.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {priorityLocations.map((group, gIdx) => (
              <div key={gIdx} style={{ backgroundColor: group.bg, borderRadius: '12px', padding: '1.25rem', border: `1px solid ${group.border}` }}>
                <h4 style={{ color: group.color, fontSize: '1rem', fontWeight: 700, margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={16} /> {group.zone}
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {group.list.map((loc, lIdx) => (
                    <span 
                      key={lIdx}
                      style={{
                        backgroundColor: '#ffffff',
                        color: '#1e293b',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid rgba(0,0,0,0.06)',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
                      }}
                    >
                      Pest Control {loc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', padding: '1rem 1.25rem', backgroundColor: '#f8fafc', borderRadius: '10px', border: '1px dashed #cbd5e1', textAlign: 'center', fontSize: '0.875rem', color: '#64748b' }}>
            <strong>Need urgent {serviceName.toLowerCase()} treatment?</strong> Our mobile extermination vans are stationed near Golf Green, Jadavpur, Tollygunge, Garia, Behala, Salt Lake & New Town for express dispatch within 60 minutes.
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServiceLayout;
