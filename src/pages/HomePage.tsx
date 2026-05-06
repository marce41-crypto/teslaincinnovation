import React from 'react';
import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <main className="snap-container">
      <Hero 
        title="Model Y"
        subtitle="1.99% APR Financing Limited Time Offer"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-Y-Desktop-v2.png"
        primaryButtonText="Order Now"
        secondaryButtonText="Demo Drive"
      />
      <Hero 
        title="Experience Model 3"
        subtitle="Lease starting at $299/mo"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-3-Desktop-US.png"
        video="https://digitalassets.tesla.com/tesla-contents/video/upload/f_auto,q_auto/Model-3-Main-Hero-Video-Desktop-NA.mp4"
        primaryButtonText="Order Now"
        secondaryButtonText="Demo Drive"
        light
      />
      <Hero 
        title="Model X"
        subtitle="From $65,990 After Federal Tax Credit"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-X-Desktop-v2.jpg"
        primaryButtonText="Order Now"
        secondaryButtonText="Demo Drive"
        light
      />
      <Hero 
        title="Model S"
        subtitle="From $68,490 After Est. Gas Savings"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-S-Desktop-v2.jpg"
        primaryButtonText="Order Now"
        secondaryButtonText="Demo Drive"
        light
      />
      <Hero 
        title="Cybertruck"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Cybertruck-Desktop.jpg"
        primaryButtonText="Order Now"
        secondaryButtonText="Learn More"
        light
      />
      <Hero 
        title="Solar Panels"
        subtitle="Schedule a Virtual Consultation"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-SolarPanels-01-Desktop.jpg"
        primaryButtonText="Order Now"
        primaryLink="/energy"
        secondaryButtonText="Learn More"
        secondaryLink="/energy"
        light
      />
      <Hero 
        title="Solar Roof"
        subtitle="Produce Clean Energy From Your Roof"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-SolarRoof-Desktop-v2.jpg"
        primaryButtonText="Order Now"
        primaryLink="/energy"
        secondaryButtonText="Learn More"
        secondaryLink="/energy"
        light
      />
      <Hero 
        title="Powerwall"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Powerwall-Desktop-v2.jpg"
        primaryButtonText="Order Now"
        primaryLink="/energy"
        secondaryButtonText="Learn More"
        secondaryLink="/energy"
        light
      />
      <Hero 
        title="Accessories"
        backgroundImage="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Accessories-Desktop-NA.jpg"
        primaryButtonText="Shop Now"
        primaryLink="/shop"
        secondaryButtonText=""
      />
    </main>
  );
}
