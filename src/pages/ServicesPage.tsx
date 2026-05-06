import React from 'react';
import { motion } from 'motion/react';
import { Settings, Wrench, Zap, Shield, PiggyBank, Bitcoin, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ServicesPage() {
  const services = [
    { title: "Vehicle Servicing", desc: "Mobile Service can complete 80% of repairs at your home or work.", icon: Wrench },
    { title: "Software Updates", desc: "Over-the-air updates introduce new features and improve performance.", icon: Settings },
    { title: "Charging Solutions", desc: "Superchargers and Wall Connectors for seamless energy management.", icon: Zap },
    { title: "Tesla Insurance", desc: "Real-time insurance based on how you drive, using vehicle data.", icon: Shield },
    { title: "Solar Integration", desc: "Seamless residential solar and battery storage ecosystem setup.", icon: Zap },
    { title: "Autopilot Tuning", desc: "Precision calibration of your hardware suite for safer driving.", icon: Settings },
    { title: "Financial Services", desc: "Leasing and loan options tailored for innovation early adopters.", icon: PiggyBank },
    { title: "Crypto Integration", desc: "Direct wallet integration for purchasing vehicles and services.", icon: Bitcoin },
    { title: "Global Logistics", desc: "White-glove delivery to anywhere on the planet with tracking.", icon: Truck },
  ];

  return (
    <main className="pt-24 min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-16">
           <h1 className="text-4xl font-black mb-2 tracking-tight">Our Services</h1>
           <p className="text-tesla-gray">The comprehensive support ecosystem for your Tesla experience.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {services.map((service, index) => (
             <motion.div
               key={service.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.1 }}
               viewport={{ once: true }}
             >
                <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                   <CardHeader>
                      <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4">
                         <service.icon className="w-6 h-6 text-tesla-black" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                      <CardDescription>{service.desc}</CardDescription>
                   </CardHeader>
                   <CardContent>
                      <Button variant="ghost" className="px-0 hover:bg-transparent underline underline-offset-4">Learn More</Button>
                   </CardContent>
                </Card>
             </motion.div>
           ))}
        </div>
      </div>
    </main>
  );
}
