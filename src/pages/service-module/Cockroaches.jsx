import React from 'react';
import ServiceLayout from './ServiceLayout';

const Cockroaches = () => {
  return (
    <ServiceLayout
      serviceName="Cockroaches"
      title="Professional Cockroach Control Services in Kolkata"
      description={
        <>
          Are cockroaches troubling your home, kitchen, office or commercial space? Diamond Pest Control provides professional cockroach control services in Kolkata to help protect your property from unwanted pests.
          <br /><br />
          Cockroaches can spread germs, contaminate food and create unhygienic conditions. Our professional pest control solutions are designed to target cockroach infestations, including hidden breeding and nesting areas.
          <br /><br />
          With over 30 years of experience, Diamond Pest Control offers reliable and effective cockroach management solutions for residential and commercial properties.
          <br /><br />
          <strong>Why Choose Diamond Pest Control?</strong><br />
          • 30+ years of pest control experience.<br />
          • Professional and trained technicians.<br />
          • Effective cockroach treatment solutions.<br />
          • Residential and commercial pest control.<br />
          • Treatment for kitchens, bathrooms and drainage areas.<br />
          • Affordable pest control packages.<br />
          • Customer-focused service across Kolkata.
          <br /><br />
          <strong>Types of Cockroaches We Control</strong><br />
          • German Cockroaches<br />
          • American Cockroaches<br />
          • Oriental Cockroaches<br />
          • Brown-Banded Cockroaches
          <br /><br />
          <strong>Our Cockroach Treatment Process</strong><br />
          1. <strong>Inspection:</strong> We identify cockroach activity and potential hiding places.<br />
          2. <strong>Treatment:</strong> We apply suitable professional pest control methods based on the infestation.<br />
          3. <strong>Targeted Application:</strong> Special attention is given to kitchen cabinets, cracks, corners, drains and other hiding areas.<br />
          4. <strong>Prevention Guidance:</strong> We provide practical recommendations to reduce future cockroach infestations.
        </>
      }
      image="/Services/cockroach-service.png"
      features={[
        "Government Certified agency",
        "24×7 dedicated customer support",
        "Clients are always our first priority",
        "Recognized as the No. 1 brand on Google"
      ]}
    />
  );
};

export default Cockroaches;
