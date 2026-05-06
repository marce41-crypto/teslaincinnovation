import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, Package, MapPin, Search, ChevronRight, Quote, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function DeliveryPage() {
  const [trackingId, setTrackingId] = useState('');

  const handleTrack = () => {
    if (trackingId) {
      window.open(`https://usps.ct.ws/`, '_blank');
    }
  };

  return (
    <main className="min-h-screen pt-24 bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Delivery Logistics"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Seamless Delivery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl opacity-80 max-w-2xl mx-auto"
          >
            From our innovation labs directly to your doorstep. Precision logistics for a sustainable future.
          </motion.p>
        </div>
      </section>

      {/* Tracking Section */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <Card className="border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 bg-tesla-black text-white text-center">
            <Package className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <CardTitle className="text-3xl font-bold">Track Your Delivery</CardTitle>
            <CardDescription className="text-white/60">Enter your tracking number to see real-time updates</CardDescription>
          </CardHeader>
          <CardContent className="p-10 space-y-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5" />
                <Input 
                  placeholder="Enter tracking ID (e.g. TSLA-123456789)" 
                  className="h-14 pl-12 bg-neutral-50 rounded-2xl border-none text-lg"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleTrack}
                className="h-14 px-10 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg transition-all"
              >
                Track Now
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="text-center space-y-2">
                <MapPin className="w-6 h-6 mx-auto text-blue-600" />
                <p className="font-bold">Global Reach</p>
                <p className="text-xs text-tesla-gray">Delivering to over 150 countries worldwide.</p>
              </div>
              <div className="text-center space-y-2">
                <Truck className="w-6 h-6 mx-auto text-blue-600" />
                <p className="font-bold">Smart Logistics</p>
                <p className="text-xs text-tesla-gray">Optimized routes for minimal carbon footprint.</p>
              </div>
              <div className="text-center space-y-2">
                <Shield className="w-6 h-6 mx-auto text-blue-600" />
                <p className="font-bold">Secure Transport</p>
                <p className="text-xs text-tesla-gray">Real-time monitoring and advanced asset protection.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-neutral-50 px-6">
        <div className="max-w-4xl mx-auto text-center italic">
          <Quote className="w-12 h-12 mx-auto mb-8 text-neutral-200" />
          <h2 className="text-3xl md:text-4xl font-light text-neutral-700 leading-relaxed mb-8">
            "The goal is to make the logistics of innovation as invisible as the technology itself. When a Tesla product arrives, it's not just a delivery; it's the start of a new journey."
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mb-4" />
          <p className="uppercase tracking-widest font-bold text-sm text-neutral-400">
            Tesla Logistical Excellence Department
          </p>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Our Delivery Process</h2>
          <p className="text-tesla-gray max-w-2xl mx-auto">From production to placement, every step is handled with extreme care and precision.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Allocation", desc: "Your order is allocated to the nearest fulfillment center." },
            { step: "02", title: "Inspection", desc: "rigorous 100-point quality check before departure." },
            { step: "03", title: "Transit", desc: "Secured transport via our electric logistics fleet." },
            { step: "04", title: "Handover", desc: "White-glove delivery experience at your doorstep." }
          ].map((item) => (
            <div key={item.step} className="p-8 bg-white border border-neutral-100 rounded-3xl relative">
              <span className="text-6xl font-black text-neutral-50 absolute -top-4 -left-2 z-0">{item.step}</span>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-tesla-gray">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
