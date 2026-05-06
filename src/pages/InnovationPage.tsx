import React from 'react';
import { motion } from 'motion/react';
import { Brain, Zap, Shield, Car, Cpu } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

import { Link } from 'react-router-dom';

const INNOVATIONS = [
  {
    title: "AI Systems",
    description: "Neural networks trained on over 10 billion miles of driving data to deliver the world's most advanced autonomous system.",
    icon: Brain,
    image: "https://images.unsplash.com/photo-1555255707-c07966488bc7?auto=format&fit=crop&q=80&w=2000",
    path: "/customization"
  },
  {
    title: "Clean Energy",
    description: "Integrated solar and storage solutions designed to power your life sustainably and independently.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2000",
    path: "/energy"
  },
  {
    title: "Autonomous Driving",
    description: "Hardware 4.0 provides 360-degree visibility at up to 250 meters of range for unparalleled safety.",
    icon: Car,
    image: "https://images.unsplash.com/photo-1542124382-e693b483c7e2?auto=format&fit=crop&q=80&w=2000",
    path: "/vehicles"
  },
  {
    title: "Optimus Gen 2",
    description: "Our general-purpose, bi-pedal humanoid robot capable of performing tasks that are unsafe, repetitive or boring.",
    icon: Cpu,
    image: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Optimus-Update-Hero-Desktop.jpg",
    path: "/dashboard"
  },
  {
    title: "Dojo Supercomputer",
    description: "Training neural networks on a massive scale requires massive compute. Dojo is our custom-built AI training supercomputer.",
    icon: Cpu,
    image: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Dojo-Hero-Desktop-v2.jpg",
    path: "/cybersecurity"
  },
  {
    title: "Starlink Integration",
    description: "High-speed, low-latency satellite internet enabling constant connectivity for the entire Tesla ecosystem anywhere on Earth.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=2000",
    path: "/cybersecurity"
  },
  {
    title: "Neuralink Sync",
    description: "Exploring the future of human-machine interfaces to expand human capability through direct neural connection.",
    icon: Brain,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=2000",
    path: "/dashboard"
  },
  {
    title: "Starship Dynamics",
    description: "Revolutionizing aerospace with the most powerful rocket ever built, designed for rapid reusability and Mars colonization.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=2000",
    path: "/cybersecurity"
  }
];

export default function InnovationPage() {
  return (
    <main className="pt-24 min-h-screen bg-tesla-light">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Innovation</h1>
          <p className="text-tesla-gray max-w-2xl mx-auto">Accelerating the world's transition to sustainable energy and advanced intelligence.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INNOVATIONS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={item.path}>
                <Card className="overflow-hidden border-none shadow-xl hover:shadow-2xl transition-shadow group cursor-pointer">
                  <div className="relative h-64">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8">
                      <item.icon className="w-8 h-8 text-white mb-2" />
                      <h2 className="text-2xl font-bold text-white">{item.title}</h2>
                    </div>
                  </div>
                  <CardContent className="p-8 bg-white">
                    <p className="text-tesla-gray leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
