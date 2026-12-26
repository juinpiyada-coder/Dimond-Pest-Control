import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, url, image, type = 'website' }) => {
  const defaultTitle = "Diamond Pest Control | Best Pest Control in Kolkata (Golf Green, Jadavpur, Garia, Salt Lake, Behala)";
  const defaultDesc = "Diamond Pest Control offers government-approved, eco-friendly pest control in Kolkata across Golf Green, Jadavpur, Tollygunge, Garia, Gariahat, Dhakuria, Kasba, Ballygunge, Behala, Salt Lake, New Town & Rajarhat. Safe treatments for termites, cockroaches, bedbugs & rodents.";
  const defaultKeywords = "Pest Control Golf Green, Pest Control Jadavpur, Pest Control Tollygunge, Pest Control Garia, Pest Control Gariahat, Pest Control Dhakuria, Pest Control Kasba, Pest Control Ballygunge, Pest Control Lake Gardens, Pest Control Bansdroni, Pest Control Behala, Pest Control New Alipore, Pest Control Alipore, Pest Control Park Circus, Pest Control Rash Behari, Pest Control Kalighat, Pest Control Santoshpur, Pest Control Joka, Pest Control Dum Dum, Pest Control Salt Lake, Pest Control Rajarhat, Pest Control New Town, Pest Control Kestopur, Pest Control Baguiati, Pest Control Lake Town, Pest Control Shyambazar, Pest Control Maniktala, Pest Control Sealdah, Pest Control Tangra, Pest Control Topsia, Pest control Kolkata, Best pest control Kolkata, Pest control services in Kolkata, Termite control Kolkata, Cockroach control Kolkata, Bed bug treatment Kolkata, Mosquito control Kolkata, Rodent control Kolkata, Ant control Kolkata, Lizard control Kolkata, Bird control Kolkata, Government approved pest control company, Pest control near me, Residential pest control, Commercial pest control, Eco-friendly pest control";
  const siteUrl = "https://diamondpestcontrolpvt.com"; 

  const seoTitle = title 
    ? (title.includes('Diamond Pest Control') ? title : `${title} | Diamond Pest Control Kolkata`) 
    : defaultTitle;
  const seoDesc = description || defaultDesc;
  const seoKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
  const seoUrl = url ? `${siteUrl}${url.startsWith('/') ? url : `/${url}`}` : siteUrl;

  const defaultImage = `${siteUrl}/logo1.png`;
  let seoImage = defaultImage;
  if (image) {
    if (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('data:')) {
      seoImage = image;
    } else if (image.startsWith('/')) {
      if (image === '/logo1.png' || image.startsWith('/assets')) {
        seoImage = `${siteUrl}${image}`;
      } else {
        const apiBase = (import.meta.env.VITE_API_BASE_URL || 'https://dimondpastbe.com/api').replace('/api', '');
        seoImage = `${apiBase}${image}`;
      }
    } else {
      seoImage = `${siteUrl}/${image}`;
    }
  }

  return (
    <Helmet>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDesc} />
      <meta name="keywords" content={seoKeywords} />
      <link rel="canonical" href={seoUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDesc} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:image:secure_url" content={seoImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seoUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDesc} />
      <meta name="twitter:image" content={seoImage} />
    </Helmet>
  );
};

export default SEO;
