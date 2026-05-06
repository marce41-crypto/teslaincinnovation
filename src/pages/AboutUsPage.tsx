import React from 'react';
import { motion } from 'motion/react';
import { Users, Globe, Zap, Cpu } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { CONTACT_EMAIL } from '@/constants';

export default function AboutUsPage() {
  return (
    <main className="pt-24 min-h-screen bg-white">
      <div className="relative h-[60vh] overflow-hidden">
         <img 
           src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-S-Performance-Mobile.jpg" 
           className="w-full h-full object-cover"
           alt="Tesla Mission"
           referrerPolicy="no-referrer"
         />
         <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-white"
            >
               <h1 className="text-5xl md:text-7xl font-black mb-6 uppercase italic tracking-tighter">Our Mission</h1>
               <p className="text-xl md:text-2xl font-light max-w-3xl mx-auto opacity-90">
                 To accelerate the world's transition to sustainable energy.
               </p>
            </motion.div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
               <h2 className="text-4xl font-bold mb-8">Designing the Future</h2>
               <p className="text-tesla-gray text-lg leading-relaxed mb-6">
                 Tesla Innovation is a holistic ecosystem designed to empower humanity through automotive excellence, clean energy, and financial sovereignty. We believe that technology should serve both the individual and the planet.
               </p>
               <p className="text-tesla-gray text-lg leading-relaxed">
                 From the factory floor to your digital wallet, every layer of our platform is architected for maximum security, efficiency, and beauty.
               </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
               {[
                 { label: "Founded", value: "2024", icon: Zap },
                 { label: "Global Reach", value: "190+", icon: Globe },
                 { label: "Community", value: "2M+", icon: Users },
                 { label: "Processing", value: "10B+", icon: Cpu }
               ].map((stat) => (
                 <Card key={stat.label} className="border-none shadow-sm bg-neutral-50 p-6 rounded-3xl">
                    <stat.icon className="w-6 h-6 text-blue-600 mb-4" />
                    <p className="text-2xl font-black">{stat.value}</p>
                    <p className="text-xs uppercase font-bold opacity-40">{stat.label}</p>
                 </Card>
               ))}
            </div>
         </div>

         <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Core Principles</h2>
            <div className="w-20 h-1 bg-tesla-black mx-auto" />
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "First Principles", desc: "We break down every problem to its fundamental truths and build up from there." },
              { title: "Radical Transparency", desc: "Open protocols for our energy grid and financial systems." },
              { title: "Sovereign Empowerment", desc: "Providing the tools for individuals to own their energy and their data." }
            ].map((principle) => (
              <div key={principle.title} className="p-8 border-l border-neutral-200">
                 <h3 className="text-xl font-bold mb-4">{principle.title}</h3>
                 <p className="text-tesla-gray leading-relaxed">{principle.desc}</p>
              </div>
            ))}
         </div>

         <div className="mt-32">
            <div className="text-center mb-16">
               <h2 className="text-4xl font-bold mb-4">Leadership</h2>
               <p className="text-tesla-gray">Driving innovation through visionary leadership. Contact our core team at <span className="text-blue-600 font-bold">{CONTACT_EMAIL}</span></p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                 { name: "Elon Musk", role: "Technoking of Tesla" },
                 { name: "Vaibhav Taneja", role: "Chief Financial Officer" },
                 { name: "Tom Zhu", role: "Senior Vice President, Automotive" },
                 { name: "Omead Afshar", role: "Vice President, West" },
                 { name: "Rosie Rios", role: "Board of Directors" },
                 { name: "Joe Gebbia", role: "Board of Directors" },
                 { name: "Robyn Denholm", role: "Chair of the Board" },
                 { name: "JB Straubel", role: "Board of Directors" },
                 { name: "Kathleen Wilson-Thompson", role: "Board of Directors" },
                 { name: "James Murdoch", role: "Board of Directors" }
               ].map((exec) => (
                 <div key={exec.name} className="p-8 bg-neutral-50 rounded-[2rem] text-center border border-neutral-100 group hover:border-blue-600/30 transition-all">
                    <h4 className="text-xl font-bold mb-1 tracking-tight group-hover:text-blue-600 transition-colors">{exec.name}</h4>
                    <p className="text-xs uppercase font-bold opacity-40 tracking-wider text-blue-600 group-hover:opacity-100 transition-all">{exec.role}</p>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </main>
  );
}
