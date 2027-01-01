import React from 'react';
import ServiceLayout from './ServiceLayout';

const Cockroaches = () => {
  return (
    <ServiceLayout
      serviceName="Cockroaches"
      title="Cockroach Control Service"
      description={
        <>
          Cockroaches are more than an unsightly nuisance—they are persistent pests that can affect the hygiene, comfort, and safety of any home or workplace. Because they hide deep inside cracks, drains, and warm appliances during the day, spotting even one or two often means a larger colony is already established nearby.
          <br /><br />
          This page explains how to recognize the most common cockroach types, understand why infestations happen, and see how a structured treatment approach clears them out and keeps them from returning.
          <br /><br />
          <strong>Common Types of Cockroaches</strong><br />
          Knowing which cockroach you are dealing with helps determine the right treatment approach, as different species prefer different hiding spots and environments.
          <br /><br />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', margin: '12px 0 20px' }}>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden', background: '#fff' }}>
              <img src="/Services/german-cockroach.jpg" alt="German Cockroach" style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '10px 12px', fontWeight: 600, fontSize: '0.95rem', color: '#0f172a' }}>German Cockroach</div>
            </div>
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden', background: '#fff' }}>
              <img src="/Services/american-cockroach.jpg" alt="American Cockroach" style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '10px 12px', fontWeight: 600, fontSize: '0.95rem', color: '#0f172a' }}>American Cockroach</div>
            </div>
          </div>
          • <strong>German Cockroach:</strong> Small, light brown to tan, with two dark parallel stripes behind the head. They thrive in warm, humid indoor areas—especially kitchens, behind refrigerators, inside cabinet hinges, and around dishwashers—and reproduce rapidly.<br />
          • <strong>American Cockroach:</strong> Large, reddish-brown insects often found in drains, sewers, basements, and ground-floor utility areas. They frequently travel indoors through plumbing gaps during wet weather or warm nights.<br />
          • <strong>Oriental Cockroach:</strong> Dark brown to nearly black and glossy in appearance. They prefer cool, damp, shaded spaces such as under sinks, near leaking pipes, and inside floor drains.
          <br /><br />
          <strong>Signs of an Infestation</strong><br />
          Because cockroaches are nocturnal, you may notice indirect signs before you see live insects in daylight:<br />
          • <strong>Droppings:</strong> Small black specks resembling ground coffee or black pepper along shelves, drawers, and wall edges.<br />
          • <strong>Odor:</strong> A persistent, musty, or oily smell in enclosed spaces like under-sink cabinets or pantries.<br />
          • <strong>Egg Cases (Oothecae):</strong> Small, oval, brownish capsules tucked into dark corners, behind appliances, or inside cardboard boxes.<br />
          • <strong>Shed Skins:</strong> Thin, translucent exoskeletons left behind as young cockroaches grow.
          <br /><br />
          <strong>Why Cockroaches Settle In</strong><br />
          Even spotless spaces can attract cockroaches if the right conditions are present. They look for three essentials:<br />
          1. <strong>Water:</strong> Dripping faucets, condensation under fridges, standing water in sinks, and damp drain traps.<br />
          2. <strong>Food:</strong> Unsealed dry goods, crumbs behind stoves, grease buildup, pet food left out overnight, and uncovered garbage bins.<br />
          3. <strong>Shelter:</strong> Cluttered storage areas, stacked cardboard boxes, peeling wallpaper, and unsealed gaps around plumbing pipes and electrical outlets.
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
