import React from 'react';
import Hero from '@/components/Hero';

export default function EnergyPage() {
  return (
    <main className="snap-container">
      <Hero 
        title="Solar Panels"
        subtitle="Schedule a Virtual Consultation"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-SolarPanels-01-Desktop"
        primaryButtonText="Order Now"
        secondaryButtonText="Learn More"
        light
      />
      <Hero 
        title="Solar Roof"
        subtitle="Produce Clean Energy From Your Roof"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/h_1800,w_2880,c_fit,f_auto,q_auto:best/SR-Hero-Desktop"
        primaryButtonText="Order Now"
        secondaryButtonText="Learn More"
        light
      />
      <Hero 
        title="Powerwall"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Powerwall-Desktop-v2.jpg"
        primaryButtonText="Order Now"
        secondaryButtonText="Learn More"
        light
      />
    </main>
  );
}
