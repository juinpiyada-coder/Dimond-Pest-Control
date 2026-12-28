 import React from 'react';
import ServiceLayout from './ServiceLayout';

const Termites = () => {
  return (
    <ServiceLayout
      serviceName="Termites"
      title="Termites - Control Service in Kolkata"
      description={
        <>
          <strong>Different Types of Termites: Identification, Signs and Effective Termite Control</strong>
          <br /><br />
          Termites are among the most destructive household pests. They feed on cellulose found in wood, furniture, paper, cardboard and other materials. A termite infestation can cause serious damage to wooden doors, cupboards, flooring, furniture and even building structures if left untreated.
          <br /><br />
          Understanding the different types of termites is important for identifying an infestation and choosing the right termite treatment. In Kolkata, termites can become a major concern in residential buildings, offices, commercial properties and warehouses.
          <br /><br />

          <strong>1. Subterranean Termites</strong><br />
          <img
            src="/Services/termites/subterranean-termite.jpg"
            alt="Subterranean Termite"
            style={{ width: '100%', maxWidth: '520px', height: 'auto', borderRadius: '10px', margin: '12px 0', display: 'block', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
          />
          Subterranean termites are among the most common and destructive termite species. They generally live underground in colonies and build mud tubes to travel between their nests and food sources.
          <br /><br />
          <strong>Common signs:</strong>
          <ul style={{ paddingLeft: '20px', marginTop: '6px', marginBottom: '10px', listStyleType: 'disc' }}>
            <li>Mud tubes on walls and foundations.</li>
            <li>Hollow-sounding wooden furniture.</li>
            <li>Damaged wooden doors and windows.</li>
            <li>Termite activity near damp areas.</li>
          </ul>
          <strong>Treatment:</strong> Professional soil treatment, drilling and chemical barrier treatment may help control subterranean termite colonies.
          <br /><br />

          <strong>2. Drywood Termites</strong><br />
          <img
            src="/Services/termites/drywood-termite.jpg"
            alt="Drywood Termite"
            style={{ width: '100%', maxWidth: '520px', height: 'auto', borderRadius: '10px', margin: '12px 0', display: 'block', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
          />
          Drywood termites live directly inside dry wooden materials. Unlike subterranean termites, they do not require contact with soil to establish their colonies. They commonly infest wooden furniture, cupboards, doors, window frames and wooden ceilings.
          <br /><br />
          <strong>Common signs:</strong>
          <ul style={{ paddingLeft: '20px', marginTop: '6px', marginBottom: '10px', listStyleType: 'disc' }}>
            <li>Small holes in wooden surfaces.</li>
            <li>Fine, pellet-like termite droppings.</li>
            <li>Hollow or damaged wooden structures.</li>
            <li>Powder-like material near furniture.</li>
          </ul>
          <strong>Treatment:</strong> Targeted wood treatment and professional termite control methods are used depending on the extent of infestation.
          <br /><br />

          <strong>3. Dampwood Termites</strong><br />
          Dampwood termites usually infest wood with high moisture content. They are commonly found in decaying timber, leaking wooden structures and damp areas.
          <br /><br />
          <strong>Common signs:</strong>
          <ul style={{ paddingLeft: '20px', marginTop: '6px', marginBottom: '10px', listStyleType: 'disc' }}>
            <li>Termite activity in wet wood.</li>
            <li>Soft and damaged wooden surfaces.</li>
            <li>Moisture-related wood deterioration.</li>
            <li>Infested timber in poorly ventilated areas.</li>
          </ul>
          <strong>Treatment:</strong> Moisture control, removal of severely damaged wood and suitable professional termite treatment can help prevent further infestation.
          <br /><br />

          <strong>4. Formosan Subterranean Termites</strong><br />
          <img
            src="/Services/termites/formosan-termite.jpg"
            alt="Formosan Subterranean Termite"
            style={{ width: '100%', maxWidth: '520px', height: 'auto', borderRadius: '10px', margin: '12px 0', display: 'block', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
          />
          Formosan termites are an aggressive type of subterranean termite. They live in large colonies and can cause extensive damage to wooden structures. They generally require professional inspection and an appropriate termite management plan.
        </>
      }
      image="/Services/termite-service.png"
      features={[
        "Government Certified agency",
        "24×7 dedicated customer support",
        "Clients are always our first priority",
        "Recognized as the No. 1 brand on Google"
      ]}
    />
  );
};

export default Termites;
