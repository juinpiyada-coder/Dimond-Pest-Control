import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home as HomeIcon, Video, Grid, User, ShoppingCart, MapPin, Search, Menu, X, ArrowRight, Bug, Activity, Shield, Clock, ThumbsUp, Star, ChevronDown, ChevronLeft, ChevronRight, CheckCircle2, PhoneCall, Quote, Building, Bird, Leaf, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { GiRat, GiAnt } from 'react-icons/gi';
import { FaBug, FaBugs, FaMosquito, FaLocust } from 'react-icons/fa6';
import { FaBed, FaAndroid } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import { apiCall } from '../utils/api';
import CookieConsent from '../components/CookieConsent';
import Chatbot from '../components/Chatbot';
import SEO from '../components/SEO';

import slider1 from '../assets/slider/slider-1.png';
import slider2 from '../assets/slider/slider-2.png';
import slider3 from '../assets/slider/slider-3.png';
import slider4 from '../assets/slider/slider-4.png';
import slider5 from '../assets/slider/slider-5.png';

const AnimatedCounter = ({ end, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const nodeRef = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp = null;
    const duration = 2000;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      // Use easeOut cubic easing for a smoother finish
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
};

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();


  const sliderImages = [slider1, slider2, slider3, slider4, slider5];
  const [currentSlide, setCurrentSlide] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const servicesPerPage = 6;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);


  const { data: services = [], isLoading: loading } = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const data = await apiCall('/services');
      return Array.isArray(data) ? data : [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews'],
    queryFn: async () => {
      const [revData, usersData] = await Promise.all([
        apiCall('/reviews'),
        apiCall('/users')
      ]);
      if (Array.isArray(revData) && Array.isArray(usersData)) {
        return revData
          .filter(r => r.status === 'APPROVED' || !r.status)
          .map(r => {
            const user = usersData.find(u => u.user_id === r.customer_id);
            return {
              ...r,
              customer_name: user ? user.full_name : 'Customer'
            };
          });
      }
      return [];
    },
    staleTime: 5 * 60 * 1000,
  });

  const pestCategories = [
    { name: "Cockroaches", path: "cockroaches", icon: <FaBugs size={32} color="#2A329F" /> },
    { name: "Termites", path: "termites", icon: <FaBug size={32} color="#2A329F" /> },
    { name: "Bed Bugs", path: "bed-bugs", icon: <FaBed size={32} color="#2A329F" /> },
    { name: "Rodents", path: "rodents", icon: <GiRat size={32} color="#2A329F" /> },
    { name: "Mosquitoes", path: "mosquitoes", icon: <FaMosquito size={32} color="#2A329F" /> },
    { name: "Ants", path: "ants", icon: <GiAnt size={32} color="#2A329F" /> },
    { name: "Wood Borer", path: "wood-borer", icon: <FaLocust size={32} color="#2A329F" /> },
    { name: "Bird Control", path: "bird-control", icon: <Bird size={32} color="#2A329F" /> },
    { name: "Fly Control", path: "fly-control", icon: <FaBug size={32} color="#2A329F" /> },
    { name: "Commercial", path: "commercial", icon: <Building size={32} color="#2A329F" /> },
    { name: "General", path: "general", icon: <Shield size={32} color="#2A329F" /> },
    { name: "Home Service", path: "home-service", icon: <HomeIcon size={32} color="#2A329F" /> },
    { name: "Lizard Control", path: "lizard-control", icon: <Bug size={32} color="#2A329F" /> },
    { name: "Herbal Pest Control", path: "herbal-pest-control", icon: <Leaf size={32} color="#2A329F" /> },
  ];


  const [openFaq, setOpenFaq] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, review_text: '' });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const loggedInUser = JSON.parse(localStorage.getItem('user') || 'null');

  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    // Show the popup notice after a short delay every time the home page is visited
    const timer = setTimeout(() => setShowNotice(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const closeNotice = () => {
    setShowNotice(false);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!loggedInUser) {
      alert("Please login to submit a review.");
      navigate('/auth');
      return;
    }
    if (!reviewForm.review_text.trim()) {
      alert("Please enter a review.");
      return;
    }
    setIsSubmittingReview(true);
    try {
      const payload = {
        customer_id: loggedInUser.user_id,
        rating: reviewForm.rating,
        review_text: reviewForm.review_text
      };
      const res = await apiCall('/reviews', 'POST', payload);
      if (res && !res.error) {
        alert("Review submitted successfully! It will be visible after approval.");
        setReviewForm({ rating: 5, review_text: '' });
      } else {
        alert(res?.error || "Failed to submit review.");
      }
    } catch (error) {
      alert(error.message || "Error submitting review.");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const toggleFaq = (index) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };

  const testimonials = reviews.length > 0 ? reviews.map(r => ({
    name: r.customer_name,
    text: r.review_text,
    rating: r.rating || 5
  })) : [
    { name: "Angan Chakraborty", text: "Excellent!! From start to finish, the communication was excellent, and they addressed all my concerns promptly. I highly recommend their services to anyone in need of reliable pest control solutions.", rating: 5 },
    { name: "AJIT Yadav", text: "Exceptional service! Diamond Pest Control Pvt Ltd exceeded my expectations. Their team was professional, knowledgeable, and efficient.", rating: 5 },
    { name: "Rinky Chowdhury", text: "I recently booked their services for bedbugs. They are punctual and very fast at replying. I am very much happy with their performance.", rating: 5 }
  ];

  const faqs = [
    { 
      question: "1. What types of pests does Diamond Pest Control treat?", 
      answer: "We offer certified treatments for all common pests including <strong>Termites (Deemak)</strong>, <strong>Cockroaches</strong>, <strong>Bed Bugs</strong>, <strong>Rodents (Rats & Mice)</strong>, <strong>Mosquitoes</strong>, <strong>Ants</strong>, <strong>Wood Borers</strong>, <strong>Lizards</strong>, and <strong>Commercial Pest Management</strong>." 
    },
    { 
      question: "2. Are your chemicals and treatments safe for children and pets?", 
      answer: "<strong>Yes, 100% safe.</strong> We strictly use government-approved (CIB & WHO certified), eco-friendly, and odorless formulations that provide maximum pest protection without posing health risks to family members, seniors, or pets." 
    },
    { 
      question: "3. Do I need to vacate my house or empty the kitchen during treatment?", 
      answer: "For general cockroach and herbal treatments, <strong>no vacation or kitchen emptying is necessary</strong>. Our odorless gel baiting technology allows you to carry on your daily routine completely undisturbed." 
    },
    { 
      question: "4. How often are pest control treatments recommended?", 
      answer: "We recommend a preventive quarterly service (every 3 to 4 months) or an <strong>Annual Maintenance Contract (AMC)</strong> for year-round protection against recurring infestations." 
    },
    { 
      question: "5. Do you provide a service warranty or guarantee?", 
      answer: "<strong>Yes, absolutely.</strong> All our services come with dedicated warranties. If target pests reappear during the guarantee period, our experts will re-treat your premises free of charge." 
    },
    { 
      question: "6. How quickly can your technicians visit my property in Kolkata?", 
      answer: "We offer <strong>same-day inspection and emergency dispatch</strong> across Kolkata and surrounding areas with flexible booking slots suited to your convenience." 
    }
  ];

  const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };
  const fadeInLeft = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } } };
  const fadeInRight = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } } };
  const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };

  // Pagination calculations
  const processedServices = services.map(s => {
    const sName = s?.service_name?.toLowerCase() || '';
    let newService = { ...s };
    if (sName.includes('herbal')) {
      newService.path = "herbal-pest-control";
      newService.base_price = "0";
    }
    if (sName.includes('lizard')) {
      newService.path = "lizard-control";
    }
    return newService;
  });

  const combinedServices = [
    { service_name: "General Pest Control", description: "Comprehensive pest control coverage designed to keep your home safe from common household pests.", service_image: "Services/general-service.png", base_price: "0", path: "general" },
    ...processedServices.filter(s => s?.service_name?.toLowerCase() !== 'general pest control')
  ];
  const indexOfLastService = currentPage * servicesPerPage;
  const indexOfFirstService = indexOfLastService - servicesPerPage;
  const currentServices = combinedServices.slice(indexOfFirstService, indexOfLastService);
  const totalPages = Math.ceil(combinedServices.length / servicesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="fk-home-container">
      <SEO
        title="Best Pest Control in Kolkata | Pest Control Golf Green, Jadavpur, Garia, Salt Lake, Behala"
        description="Diamond Pest Control is Kolkata's top-rated pest control service. Fast, safe, and certified extermination across Golf Green, Jadavpur, Tollygunge, Garia, Gariahat, Kasba, Behala, Salt Lake, New Town, Rajarhat & Dum Dum."
        keywords="Pest Control Golf Green, Pest Control Jadavpur, Pest Control Tollygunge, Pest Control Garia, Pest Control Gariahat, Pest Control Dhakuria, Pest Control Kasba, Pest Control Ballygunge, Pest Control Lake Gardens, Pest Control Bansdroni, Pest Control Behala, Pest Control New Alipore, Pest Control Alipore, Pest Control Park Circus, Pest Control Rash Behari, Pest Control Kalighat, Pest Control Santoshpur, Pest Control Joka, Pest Control Dum Dum, Pest Control Salt Lake, Pest Control Rajarhat, Pest Control New Town, Pest Control Kestopur, Pest Control Baguiati, Pest Control Lake Town, Pest Control Shyambazar, Pest Control Maniktala, Pest Control Sealdah, Pest Control Tangra, Pest Control Topsia, pest control Kolkata, best pest control Kolkata"
        url="/"
      />

      {/* Sidebar Overlay */}
      <div
        className={`fk-sidebar-overlay ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`fk-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="fk-sidebar-header">
          <div className="fk-sidebar-avatar"><User size={24} /></div>
          <div>
            <div style={{ fontWeight: 'bold' }}>Hello, User</div>
            <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Login / Sign Up</div>
          </div>
          <X
            size={24}
            style={{ marginLeft: 'auto', cursor: 'pointer' }}
            onClick={() => setIsSidebarOpen(false)}
          />
        </div>
        <ul className="fk-sidebar-menu">
          <li className="fk-sidebar-menu-item" style={{ background: '#f0f0f0', color: '#666', fontSize: '0.9rem', padding: '10px 20px' }}>
            PEST CATEGORIES
          </li>
          {pestCategories.map((cat, idx) => (
            <Link key={idx} to={`/service/${cat.path}`} className="fk-sidebar-menu-item" onClick={() => setIsSidebarOpen(false)}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px' }}>
                {React.cloneElement(cat.icon, { size: 20, color: "#878787" })}
              </div>
              {cat.name} Treatment
            </Link>
          ))}
          <li className="fk-sidebar-menu-item" style={{ background: '#f0f0f0', color: '#666', fontSize: '0.9rem', padding: '10px 20px' }}>
            QUICK LINKS
          </li>
          <Link to="/about" className="fk-sidebar-menu-item" onClick={() => setIsSidebarOpen(false)}>
            <Activity size={20} color="#878787" /> About Us
          </Link>
          <Link to="/contact" className="fk-sidebar-menu-item" onClick={() => setIsSidebarOpen(false)}>
            <Shield size={20} color="#878787" /> Customer Support
          </Link>
        </ul>
      </div>



      {/* Hero Slider */}
      <div className="hero-slider-container">
        {sliderImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index + 1}`}
            className="hero-slider-img"
            style={{ opacity: currentSlide === index ? 1 : 0 }}
          />
        ))}
        {/* Slider Dots */}
        <div className="hero-slider-dots">
          {sliderImages.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="slider-dot"
              style={{
                backgroundColor: currentSlide === index ? 'var(--primary, #FFEE00)' : 'rgba(255,255,255,0.6)',
                transform: currentSlide === index ? 'scale(1.2)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>

      {/* App Download Banner */}
      <section style={{ backgroundColor: '#2A329F', color: 'white', padding: 'clamp(30px, 5vw, 50px) 20px', textAlign: 'center', margin: '20px auto', borderRadius: 'clamp(10px, 3vw, 20px)', maxWidth: '95%' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', marginBottom: '15px', fontWeight: '800', lineHeight: 1.2, color: '#ffffff' }}>Experience Seamless Booking</h2>
          <p style={{ fontSize: 'clamp(0.9rem, 3vw, 1.1rem)', marginBottom: '30px', opacity: 0.9, lineHeight: 1.5 }}>Download the Diamond Pest Control app for exclusive offers, faster service requests, and easy booking tracking directly from your phone.</p>
          <a href="/app/app-release.apk" download className="btn" style={{ backgroundColor: '#FFEE00', color: '#1e293b', padding: 'clamp(10px, 2vw, 14px) clamp(20px, 4vw, 35px)', borderRadius: '30px', fontWeight: 'bold', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)', transition: 'transform 0.2s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            <FaAndroid size={24} color="#10b981" /> Download Our App
          </a>
        </div>
      </section>



      {/* Inspection Section */}
      <section className="inspection-section" style={{ padding: '60px 20px', background: 'linear-gradient(135deg, var(--secondary, #2A329F) 0%, #1e2475 100%)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, opacity: 0.1, transform: 'scale(1.5) translate(10%, -10%)' }}>
          <Shield size={400} />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '30px' }}>
          <div style={{ flex: '1 1 500px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '15px', lineHeight: 1.2, color: 'white' }}>Book a Property Pest Inspection</h2>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '25px', maxWidth: '600px', lineHeight: 1.6 }}>
              Get a thorough inspection across Kolkata with a clear written treatment plan and upfront pricing—backed by 30+ years of field experience.
            </p>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <Link to="/book" className="btn" style={{ backgroundColor: 'var(--primary, #FFEE00)', color: '#1e293b', fontWeight: 'bold', padding: '12px 25px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <CheckCircle2 size={20} /> Book Inspection
              </Link>
              <Link to="/contact" className="btn" style={{ backgroundColor: 'transparent', color: 'white', fontWeight: 'bold', padding: '12px 25px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', border: '2px solid white', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'var(--secondary, #2A329F)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'white'; }}>
                <PhoneCall size={20} /> Contact Us Now
              </Link>
            </div>
          </div>

          <div style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', padding: '30px', borderRadius: '20px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', width: '100%', maxWidth: '400px' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '10px', color: 'white' }}>What to expect?</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}><Search size={24} color="var(--primary, #FFEE00)" style={{ flexShrink: 0, marginTop: '2px' }} /> <span>Thorough property assessment inside and out</span></li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}><Bug size={24} color="var(--primary, #FFEE00)" style={{ flexShrink: 0, marginTop: '2px' }} /> <span>Identification of pest types and entry points</span></li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}><Shield size={24} color="var(--primary, #FFEE00)" style={{ flexShrink: 0, marginTop: '2px' }} /> <span>Tailored protection plan and cost estimate</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>



      {/* Custom Products Section */}
      <section className="custom-services-section" style={{ padding: '60px 20px', backgroundColor: '#f8fafc' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h4 style={{ color: 'var(--secondary, #2A329F)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px', fontSize: '0.9rem' }}>Our Services</h4>
          <h2 style={{ fontSize: '2.4rem', color: '#1e293b', fontWeight: '800', lineHeight: 1.2 }}>Pest Control Services in Kolkata</h2>
          <p style={{ color: '#64748b', maxWidth: '600px', margin: '15px auto 0', fontSize: '1.05rem', lineHeight: 1.6 }}>Targeted treatments for termites, cockroaches, bed bugs, rodents, and mosquitoes across homes and commercial spaces.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', maxWidth: '1200px', margin: '0 auto' }}>
          {currentServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % servicesPerPage) * 0.1 }}
              onClick={() => navigate(service.path ? `/service/${service.path}` : `/service/${encodeURIComponent(service.service_name || '')}`)}
              className="service-card-modern"
            >
              <div className="service-card-img-container">
                <img
                  src={service.service_image?.startsWith('/') ? `${(import.meta.env.VITE_API_BASE_URL || '').replace('/api', '')}${service.service_image}?t=${service.updated_at ? new Date(service.updated_at).getTime() : Date.now()}` : (service.service_image || '/logo.png')}
                  alt={service.service_name}
                  className="service-card-img"
                  onError={(e) => { e.target.onerror = null; e.target.src = '/logo.png'; }}
                />
                <div className="service-price-tag">
                  ₹{service.base_price}
                </div>
              </div>
              <div className="service-card-content">
                <h3 className="service-card-title">{service.service_name}</h3>
                <p className="service-card-desc">
                  {service.description || 'Targeted residential and commercial treatment with safe, government-approved formulations.'}
                </p>
                <div className="service-card-footer">
                  <span style={{ color: 'var(--secondary, #2A329F)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.95rem' }}>
                    View Details <ArrowRight size={18} />
                  </span>
                  <div style={{ display: 'flex', gap: '4px', color: '#fbbf24' }}>
                    <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '50px', flexWrap: 'wrap' }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
              <button
                key={number}
                onClick={() => handlePageChange(number)}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: currentPage === number ? 'var(--secondary, #2A329F)' : '#e2e8f0',
                  color: currentPage === number ? 'white' : '#475569',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: currentPage === number ? '0 4px 6px rgba(42, 50, 159, 0.3)' : 'none'
                }}
                onMouseOver={(e) => { if (currentPage !== number) e.currentTarget.style.backgroundColor = '#cbd5e1'; }}
                onMouseOut={(e) => { if (currentPage !== number) e.currentTarget.style.backgroundColor = '#e2e8f0'; }}
              >
                {number}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              style={{
                padding: '0 15px',
                height: '40px',
                borderRadius: '20px',
                border: 'none',
                backgroundColor: currentPage === totalPages ? '#e2e8f0' : 'var(--secondary, #2A329F)',
                color: currentPage === totalPages ? '#94a3b8' : 'white',
                fontWeight: 'bold',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                opacity: currentPage === totalPages ? 0.6 : 1,
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              Next <ArrowRight size={16} />
            </button>
          </div>
        )}
      </section>

      {/* Legacy Content Integrated Below E-commerce layout */}
      <div className="legacy-content-wrapper" style={{ backgroundColor: '#fff' }}>

        {/* Intro Section */}
        <section className="intro-section section-padding container" style={{ marginTop: '20px' }}>
          <div className="intro-grid">
            <div className="intro-text">
              <h4 className="section-subtitle">30+ Years in Kolkata</h4>
              <h2 className="section-title text-left">Diamond Pest Control</h2>
              <p>Dealing with cockroaches, termites, bed bugs, or rodents? Diamond Pest Control provides government-approved, odorless, and long-lasting pest treatments for homes, apartments, offices, and commercial properties across Kolkata.</p>
              <p>Our trained technicians use targeted gel baits, drill-fill-seal anti-termite barriers, and safe formulations that protect your family and pets without disrupting your daily routine.</p>
              <p>Whether you need a one-time treatment or an annual maintenance contract, we inspect your property first and recommend only what is actually needed.</p>
              <div className="intro-actions mt-6">
                <Link to="/contact" className="btn btn-primary"><PhoneCall size={18} /> Call Now</Link>
                <Link to="/pricing" className="btn btn-secondary">Get a quote</Link>
              </div>
            </div>
            <div className="intro-image">
              <img src="/hero-img/hero-1.png" alt="Diamond Pest Control professional" className="featured-image rounded-2xl shadow-2xl" />
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="who-we-are bg-light section-padding">
          <div className="container intro-grid">
            <div className="intro-image">
              <img src="/hero-img/hero-2.png" alt="Pest Control Service" className="featured-image rounded-2xl shadow-2xl" />
            </div>
            <div className="intro-text">
              <h4 className="section-subtitle">WHO WE ARE</h4>
              <h2 className="section-title text-left">Trusted Pest Management Since 1995</h2>
              <p>With over 30 years of hands-on experience in Kolkata, our team handles everything from pre- and post-construction termite protection to kitchen cockroach gel treatments and commercial pest control.</p>
              <ul className="checklist">
                <li><CheckCircle2 className="check-icon" /> Govt-approved, low-odor chemicals</li>
                <li><CheckCircle2 className="check-icon" /> Written service warranty up to 10 years</li>
                <li><CheckCircle2 className="check-icon" /> Trained & verified technicians</li>
                <li><CheckCircle2 className="check-icon" /> Transparent pricing with no hidden fees</li>
              </ul>
              <div>
                <Link to="/about" className="btn btn-primary mt-6">About Us</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Our Achievement Banner */}
        <motion.section className="achievements-banner" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <div className="container">
            <motion.h4 variants={fadeInUp} className="section-subtitle white">OUR ACHIEVEMENT</motion.h4>
            <motion.h2 variants={fadeInUp}>Celebrating Excellence in Pest Control</motion.h2>
            <motion.div variants={staggerContainer} className="achievement-stats">
              <motion.div variants={fadeInUp} className="stat-box"><h3><AnimatedCounter end={40} suffix="k+" /></h3><p>Happy Clients</p></motion.div>
              <motion.div variants={fadeInUp} className="stat-box"><h3><AnimatedCounter end={30} suffix="+" /></h3><p>Years Experience</p></motion.div>
              <motion.div variants={fadeInUp} className="stat-box"><h3><AnimatedCounter end={100} suffix="%" /></h3><p>Safe Chemicals</p></motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Why Choose Us */}
        <section className="why-choose-us bg-light section-padding">
          <div className="container">
            <div className="why-choose-grid">
              <motion.div className="why-choose-text" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
                <motion.h4 variants={fadeInLeft} className="section-subtitle">Why Choose Us</motion.h4>
                <motion.h2 variants={fadeInLeft} className="section-title text-left">Diamond Pest Control</motion.h2>
                <div className="feature-list mt-8">
                  {[
                    { icon: <Shield className="feature-list-icon" />, title: "Experienced Professionals", desc: "Our skilled pest control technicians use modern equipment and proven methods to deliver reliable results." },
                    { icon: <ThumbsUp className="feature-list-icon" />, title: "Safe & Eco-Friendly Solutions", desc: "We use industry-approved chemicals and treatments that are safe for families, pets, and the environment." },
                    { icon: <Star className="feature-list-icon" />, title: "Affordable Pricing", desc: "Transparent pricing with no hidden charges. Customized pest control packages for every budget." },
                    { icon: <Clock className="feature-list-icon" />, title: "Quick Response Time", desc: "We provide fast scheduling and emergency pest control support when you need it most." }
                  ].map((item, idx) => (
                    <motion.div key={idx} variants={fadeInLeft} className="feature-item">
                      <motion.div whileHover={{ rotate: 15, scale: 1.1 }}>{item.icon}</motion.div>
                      <div><h4>{item.title}</h4><p>{item.desc}</p></div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <div className="why-choose-checklist-box shadow-2xl">
                <h3>Our Service Guarantee</h3>
                <ul className="checklist">
                  <li><CheckCircle2 className="check-icon" /> Written warranty on termite treatments</li>
                  <li><CheckCircle2 className="check-icon" /> Odorless, family- & pet-safe options</li>
                  <li><CheckCircle2 className="check-icon" /> Trained, uniformed technicians</li>
                  <li><CheckCircle2 className="check-icon" /> On-time arrival across Kolkata</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials section-padding">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
              <motion.h4 variants={fadeInUp} className="section-subtitle text-center">TESTIMONIALS</motion.h4>
              <motion.h2 variants={fadeInUp} className="section-title text-center">WHAT OUR CLIENT SAYS</motion.h2>
            </motion.div>
            <div className="mt-10" style={{ cursor: 'grab', overflow: 'hidden' }}>
              <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: 30 }} style={{ display: 'flex', gap: '2rem', width: 'max-content' }} whileHover={{ animationPlayState: 'paused' }}>
                {[...testimonials, ...testimonials].map((t, idx) => (
                  <div key={idx} className="testimonial-card shadow-lg" style={{ minWidth: 'min(100vw - 40px, 350px)', maxWidth: '400px', whiteSpace: 'normal', flexShrink: 0 }}>
                    <Quote size={40} className="quote-icon opacity-20" />
                    <div style={{ display: 'flex', gap: '4px', color: '#fbbf24', marginBottom: '10px' }}>
                      {Array.from({ length: t.rating || 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <p className="testimonial-text">"{t.text}"</p>
                    <div className="testimonial-author mt-4">
                      <h4 style={{ fontWeight: 'bold' }}>{t.name}</h4>
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Verified Customer</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Elfsight Google Reviews */}
            <div className="mt-10">
              <div className="elfsight-app-5a24933f-ccb3-4435-a971-a3359490fb39" data-elfsight-app-lazy></div>
            </div>

            {/* Submit Review Form */}
            <div className="mt-12" style={{ maxWidth: '600px', margin: '3rem auto 0', background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', textAlign: 'center' }}>Leave a Review</h3>
              <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Rating</label>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        size={28}
                        fill={star <= reviewForm.rating ? '#fbbf24' : 'none'}
                        color={star <= reviewForm.rating ? '#fbbf24' : '#cbd5e1'}
                        style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                        onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.2)' }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Your Review</label>
                  <textarea
                    value={reviewForm.review_text}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, review_text: e.target.value }))}
                    rows="4"
                    placeholder="Tell us about your experience..."
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', resize: 'vertical' }}
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  style={{ padding: '0.75rem 1.5rem', backgroundColor: 'var(--secondary, #2A329F)', color: 'white', fontWeight: 'bold', border: 'none', borderRadius: '0.5rem', cursor: isSubmittingReview ? 'not-allowed' : 'pointer', opacity: isSubmittingReview ? 0.7 : 1 }}
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>

          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section bg-light section-padding">
          <div className="container faq-container">
            <div className="faq-header">
              <h4 className="section-subtitle">Frequently Asked</h4>
              <h2 className="section-title text-left">Have Any Question?</h2>
              <h3 className="sub-heading mt-4">Residential & Commercial Pest Control in Kolkata</h3>
              <p>Find quick answers about our treatment methods, chemical safety, warranty coverage, and booking process. Need help right away? Call us or send a message.</p>
              <div className="mt-8" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                <Link to="/faq" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>View All FAQs</Link>
              </div>
            </div>
            <motion.div className="faq-list" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={fadeInRight} className={`faq-item ${openFaq === index ? 'active' : ''}`}>
                  <button className="faq-question" onClick={() => toggleFaq(index)}>
                    {faq.question}
                    <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }}>
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>
                  <motion.div initial={false} animate={{ height: openFaq === index ? "auto" : 0, opacity: openFaq === index ? 1 : 0 }} className="faq-answer" style={{ overflow: 'hidden' }}>
                    <p className="py-4" dangerouslySetInnerHTML={{ __html: faq.answer }}></p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>

      <CookieConsent />
      <Chatbot />

      {/* Popup Notice */}
      {showNotice && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 99999,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{
            backgroundColor: 'white', padding: 'clamp(20px, 5vw, 40px) clamp(15px, 4vw, 30px)', borderRadius: '15px',
            maxWidth: '450px', width: '90%', position: 'relative', textAlign: 'center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            maxHeight: '90vh', overflowY: 'auto'
          }}>
            <button
              onClick={closeNotice}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={24} />
            </button>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
              <div style={{ background: 'rgba(42, 50, 159, 0.1)', padding: '15px', borderRadius: '50%' }}>
                <FaAndroid size={40} color="#10b981" />
              </div>
            </div>
            <h2 style={{ color: '#2A329F', marginBottom: '15px', fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', fontWeight: 'bold' }}>Important Notice</h2>
            <p style={{ color: '#333', marginBottom: '25px', fontSize: 'clamp(0.9rem, 3vw, 1.05rem)', lineHeight: 1.5 }}>
              Welcome to Diamond Pest Control! We are excited to announce our new mobile app. Download it now to manage your bookings and get exclusive offers!
            </p>
            <a href="/app/app-release.apk" download onClick={closeNotice} style={{
              backgroundColor: '#2A329F', color: 'white', padding: '12px 25px', borderRadius: '8px',
              textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%',
              fontSize: 'clamp(0.9rem, 3vw, 1rem)'
            }}>
              <FaAndroid size={20} color="#10b981" /> Download App Now
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;