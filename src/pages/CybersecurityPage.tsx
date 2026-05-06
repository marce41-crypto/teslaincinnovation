import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, CheckCircle, Smartphone, Database, Download, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/AuthContext';
import NowPayPortal from '@/components/NowPayPortal';
import { AnimatePresence } from 'motion/react';

export default function CybersecurityPage() {
  const softwareProducts = [
    { 
      id: 'sw-1', 
      name: 'Sentinel AI v4', 
      price: '$299', 
      category: 'Endpoint',
      desc: 'Real-time neural firewall that protects your entire local network from FSD-tier AI threats.',
      features: ['24/7 Monitoring', 'Smart Hub Integration', 'Threat Prediction']
    },
    { 
      id: 'sw-2', 
      name: 'NeuralKey Pro', 
      price: '$149', 
      category: 'Identity',
      desc: 'Biometric password vault with hardware-level encryption synced across all your Tesla devices.',
      features: ['Zero-Knowledge Storage', 'Cross-Device Sync', 'Advanced Recovery']
    },
    { 
      id: 'sw-3', 
      name: 'Innovation VPN+', 
      price: '$99/yr', 
      category: 'Network',
      desc: 'Quantum-resistant tunneling protocol with server nodes located at Tesla high-compute sites.',
      features: ['No-Log Policy', 'Gigabit Speeds', 'Ultra-Low Latency']
    },
    {
      id: 'sw-4',
      name: 'CyberGuard Enterprise',
      price: '$1200',
      category: 'Compliance',
      desc: 'Full-spectrum compliance monitoring for large-scale energy deployments and fleet operations.',
      features: ['Audit Logs', 'Hardware Multi-Sig', 'Role Based Access']
    },
    {
      id: 'sw-5',
      name: 'Dojo Cloud SDK',
      price: '$450',
      category: 'Development',
      desc: 'Integration tools for tapping into the Dojo supercomputer API for custom neural model verification.',
      features: ['API Access', 'Model Validation', 'Compute Credits']
    },
    {
      id: 'sw-6',
      name: 'FSD-Shield',
      price: '$199',
      category: 'Safety',
      desc: 'External sensor diagnostic and protection suite for non-Tesla autonomous systems.',
      features: ['Collision Avoidance', 'Sensor Cleaning', 'Obstacle Hash']
    },
    {
      id: 'sw-7',
      name: 'Optimus OS Kernel',
      price: '$899',
      category: 'Robotics',
      desc: 'Real-time operating system optimized for robotic motion control and neural inference.',
      features: ['Low Latency', 'Neural Processing Unit support', 'Motion SDK']
    },
    {
      id: 'sw-8',
      name: 'Giga-Link Fabric',
      price: '$550',
      category: 'Infrastructure',
      desc: 'High-bandwidth communication protocol for interconnecting multiple Powerwalls and Megapacks.',
      features: ['10Gbps mesh', 'Self-healing topology', 'Cloud sync']
    },
    {
      id: 'sw-9',
      name: 'Tesla Bio-Watch',
      price: '$129',
      category: 'Monitoring',
      desc: 'Advanced biological monitoring service that integrates with vehicle safety systems.',
      features: ['Driver fatigue detection', 'Heart rate tracking', 'Auto-emergency call']
    },
    {
      id: 'sw-10',
      name: 'Neural-Audit v2',
      price: '$399',
      category: 'Compliance',
      desc: 'Automated auditing of AI decision logs for fleet management and regulatory compliance.',
      features: ['Log hashing', 'Transparency reports', 'Multi-region support']
    },
    {
      id: 'sw-11',
      name: 'Starship Avionics SDK',
      price: '$1500',
      category: 'Aerospace',
      desc: 'Development kit for creating custom flight payloads compatible with Starship internal systems.',
      features: ['System telemetry access', 'Payload control', 'Redundant comms']
    },
    {
      id: 'sw-12',
      name: 'Cyber-Vault Cold',
      price: '$249',
      category: 'Security',
      desc: 'Ultra-secure offline storage container for physical hardware keys and sensitive documents.',
      features: ['EMP Shielding', 'Dual-factor physical lock', 'Tamper sensors']
    },
    {
      id: 'sw-13',
      name: 'Tesla Mesh Network',
      price: '$180',
      category: 'Network',
      desc: 'Decentralized local communication network for areas with no cellular or satellite coverage.',
      features: ['Peer-to-peer', 'Encrypted relay', 'High range']
    },
    {
      id: 'sw-14',
      name: 'FSD-Diagnostic Pro',
      price: '$650',
      category: 'Diagnostics',
      desc: 'Deep-level diagnostic tool for uncovering hardware sensor calibration issues and failures.',
      features: ['Raw data access', 'Calibration overrides', 'Performance profiling']
    },
    {
      id: 'sw-15',
      name: 'Tesla Energy Hub',
      price: '$0',
      category: 'Management',
      desc: 'Open-source dashboard framework for managing large scale residential solar deployments.',
      features: ['Custom dashboards', 'API integration', 'Community support']
    },
    {
      id: 'sw-16',
      name: 'Bifrost Protocol',
      price: '$799',
      category: 'Cross-Chain',
      desc: 'Secure bridging between Tesla Innovation internal assets and public blockchain networks.',
      features: ['Fast finality', 'Low fees', 'Audit-ready architecture']
    }
  ];

  const { user, userBalance, updateBalance, addTransaction } = useAuth();
  const [showPayment, setShowPayment] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null);

  const handlePurchase = async (product: any) => {
    const numericPrice = parseInt(product.price.replace('$', '').split('/')[0]);
    if (userBalance < numericPrice) {
      alert("Strategic balance insufficient. Opening Secure Injection Portal...");
      setSelectedProduct({ ...product, numericPrice });
      setShowPayment(true);
      return;
    }

    const confirmed = confirm(`Confirm purchase of ${product.name} for $${numericPrice}?`);
    if (confirmed) {
      try {
        await updateBalance(-numericPrice);
        
        // Notify admin
        await fetch('/api/submit-form', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Strategic CyberUser', 
            email: 'auth@tesla.innovation',
            subject: 'Cybersecurity Software Purchase',
            message: `User purchased ${product.name} for $${numericPrice}.`,
            formType: 'Commerce'
          })
        });

        await addTransaction({
          id: `sw-${Date.now()}`,
          type: 'buy',
          amount: numericPrice,
          date: new Date().toLocaleDateString(),
          status: 'completed',
          method: 'Software Purchase'
        });
        alert(`Successfully purchased ${product.name}! License key has been sent to your email and verified by the Tesla network.`);
      } catch (error) {
        console.error("Purchase failed:", error);
        alert("Purchase failed. Please try again.");
      }
    }
  };

  return (
    <>
    <main className="pt-24 min-h-screen bg-tesla-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="text-center mb-20">
           <motion.div
             initial={{ scale: 0.8, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-blue-500/50"
           >
              <Shield className="w-10 h-10 text-blue-400" />
           </motion.div>
           <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight uppercase italic">Cybersecurity</h1>
           <p className="text-white/60 max-w-2xl mx-auto text-lg">Next-generation protection layers powered by Tesla's distributed AI network.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           {[
             { title: "AES-256 Encryption", desc: "Military grade encryption for all sensitive data stored in our distributed systems.", icon: Lock },
             { title: "AI Threat Detection", desc: "Real-time neural monitoring of network traffic to prevent zero-day vulnerabilities.", icon: Eye },
             { title: "Multi-Factor Ledger", desc: "Blockchain based transaction verification for immutable financial security.", icon: Database }
           ].map((item, index) => (
             <motion.div
               key={item.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.1 }}
               viewport={{ once: true }}
             >
                <Card className="bg-white/5 border-white/10 text-white backdrop-blur-xl h-full p-6 text-center">
                   <item.icon className="w-12 h-12 text-blue-400 mx-auto mb-6" />
                   <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                   <p className="text-white/40 leading-relaxed">{item.desc}</p>
                </Card>
             </motion.div>
           ))}
        </div>

        <section className="mt-32 p-10 bg-gradient-to-r from-blue-900/40 to-black border border-blue-500/30 rounded-[2rem] overflow-hidden relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] -z-10" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                 <h2 className="text-3xl font-bold mb-6 italic">Secure Device Ecosystem</h2>
                 <p className="text-white/60 mb-8 max-w-md">Seamlessly verify your identity using your Tesla vehicle or mobile device as a hardware security key.</p>
                 <div className="space-y-4">
                    {[
                      "Biometric Hardware Authentication",
                      "Distributed Ledger Verification",
                      "Quantum Resistant Layer-1 Storage"
                    ].map(text => (
                      <div key={text} className="flex items-center gap-3">
                         <CheckCircle className="w-5 h-5 text-green-500" />
                         <span className="font-medium text-sm text-white/80">{text}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="flex justify-center">
                 <Smartphone className="w-48 h-48 text-blue-400/20" />
              </div>
           </div>
        </section>
         <section className="mt-32">
            <header className="text-center mb-16">
               <h2 className="text-4xl font-black italic uppercase mb-4 text-white">Security Software</h2>
               <p className="text-white/60">Official Tesla Innovation security tooling for personal and enterprise use.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {softwareProducts.map((p) => (
                 <Card key={p.id} className="bg-white/5 border-white/10 text-white flex flex-col h-full rounded-[2rem] overflow-hidden group hover:border-blue-500/50 transition-all">
                    <CardHeader className="p-8">
                       <div className="flex items-center justify-between mb-4">
                          <div className="space-y-1">
                             <p className="text-[10px] uppercase font-bold text-blue-400 tracking-widest leading-none">{p.category}</p>
                             <CardTitle className="text-xl italic">{p.name}</CardTitle>
                          </div>
                          <Badge className="bg-blue-600/20 text-blue-400 border-none px-3 py-1 font-bold">{p.price}</Badge>
                       </div>
                       <CardDescription className="text-white/40">{p.desc}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-between">
                       <div className="space-y-3 mb-8">
                          {p.features.map(f => (
                            <div key={f} className="flex items-center gap-2 text-xs">
                               <CheckCircle className="w-4 h-4 text-blue-400" />
                               <span className="text-white/60">{f}</span>
                            </div>
                          ))}
                       </div>
                       <Button 
                        onClick={() => handlePurchase(p)}
                        className="w-full bg-white text-black hover:bg-neutral-200 rounded-full h-12 font-bold flex items-center justify-center gap-2 pt-0 pb-0"
                       >
                          Purchase with Wallet
                          <ShoppingCart className="w-4 h-4" />
                       </Button>
                    </CardContent>
                 </Card>
               ))}
            </div>
         </section>
      </div>
    </main>

    <AnimatePresence>
        {showPayment && selectedProduct && (
          <NowPayPortal 
            amount={selectedProduct.numericPrice}
            onSuccess={() => {
                setShowPayment(false);
                handlePurchase(selectedProduct);
            }}
            onCancel={() => setShowPayment(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
