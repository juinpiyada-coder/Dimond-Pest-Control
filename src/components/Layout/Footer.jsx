import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ChevronRight, ShieldCheck, Calendar } from 'lucide-react';
import { FiFacebook, FiTwitter, FiYoutube, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { GiDragonHead } from 'react-icons/gi';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';

const Footer = () => {
  const { menus } = useSelector(state => state.global);
  const footerMenus = (menus || [])
    .filter(m => m.menu_location === 'FOOTER' && m.is_active === 1)
    .sort((a, b) => a.order_index - b.order_index);

  return (
    <footer className="footer" style={{
      background: 'var(--secondary)',
      color: '#e2e8f0',
      paddingTop: '55px',
      position: 'relative',
      borderTop: '3px solid #facc15'
    }}>
      <div className="container footer-container">
        {/* Column 1: Company Branding & Summary */}
        <div className="footer-section">
          <Link 
            to="/" 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '12px', 
              textDecoration: 'none', 
              marginBottom: '1.25rem' 
            }}
          >
            <img 
              src="/logo1.png" 
              alt="Diamond Pest Control Logo" 
              className="logo-img-footer" 
              style={{ 
                height: '48px', 
                width: 'auto', 
                objectFit: 'contain',
                margin: 0,
                filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' 
              }} 
            />
            <span style={{ 
              fontSize: '1.2rem', 
              fontWeight: 800, 
              color: '#ffffff', 
              letterSpacing: '0.3px',
              whiteSpace: 'nowrap',
              display: 'inline-block',
              lineHeight: 1
            }}>
              Diamond <span style={{ color: '#facc15' }}>Pest Control</span>
            </span>
          </Link>

          <p className="footer-text" style={{ 
            fontSize: '0.875rem', 
            lineHeight: '1.55', 
            marginBottom: '1.25rem', 
            color: '#cbd5e1' 
          }}>
            <strong style={{ color: '#ffffff' }}>Complete Protection for Your Home & Business.</strong>
            <br/>
            Trusted partner for safe, eco-friendly pest management solutions across Kolkata and surrounding regions.
          </p>

          {/* Social Links */}
          <div className="social-links" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <motion.a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              whileHover={{ scale: 1.1, backgroundColor: '#1877f2', color: '#ffffff' }} 
              transition={{ duration: 0.2 }} 
              className="social-icon" 
              style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.12)', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <FiFacebook size={16} />
            </motion.a>
            <motion.a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Twitter"
              whileHover={{ scale: 1.1, backgroundColor: '#1da1f2', color: '#ffffff' }} 
              transition={{ duration: 0.2 }} 
              className="social-icon" 
              style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.12)', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <FiTwitter size={16} />
            </motion.a>
            <motion.a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              whileHover={{ scale: 1.1, backgroundColor: '#e1306c', color: '#ffffff' }} 
              transition={{ duration: 0.2 }} 
              className="social-icon" 
              style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.12)', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <FiInstagram size={16} />
            </motion.a>
            <motion.a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="YouTube"
              whileHover={{ scale: 1.1, backgroundColor: '#ff0000', color: '#ffffff' }} 
              transition={{ duration: 0.2 }} 
              className="social-icon" 
              style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.12)', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <FiYoutube size={16} />
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ scale: 1.1, backgroundColor: '#0a66c2', color: '#ffffff' }} 
              transition={{ duration: 0.2 }} 
              className="social-icon" 
              style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.12)', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <FiLinkedin size={16} />
            </motion.a>
          </div>
        </div>
        
        {/* Column 2: Quick Links / Company */}
        <div className="footer-section">
          <h4 className="footer-subtitle" style={{ 
            color: '#facc15', 
            fontSize: '1.05rem', 
            fontWeight: 700, 
            marginBottom: '1rem',
            position: 'relative',
            display: 'inline-block',
            paddingBottom: '0.3rem',
            borderBottom: '2px solid rgba(250, 204, 21, 0.4)'
          }}>
            Company
          </h4>
          <ul className="footer-links" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <li>
              <Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Home
              </Link>
            </li>
            <li>
              <Link to="/about" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> About Us
              </Link>
            </li>
            <li>
              <Link to="/services" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Our Services
              </Link>
            </li>
            <li>
              <Link to="/clients" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Our Clients
              </Link>
            </li>
            <li>
              <Link to="/blog" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Blog & Articles
              </Link>
            </li>
            <li>
              <Link to="/contact" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Contact Us
              </Link>
            </li>
            {footerMenus.map(menu => (
              <li key={menu.menu_id}>
                <Link to={menu.url} style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                  <ChevronRight size={13} color="#facc15" /> {menu.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Featured Services */}
        <div className="footer-section">
          <h4 className="footer-subtitle" style={{ 
            color: '#facc15', 
            fontSize: '1.05rem', 
            fontWeight: 700, 
            marginBottom: '1rem',
            position: 'relative',
            display: 'inline-block',
            paddingBottom: '0.3rem',
            borderBottom: '2px solid rgba(250, 204, 21, 0.4)'
          }}>
            Our Services
          </h4>
          <ul className="footer-links" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <li>
              <Link to="/service/termites" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Termite Control
              </Link>
            </li>
            <li>
              <Link to="/service/cockroaches" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Cockroach Control
              </Link>
            </li>
            <li>
              <Link to="/service/bed-bugs" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Bed Bug Control
              </Link>
            </li>
            <li>
              <Link to="/service/rodents" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Rodent Control
              </Link>
            </li>
            <li>
              <Link to="/service/mosquitoes" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Mosquito Control
              </Link>
            </li>
            <li>
              <Link to="/service/commercial" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Commercial Pest Control
              </Link>
            </li>
            <li>
              <Link to="/service/herbal-pest-control" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Herbal Pest Control
              </Link>
            </li>
          </ul>
        </div>
        
        {/* Column 4: Help & Support */}
        <div className="footer-section">
          <h4 className="footer-subtitle" style={{ 
            color: '#facc15', 
            fontSize: '1.05rem', 
            fontWeight: 700, 
            marginBottom: '1rem',
            position: 'relative',
            display: 'inline-block',
            paddingBottom: '0.3rem',
            borderBottom: '2px solid rgba(250, 204, 21, 0.4)'
          }}>
            Help & Support
          </h4>
          <ul className="footer-links" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <li>
              <Link to="/faq" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Help & FAQ
              </Link>
            </li>
            <li>
              <Link to="/book" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <Calendar size={13} color="#facc15" /> Book an Inspection
              </Link>
            </li>
            <li>
              <Link to="/reviews" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Customer Reviews
              </Link>
            </li>
            <li>
              <Link to="/pricing" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> Pricing Info
              </Link>
            </li>
            <li>
              <Link to="/guide" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ShieldCheck size={13} color="#facc15" /> Pest Guide
              </Link>
            </li>
            <li>
              <Link to="/user-dashboard" style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.875rem', transition: 'all 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'} onMouseLeave={(e) => e.currentTarget.style.color = '#cbd5e1'}>
                <ChevronRight size={13} color="#facc15" /> My Account
              </Link>
            </li>
          </ul>
        </div>
        
        {/* Column 5: Connect With Us */}
        <div className="footer-section">
          <h4 className="footer-subtitle" style={{ 
            color: '#facc15', 
            fontSize: '1.05rem', 
            fontWeight: 700, 
            marginBottom: '1rem',
            position: 'relative',
            display: 'inline-block',
            paddingBottom: '0.3rem',
            borderBottom: '2px solid rgba(250, 204, 21, 0.4)'
          }}>
            Connect With Us
          </h4>
          <ul className="footer-contact" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem', color: '#e2e8f0' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.875rem' }}>
              <MapPin size={18} style={{ minWidth: '18px', marginTop: '2px', color: '#facc15' }} /> 
              <span>23/1 Bikramgarh, Kolkata 700032</span>
            </li>
            <li>
              <a 
                href="tel:+919051931617" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.65rem', 
                  color: '#e2e8f0', 
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#e2e8f0'}
              >
                <Phone size={18} style={{ minWidth: '18px', color: '#facc15' }} /> 
                <span style={{ fontWeight: 600 }}>+91 90519 31617</span>
              </a>
            </li>
            <li>
              <a 
                href="mailto:diamondpestcontrol3@gmail.com" 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.65rem', 
                  color: '#e2e8f0', 
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  wordBreak: 'break-all',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#facc15'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#e2e8f0'}
              >
                <Mail size={18} style={{ minWidth: '18px', color: '#facc15' }} /> 
                <span>diamondpestcontrol3@gmail.com</span>
              </a>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.8rem', color: '#cbd5e1' }}>
              <Clock size={16} style={{ minWidth: '16px', color: '#facc15' }} /> 
              <span>Mon - Sun: 8:00 AM - 9:00 PM</span>
            </li>
          </ul>
          <div style={{ marginTop: '14px', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
            <iframe
              title="Diamond Pest Control Kolkata Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.219166703204!2d88.36210179999999!3d22.4959588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027124b87807cf%3A0x8c12ca2ce9f83fde!2sDIAMOND%20PEST%20CONTROL%20(Pest%20Control%20Service%20In%20Kolkata)!5e0!3m2!1sen!2sin!4v1798384355070!5m2!1sen!2sin"
              width="100%"
              height="180"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom" style={{ 
        borderTop: '1px solid rgba(255, 255, 255, 0.15)', 
        padding: '1.25rem 0', 
        backgroundColor: 'rgba(0, 0, 0, 0.25)' 
      }}>
        <div className="container" style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '1rem' 
        }}>
          <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.875rem' }}>
            Copyright © {new Date().getFullYear()} <strong style={{ color: '#ffffff' }}>Diamond Pest Control</strong>. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              Created and maintained by  
              <a 
                href="https://globeforge.co.in" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <motion.span 
                  whileHover={{ rotate: [0, 15, -15, 10, -10, 0], scale: 1.05 }} 
                  transition={{ duration: 0.6 }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#10b981', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  Globeforge
                  <GiDragonHead size={18} />
                </motion.span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
