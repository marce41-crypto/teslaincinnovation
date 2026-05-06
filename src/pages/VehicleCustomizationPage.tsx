import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Zap, Shield, ArrowRight, CheckCircle2, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useAuth } from '@/AuthContext';
import { BRANDED_PRIMARY_COLOR, DEPOSIT_PLANS } from '@/constants';
import NowPayPortal from '@/components/NowPayPortal';

const MODELS = [
  { 
    id: 'model-s', 
    name: 'Model S', 
    price: 74990, 
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-S-Main-Hero-Desktop-v2.jpg',
    specs: { range: '405 mi', speed: '1.99s', top: '200 mph' }
  },
  { 
    id: 'model-3', 
    name: 'Model 3', 
    price: 38990, 
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-3-Desktop-US.png',
    specs: { range: '341 mi', speed: '2.9s', top: '163 mph' }
  },
  { 
    id: 'cybertruck', 
    name: 'Cybertruck', 
    price: 79990, 
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Cybertruck-Desktop.jpg',
    specs: { range: '340 mi', speed: '2.6s', top: '112 mph' }
  }
];

const COLORS = [
  { name: 'Pearl White Multi-Coat', code: '#f0f0f0', price: 0 },
  { name: 'Solid Black', code: '#111111', price: 1500 },
  { name: 'Ultra Red', code: '#a01a1a', price: 2000 },
  { name: 'Deep Blue Metallic', code: '#1b2b5a', price: 1500 },
  { name: 'Stealth Grey', code: '#3d3d3d', price: 1000 }
];

export default function VehicleCustomizationPage() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const { user, userBalance, updateBalance, addTransaction } = useAuth();

  const totalPrice = selectedModel.price + selectedColor.price;
  const depositAmount = DEPOSIT_PLANS[0].amount;

  const handleOrder = async () => {
    if (!user) {
      alert("Please sign in to place an order.");
      return;
    }
    if (userBalance < depositAmount) {
      alert(`Strategic balance insufficient. Opening Secure Injection Portal for $${depositAmount.toLocaleString()}...`);
      setShowPayment(true);
      return;
    }

    const confirmed = confirm(`Confirm $${depositAmount.toLocaleString()} strategic deposit for your ${selectedModel.name} order?`);
    if (confirmed) {
      try {
        await updateBalance(-depositAmount);
        await addTransaction({
          id: `ord-${Date.now()}`,
          type: 'buy',
          amount: depositAmount,
          date: new Date().toLocaleDateString(),
          status: 'completed',
          method: `Strategic Deposit: ${selectedModel.name}`
        });
        setIsSuccess(true);
      } catch (error) {
        console.error("Order failed:", error);
        alert("Strategic order failed. Contact support.");
      }
    }
  };

  return (
    <>
    <main className="min-h-screen pt-20 bg-white flex flex-col lg:flex-row">
        {/* Left: Visualization */}
        <section className="flex-1 relative bg-neutral-100 flex flex-col">
          <div className="absolute top-10 left-1/2 -translate-x-1/2 text-center z-10">
            <h1 className="text-4xl font-bold tracking-tight mb-2">{selectedModel.name}</h1>
            <div className="flex items-center gap-8 justify-center text-sm font-medium">
               <div className="flex flex-col">
                  <span className="text-xl font-bold">{selectedModel.specs.range}</span>
                  <span className="text-[10px] uppercase opacity-50">Range (est.)</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-xl font-bold">{selectedModel.specs.speed}</span>
                  <span className="text-[10px] uppercase opacity-50">0-60 mph</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-xl font-bold">{selectedModel.specs.top}</span>
                  <span className="text-[10px] uppercase opacity-50">Top Speed</span>
               </div>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center p-12">
            <motion.div 
              key={selectedModel.id + selectedColor.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full max-w-4xl"
            >
              <img 
                src={selectedModel.image} 
                alt={selectedModel.name} 
                className="w-full h-auto object-contain drop-shadow-2xl"
                style={{ 
                   filter: selectedColor.code === '#111111' ? 'brightness(0.5)' : 
                           selectedColor.code === '#a01a1a' ? 'sepia(1) saturate(5) hue-rotate(-50deg)' : 
                           selectedColor.code === '#1b2b5a' ? 'sepia(1) saturate(3) hue-rotate(180deg)' : 
                           'none'
                }}
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="p-8 text-center text-[10px] opacity-40 uppercase tracking-widest">
            * All configuration options are shown for visualization purposes.
          </div>
        </section>

        {/* Right: Controls */}
        <aside className="w-full lg:w-[450px] bg-white p-8 overflow-y-auto">
          <div className="space-y-12">
            {/* Model Selection */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Select Model</h2>
              <div className="grid grid-cols-1 gap-3">
                {MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-xl border-2 transition-all",
                      selectedModel.id === model.id ? "border-blue-600 bg-blue-50/50" : "border-neutral-100 hover:border-neutral-300"
                    )}
                  >
                    <span className="font-bold">{model.name}</span>
                    <span className="text-sm opacity-60">${model.price.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Paint</h2>
              <div className="flex flex-wrap gap-4">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-12 h-12 rounded-full border-4 flex items-center justify-center relative group",
                      selectedColor.name === color.name ? "border-blue-600" : "border-transparent"
                    )}
                    title={color.name}
                  >
                    <div 
                      className="w-full h-full rounded-full shadow-inner" 
                      style={{ backgroundColor: color.code }}
                    />
                    {color.price > 0 && (
                       <span className="absolute -bottom-6 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                         +${color.price}
                       </span>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-center font-bold">{selectedColor.name}</p>
            </div>

            <Separator />

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black">Total</h2>
                <div className="text-right">
                  <p className="text-3xl font-black">${totalPrice.toLocaleString()}</p>
                  <p className="text-xs opacity-40">Includes local taxes & delivery fees</p>
                </div>
              </div>

            {!isSuccess ? (
              <div className="space-y-4">
                 <p className="text-xs text-center opacity-60">Complete your configuration with a non-refundable ${depositAmount} order deposit.</p>
                 <Button 
                   onClick={handleOrder}
                   className="w-full h-14 bg-tesla-black text-white rounded-full font-black text-lg shadow-xl hover:bg-neutral-800 transition-all flex items-center justify-center gap-2"
                 >
                    Confirm Order (${depositAmount})
                    <ArrowRight className="w-5 h-5" />
                 </Button>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-100 p-8 rounded-[2rem] text-center space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
                <div>
                  <h3 className="text-2xl font-bold text-green-800">Order Placed</h3>
                  <p className="text-sm text-green-600">Your configuration has been sent to fulfillment. We'll contact you shortly for delivery scheduling.</p>
                </div>
                <Button className="w-full rounded-full h-14 bg-green-600 text-white font-bold" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</Button>
              </motion.div>
            )}
            </div>

            <div className="space-y-4 pt-10">
               <div className="p-4 bg-neutral-50 rounded-2xl flex items-center gap-4">
                  <Shield className="w-10 h-10 text-tesla-black opacity-10" />
                  <p className="text-[10px] uppercase font-bold text-tesla-gray">Secure Payment & Encrypted Transaction Data</p>
               </div>
            </div>
          </div>
        </aside>
      </main>

      <AnimatePresence>
        {showPayment && (
          <NowPayPortal 
            amount={depositAmount}
            onSuccess={() => {
                setShowPayment(false);
                handleOrder();
            }}
            onCancel={() => setShowPayment(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
