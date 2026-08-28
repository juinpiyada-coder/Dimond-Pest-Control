import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle, Phone, Calendar, ShieldCheck, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = [
    'All',
    'General Pest Control',
    'Safety & Chemicals',
    'Termites & Wood Borers',
    'Bed Bugs & Cockroaches',
    'Commercial Services',
    'Pricing & Guarantee'
  ];

  const faqData = [
    {
      category: 'General Pest Control',
      question: 'What types of pests does Diamond Pest Control treat?',
      answer: 'We provide specialized and certified pest control services for all common household and commercial pests including <strong>Termites (Deemak)</strong>, <strong>Cockroaches</strong>, <strong>Bed Bugs</strong>, <strong>Rodents (Rats & Mice)</strong>, <strong>Mosquitoes</strong>, <strong>Ants</strong>, <strong>Wood Borers</strong>, <strong>Flies</strong>, <strong>Lizards</strong>, and <strong>Nuisance Birds</strong>. We also offer 100% Herbal & Eco-Friendly pest control.'
    },
    {
      category: 'General Pest Control',
      question: 'How often should I get pest control done for my home?',
      answer: 'For standard residential apartments and houses, we recommend a <strong>preventive quarterly service (every 3 to 4 months)</strong> or an <strong>Annual Maintenance Contract (AMC)</strong>. For high-risk areas such as kitchens or spaces prone to termites/cockroaches, bi-monthly inspections ensure pest-free living throughout the year.'
    },
    {
      category: 'General Pest Control',
      question: 'How quickly can your technicians visit my property in Kolkata?',
      answer: 'We offer <strong>same-day inspection and emergency dispatch</strong> across Kolkata and adjacent metropolitan zones. Standard bookings are scheduled at your preferred time slot, including weekends and early morning or evening hours.'
    },
    {
      category: 'Safety & Chemicals',
      question: 'Are your pest control treatments safe for babies, pregnant women, and pets?',
      answer: '<strong>Yes, absolutely.</strong> We strictly utilize government-certified, CIB-approved (Central Insecticides Board), and WHO-recommended formulations. We specialize in odorless gel baits and herbal formulations that are completely safe for infants, senior citizens, and household pets without releasing toxic fumes or irritants.'
    },
    {
      category: 'Safety & Chemicals',
      question: 'Do I need to empty my kitchen cabinets or vacate my house during treatment?',
      answer: '<strong>For most treatments (like Cockroach Gel Baiting and Herbal treatments), NO!</strong> You do not need to empty kitchen utensils, move heavy furniture, or leave your house. For specialized treatments such as heavy chemical spraying for bedbugs or intensive wood borer treatments, we may advise temporarily stepping out for 1-2 hours while the room ventilates.'
    },
    {
      category: 'Safety & Chemicals',
      question: 'How long does the treatment take to dry and show noticeable results?',
      answer: 'Surface sprays typically dry completely within <strong>30 to 45 minutes</strong>. Gel baits start working immediately and you will see a massive drop in pest activity within 24 to 48 hours as the active agents eradicate the entire hidden colony.'
    },
    {
      category: 'Termites & Wood Borers',
      question: 'How do you eradicate Termites (Deemak) permanently?',
      answer: 'We employ the industry-standard <strong>DRILL-FILL-SEAL Barrier Treatment</strong>. Our certified specialists drill precise 12mm holes at the junction of walls and floors at 1-foot intervals, inject high-grade termiticide directly into the soil/masonry to eliminate the subterranean termite queen, and seal the holes seamlessly with matching cement. We back this with a multi-year service guarantee.'
    },
    {
      category: 'Termites & Wood Borers',
      question: 'What is the difference between Termites and Wood Borers?',
      answer: 'Termites consume cellulose and build mud tubes along walls and frames. Wood borers are beetles whose larvae bore deep inside timber and furniture, leaving behind pinholes and fine yellow powder (frass). We use high-pressure syringe injection for wood borers to treat deep inside the wood fibers.'
    },
    {
      category: 'Bed Bugs & Cockroaches',
      question: 'Why are DIY sprays not working for Bed Bugs in my bedroom?',
      answer: 'Bed bugs hide deep within mattress seams, electrical sockets, and headboard crevices where standard aerosol sprays cannot penetrate. Moreover, bed bug eggs are impervious to over-the-counter sprays. Diamond Pest Control uses a specialized <strong>two-stage treatment</strong> spaced 15 days apart to eliminate newly hatched nymphs and break the life cycle completely.'
    },
    {
      category: 'Bed Bugs & Cockroaches',
      question: 'How does your odorless Cockroach Gel Baiting work?',
      answer: 'Our technicians place tiny dots of specialized bait in concealed areas (hinges, under sinks, behind appliances). Cockroaches feed on the bait, return to their nests, and spread the active ingredient to the entire colony via the "domino effect", ensuring total eradication without any foul smell or kitchen disruption.'
    },
    {
      category: 'Commercial Services',
      question: 'Do you provide pest management for restaurants, hotels, warehouses, and offices?',
      answer: 'Yes! We manage commercial pest control for corporate offices, food processing units, hotels, hospitals, cloud kitchens, and warehouses. Our commercial plans include thorough audit documentation, pest trend analysis, and full compliance with <strong>FSSAI, HACCP, and ISO hygiene standards</strong>.'
    },
    {
      category: 'Commercial Services',
      question: 'Can you provide services after business hours or during weekends?',
      answer: 'Yes. We accommodate night shifts, after-office hours, and weekend appointments so your daily business operations and customer experience face zero interruption.'
    },
    {
      category: 'Pricing & Guarantee',
      question: 'Do you offer a service warranty or guarantee?',
      answer: '<strong>Yes!</strong> All our single services and AMC contracts come with dedicated service warranties. If target pests reappear during the covered warranty period, our technicians will revisit and re-treat your premises free of charge with no questions asked.'
    },
    {
      category: 'Pricing & Guarantee',
      question: 'How are pest control service charges calculated?',
      answer: 'Pricing is based on the square footage/BHK configuration of your property, the severity of the infestation, and the specific treatment required. We believe in 100% transparent pricing with no hidden charges, and we provide free estimates over the phone or during an initial inspection.'
    },
    {
      category: 'Pricing & Guarantee',
      question: 'How do I book an inspection or treatment?',
      answer: 'You can easily book online via our <a href="/book" style="color: #2563eb; font-weight: 600; text-decoration: underline;">Book Service</a> page, call our customer helpline at <strong>+91 90519 31617</strong>, or drop an email to <strong>diamondpestcontrol3@gmail.com</strong>.'
    }
  ];

  const filteredFaqs = faqData.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesQuery = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="faq-page" style={{ backgroundColor: '#f8fafc', minHeight: '80vh', padding: '3.5rem 0' }}>
      <SEO 
        title="Frequently Asked Questions (FAQ) | Pest Control Kolkata (Golf Green, Jadavpur, Garia, Salt Lake)"
        description="Find answers to common questions about pest control treatments, safety, odorless chemicals, termite warranties, and booking across Golf Green, Jadavpur, Tollygunge, Garia, Kasba, Behala, Salt Lake, New Town & Rajarhat from Diamond Pest Control Kolkata."
        keywords="pest control FAQ, pest control Golf Green, pest control Jadavpur, pest control Garia, pest control Salt Lake, pest control Behala, safe pest control chemicals, termite warranty"
        url="/faq"
      />

      <div className="container" style={{ maxWidth: '1050px', margin: '0 auto', padding: '0 1.25rem' }}>
        
        {/* Hero Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: '#eff6ff',
            color: '#2563eb',
            padding: '6px 16px',
            borderRadius: '999px',
            fontSize: '0.875rem',
            fontWeight: 600,
            marginBottom: '1rem',
            border: '1px solid #bfdbfe'
          }}>
            <HelpCircle size={16} /> Help & Resource Center
          </div>
          
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 800, 
            color: '#0f172a', 
            marginBottom: '1rem',
            letterSpacing: '-0.5px'
          }}>
            Frequently Asked Questions
          </h1>
          
          <p style={{ 
            fontSize: '1.1rem', 
            color: '#64748b', 
            maxWidth: '680px', 
            margin: '0 auto', 
            lineHeight: 1.6 
          }}>
            Have questions about our pest treatments, safety standards, or warranties? Find clear answers from the experts at <strong>Diamond Pest Control</strong>.
          </p>

          {/* Search Box */}
          <div style={{ 
            marginTop: '2rem', 
            maxWidth: '560px', 
            margin: '2rem auto 0 auto', 
            position: 'relative' 
          }}>
            <input 
              type="text" 
              placeholder="Search your question (e.g. termites, safety, warranty)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.9rem 1.2rem 0.9rem 3rem',
                borderRadius: '12px',
                border: '1.5px solid #cbd5e1',
                fontSize: '1rem',
                outline: 'none',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                transition: 'border-color 0.2s, box-shadow 0.2s'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#2563eb';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(37,99,235,0.15)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#cbd5e1';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.04)';
              }}
            />
            <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#64748b',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  padding: '4px 8px'
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div style={{
          display: 'flex',
          gap: '0.6rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '2.5rem'
        }}>
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '0.5rem 1.1rem',
                  borderRadius: '999px',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  border: isSelected ? '1px solid #2563eb' : '1px solid #e2e8f0',
                  backgroundColor: isSelected ? '#2563eb' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#475569',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: isSelected ? '0 2px 8px rgba(37,99,235,0.25)' : 'none'
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3.5rem' }}>
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: isOpen ? '1.5px solid #3b82f6' : '1px solid #e2e8f0',
                    overflow: 'hidden',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    boxShadow: isOpen ? '0 8px 20px -4px rgba(37,99,235,0.08)' : '0 2px 5px rgba(0,0,0,0.02)'
                  }}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    style={{
                      width: '100%',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      gap: '1rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: isOpen ? '#eff6ff' : '#f1f5f9',
                        color: isOpen ? '#2563eb' : '#64748b',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        flexShrink: 0
                      }}>
                        Q
                      </span>
                      <span style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: isOpen ? '#1e3a8a' : '#1e293b'
                      }}>
                        {faq.question}
                      </span>
                    </div>

                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ color: isOpen ? '#2563eb' : '#94a3b8', flexShrink: 0 }}
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{
                          padding: '0 1.5rem 1.25rem 3.5rem',
                          color: '#475569',
                          fontSize: '0.95rem',
                          lineHeight: '1.7',
                          borderTop: '1px solid #f1f5f9',
                          paddingTop: '1rem'
                        }}>
                          <p dangerouslySetInnerHTML={{ __html: faq.answer }} style={{ margin: 0 }} />
                          <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '0.75rem', color: '#94a3b8', backgroundColor: '#f8fafc', padding: '2px 8px', borderRadius: '4px', border: '1px solid #e2e8f0' }}>
                              Category: {faq.category}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', backgroundColor: '#ffffff', borderRadius: '12px' }}>
              <AlertCircle size={44} color="#94a3b8" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>No matching questions found</h3>
              <p style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                We couldn't find anything matching "<strong>{searchQuery}</strong>". Feel free to ask our customer support team directly!
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                style={{
                  padding: '0.6rem 1.25rem',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                View All Questions
              </button>
            </div>
          )}
        </div>

        {/* Still Have Questions CTA */}
        <div style={{
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
          borderRadius: '16px',
          padding: '2.5rem 2rem',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          boxShadow: '0 10px 25px -5px rgba(37,99,235,0.3)'
        }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.75rem' }}>
              <Sparkles size={14} color="#facc15" /> Direct Support
            </div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, margin: '0 0 0.5rem 0', color: '#ffffff' }}>
              Still have a specific question?
            </h3>
            <p style={{ margin: 0, color: '#e0e7ff', fontSize: '0.95rem', maxWidth: '520px', lineHeight: 1.5 }}>
              Our certified pest control specialists are ready to inspect your property and provide tailored solutions.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a 
              href="tel:+919051931617" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#facc15',
                color: '#0f172a',
                padding: '0.75rem 1.4rem',
                borderRadius: '8px',
                fontWeight: 700,
                textDecoration: 'none',
                fontSize: '0.95rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
            >
              <Phone size={18} /> Call +91 90519 31617
            </a>
            <Link 
              to="/book" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#ffffff',
                color: '#1e3a8a',
                padding: '0.75rem 1.4rem',
                borderRadius: '8px',
                fontWeight: 700,
                textDecoration: 'none',
                fontSize: '0.95rem'
              }}
            >
              <Calendar size={18} /> Book Inspection
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FAQ;
