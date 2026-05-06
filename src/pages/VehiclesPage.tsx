import React from 'react';
import Hero from '@/components/Hero';
import { VEHICLES } from '@/constants';

export default function VehiclesPage() {
  return (
    <main className="snap-container">
      {VEHICLES.map((vehicle) => (
        <Hero 
          key={vehicle.id}
          title={vehicle.name}
          backgroundImage={vehicle.image}
          subtitle={`Custom Order | Lease starting at $299/mo`}
          primaryButtonText="Order Now"
          secondaryButtonText="Demo Drive"
          light={vehicle.id !== 'model-3' && vehicle.id !== 'cybertruck'}
        >
          <div className="mt-8 flex items-center justify-center gap-12 text-white">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-semibold">{vehicle.specs.speed}</span>
              <span className="text-[10px] uppercase opacity-60">0-60 mph</span>
            </div>
            <div className="flex flex-col items-center border-x border-white/20 px-12">
              <span className="text-2xl font-semibold">{vehicle.specs.range}</span>
              <span className="text-[10px] uppercase opacity-60">Range</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-semibold">{vehicle.specs.topSpeed}</span>
              <span className="text-[10px] uppercase opacity-60">Top Speed</span>
            </div>
          </div>
        </Hero>
      ))}
    </main>
  );
}
