import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, ShieldCheck, AlertCircle, CheckCircle2, Users, Trophy, BookOpen, Share2, Twitter, Facebook, Link as LinkIcon, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GIVEAWAY_SERIAL_NUMBER, ETH_WALLET_ADDRESS } from '@/constants';
import { useAuth } from '@/AuthContext';
import confetti from 'canvas-confetti';
import { Badge } from '@/components/ui/badge';
import NowPayPortal from '@/components/NowPayPortal';

export default function GiveawaysPage() {
  const { user, userBalance, updateBalance, addTransaction } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [serial, setSerial] = useState('');
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(86400); // 24 hours in seconds
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handlePurchaseCard = async () => {
    const cardPrice = 55;
    if (userBalance < cardPrice) {
      alert("Strategic balance insufficient. Opening Secure Payment Portal...");
      setShowPayment(true);
      return;
    }

    const confirmed = confirm(`Finalize Strategic Activation for $${cardPrice}? This will link your identity to the Innovation Serial Number.`);
    if (confirmed) {
      try {
        await updateBalance(-cardPrice);
        await addTransaction({
          id: `card-${Date.now()}`,
          type: 'buy',
          amount: cardPrice,
          date: new Date().toLocaleDateString(),
          status: 'completed',
          method: 'Network Activation Card'
        });

        // Notify admin
        await fetch('/api/submit-form', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: user?.name || formData.name || 'Anonymous User',
            email: user?.email || formData.email || 'N/A',
            subject: 'Innovation Card Strategic Purchase',
            message: `User assigned Serial: ${GIVEAWAY_SERIAL_NUMBER} after for $${cardPrice} deduction.`,
            formType: 'Giveaway'
          })
        });

        alert(`Strategic Activation Success! Your serial number is: ${GIVEAWAY_SERIAL_NUMBER}. Please paste it into the validation field.`);
        setSerial(GIVEAWAY_SERIAL_NUMBER);
      } catch (error) {
        console.error("Purchase failed:", error);
        alert("Purchase failed. Please try again.");
      }
    }
  };

  const handlePaymentSuccess = async () => {
    setShowPayment(false);
    // Grant serial number directly as if purchased
    setSerial(GIVEAWAY_SERIAL_NUMBER);
    alert(`Strategic Funds Verified! Your Innovation Serial is: ${GIVEAWAY_SERIAL_NUMBER}`);
    
    // Notify admin about direct payment success
    await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name || user?.name || 'Manual Pay User',
          email: formData.email || user?.email || 'N/A',
          subject: 'Innovation Card Direct Payment Success',
          message: `User verified activation after direct wallet injection. Assigned Serial: ${GIVEAWAY_SERIAL_NUMBER}`,
          formType: 'Giveaway'
        })
      });
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Notify admin about entry attempt
    try {
        await fetch('/api/submit-form', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                subject: 'Giveaway Entry Started',
                message: `${formData.name} (${formData.email}) has started the giveaway entry process. Phone: ${formData.phone}`,
                formType: 'Giveaway'
            })
        });
    } catch (e) {
        console.warn("Notification skipped");
    }

    setStep(2);
  };

  const handleSerialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (serial === GIVEAWAY_SERIAL_NUMBER) {
      setStep(3);
      
      // Notify admin about success
      try {
          await fetch('/api/submit-form', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  name: formData.name,
                  email: formData.email,
                  subject: 'Giveaway Winner Verification',
                  message: `${formData.name} has successfully verified their serial number and won high-tier allocation!`,
                  formType: 'Giveaway'
              })
          });
      } catch (e) {
          console.warn("Notification skipped");
      }

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setError('Invalid serial number. Please check and try again.');
    }
  };

  return (
    <main className="pt-24 min-h-screen bg-[#f4f4f4] flex flex-col items-center px-6 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl mb-12 text-center"
      >
        <div className="inline-flex p-3 bg-white rounded-2xl shadow-sm mb-6">
          <Gift className="w-8 h-8 text-red-500" />
        </div>
        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase italic">Strategic Giveaway</h1>
        <p className="text-tesla-gray text-lg max-w-2xl mx-auto">The Tesla Innovation community is awarding 5 lucky members with experimental hardware and TSLA equity.</p>
        
        <div className="mt-8 flex justify-center gap-4">
           <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-neutral-100 flex items-center gap-3">
              <Timer className="w-5 h-5 text-red-500" />
              <span className="font-mono font-bold text-xl">{formatTime(timeLeft)}</span>
           </div>
           <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-neutral-100 flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-xl text-neutral-900">4,821</span>
              <span className="text-xs text-tesla-gray uppercase font-bold">Entries</span>
           </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-7xl">
        {/* Left Column: Rules & Winners */}
        <div className="lg:col-span-4 space-y-8">
           <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden">
             <CardHeader className="bg-neutral-900 text-white p-8">
                <CardTitle className="flex items-center gap-3 italic">
                   <Trophy className="w-6 h-6 text-yellow-400" />
                   Recent Winners
                </CardTitle>
             </CardHeader>
             <CardContent className="p-8 space-y-6">
                {[
                  { name: "Sarah J.", prize: "Model Y", date: "2 days ago", loc: "Austin, TX" },
                  { name: "Michael K.", prize: "$50,000 TSLA", date: "5 days ago", loc: "Berlin, DE" },
                  { name: "Alex R.", prize: "Cyberquad", date: "1 week ago", loc: "Miami, FL" }
                ].map((w, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-neutral-50 pb-4 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-neutral-900">{w.name}</p>
                      <p className="text-xs text-tesla-gray">{w.loc}</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-700 border-none font-bold mb-1">{w.prize}</Badge>
                      <p className="text-[10px] uppercase opacity-40 font-bold">{w.date}</p>
                    </div>
                  </div>
                ))}
             </CardContent>
           </Card>

           <Card className="border-none shadow-sm rounded-[2rem] bg-white">
              <CardHeader>
                 <CardTitle className="flex items-center gap-3 italic">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                    Participation Rules
                 </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-tesla-gray font-medium">
                 <p>1. Must be a registered Innovation member with an active dashboard.</p>
                 <p>2. Entries require a valid 6-digit Innovation Card serial number.</p>
                 <p>3. Winners are selected via our neural-verified randomizer.</p>
                 <p>4. Prizes are non-transferable and subject to regional regulations.</p>
              </CardContent>
           </Card>

           <Card className="border-none shadow-sm rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
              <CardHeader>
                 <CardTitle className="flex items-center gap-3 italic">
                    <Share2 className="w-6 h-6" />
                    Boost Your Odds
                 </CardTitle>
                 <CardDescription className="text-white/60">Share the innovation for an extra entry credit.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3 pt-0">
                 <Button variant="secondary" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl h-12 flex items-center justify-center gap-2">
                    <Twitter className="w-4 h-4 text-sky-400" />
                    Tweet
                 </Button>
                 <Button variant="secondary" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl h-12 flex items-center justify-center gap-2">
                    <Facebook className="w-4 h-4 text-blue-400" />
                    Post
                 </Button>
              </CardContent>
           </Card>
        </div>

        {/* Center/Right Column: Entry Form */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full"
              >
                <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                   <div className="grid grid-cols-1 md:grid-cols-2">
                      <div className="bg-neutral-900 p-12 text-white flex flex-col justify-between">
                         <div>
                            <h2 className="text-3xl font-black italic uppercase mb-6">Entry Portal</h2>
                            <p className="opacity-60 leading-relaxed mb-8">Secure your participation in the next allocation cycle. All entries are encrypted and verified against our strategic database.</p>
                            <div className="space-y-4">
                               <div className="flex items-center gap-3">
                                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">Verification Server: ONLINE</span>
                               </div>
                               <div className="flex items-center gap-3">
                                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">Prize Pool: $2.4M ACTIVE</span>
                               </div>
                            </div>
                         </div>
                         <div className="mt-12 flex items-center gap-4 text-xs font-bold opacity-40 uppercase">
                            <ShieldCheck className="w-5 h-5" />
                            Innovation Multi-Layer Security
                         </div>
                      </div>
                      <div className="p-12 bg-white">
                        <form onSubmit={handleInitialSubmit} className="space-y-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase opacity-40 ml-2 tracking-widest">Full Name</label>
                            <Input 
                              required 
                              placeholder="Legal Name" 
                              className="bg-neutral-50 h-14 rounded-2xl border-none font-medium px-6 focus:ring-2 focus:ring-neutral-200"
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase opacity-40 ml-2 tracking-widest">Innovation Email</label>
                            <Input 
                              required 
                              type="email" 
                              placeholder="email@example.com" 
                              className="bg-neutral-50 h-14 rounded-2xl border-none font-medium px-6 focus:ring-2 focus:ring-neutral-200"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold uppercase opacity-40 ml-2 tracking-widest">Dispatch Phone</label>
                            <Input 
                              required 
                              type="tel" 
                              placeholder="+1 (000) 000-0000" 
                              className="bg-neutral-50 h-14 rounded-2xl border-none font-medium px-6 focus:ring-2 focus:ring-neutral-200"
                              value={formData.phone}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            />
                          </div>
                          <Button type="submit" className="w-full rounded-2xl bg-tesla-black text-white h-16 font-black text-lg hover:scale-[1.02] transition-all shadow-xl shadow-black/10">
                            Continue Entry Process
                          </Button>
                        </form>
                      </div>
                   </div>
                </Card>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full"
              >
                <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden">
                   <div className="h-3 bg-gradient-to-r from-blue-600 to-purple-600" />
                   <div className="p-12 text-center">
                     <div className="inline-flex p-4 bg-blue-50 rounded-3xl mb-6">
                        <ShieldCheck className="w-10 h-10 text-blue-600" />
                     </div>
                     <CardTitle className="text-4xl font-black uppercase italic mb-4">Final Validation</CardTitle>
                     <CardDescription className="text-lg max-w-lg mx-auto">Please authorize your participation by entering the strategic serial number from your physical or digital Innovation Card.</CardDescription>
                     
                     <form onSubmit={handleSerialSubmit} className="mt-12 space-y-8 max-w-sm mx-auto">
                        <div className="space-y-2">
                          <Input 
                            required 
                            placeholder="......" 
                            className="bg-neutral-50 text-center text-4xl tracking-[0.5em] font-black h-24 rounded-[2rem] border-none shadow-inner"
                            value={serial}
                            onChange={(e) => {
                              setSerial(e.target.value);
                              setError('');
                            }}
                          />
                          {error && (
                            <motion.div 
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex items-center gap-2 text-red-500 text-sm mt-4 justify-center bg-red-50 py-2 px-4 rounded-full border border-red-100"
                            >
                              <AlertCircle className="w-4 h-4" />
                              <span className="font-bold uppercase tracking-tight">{error}</span>
                            </motion.div>
                          )}
                        </div>

                        <Button type="submit" className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white h-16 font-black text-xl shadow-xl shadow-blue-600/20">
                          Verify & Complete Entry
                        </Button>

                        <div className="pt-8 border-t border-neutral-100 space-y-6">
                          <div className="text-center">
                            <p className="text-tesla-gray mb-2 text-sm font-medium">Network Authentication Required</p>
                            <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-blue-100 font-bold px-4 py-1">SECURE TRANSACTION</Badge>
                          </div>
                          <Button 
                            type="button"
                            onClick={handlePurchaseCard}
                            className="w-full rounded-2xl bg-neutral-900 text-white h-16 flex items-center justify-center gap-3 font-black text-xl shadow-xl hover:bg-black transition-all"
                          >
                            Purchase Strategic Card ($55)
                            <Zap className="w-5 h-5 text-yellow-400" />
                          </Button>
                          <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                             <p className="text-[10px] uppercase font-black opacity-30 tracking-widest text-center mb-2">Verified Network Wallet</p>
                             <p className="font-mono text-[10px] text-center break-all text-tesla-gray select-all">{ETH_WALLET_ADDRESS}</p>
                          </div>
                        </div>
                     </form>
                   </div>
                </Card>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full"
              >
                <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-green-50">
                  <div className="h-3 bg-green-500" />
                  <CardHeader className="text-center p-12">
                    <div className="mx-auto w-24 h-24 bg-green-100 rounded-[2.5rem] flex items-center justify-center mb-6 border border-green-200 shadow-xl">
                      <CheckCircle2 className="w-12 h-12 text-green-600" />
                    </div>
                    <CardTitle className="text-5xl font-black uppercase italic text-green-900 mb-4">Winner Confirmed!</CardTitle>
                    <CardDescription className="text-xl text-green-800 font-medium">Congratulations {formData.name}, your neural validation is complete.</CardDescription>
                  </CardHeader>
                  <CardContent className="px-12 pb-12 space-y-8 flex flex-col items-center">
                    <div className="bg-white p-10 rounded-[2.5rem] border border-green-200 shadow-xl text-center w-full max-w-lg">
                      <p className="text-xs uppercase font-black opacity-30 tracking-[0.2em] mb-4">Strategic Prize Code</p>
                      <p className="text-6xl font-mono font-black tracking-tighter text-green-700 uppercase leading-none mb-2">TSLA-8821</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                       <div className="bg-white/40 p-8 rounded-[2rem] border border-green-200/50">
                          <p className="font-black text-green-900 uppercase italic mb-4">Strategic Steps</p>
                          <ul className="space-y-3 text-sm text-green-800 font-medium">
                            <li className="flex gap-2">
                               <div className="w-5 h-5 bg-green-200 rounded-full flex items-center justify-center text-[10px] shrink-0">1</div>
                               Screenshot this code for verified dispatch records.
                            </li>
                            <li className="flex gap-2">
                               <div className="w-5 h-5 bg-green-200 rounded-full flex items-center justify-center text-[10px] shrink-0">2</div>
                               Our delivery network will contact {formData.phone} shortly.
                            </li>
                            <li className="flex gap-2">
                               <div className="w-5 h-5 bg-green-200 rounded-full flex items-center justify-center text-[10px] shrink-0">3</div>
                               Processing timeframe: 48 business hours.
                            </li>
                          </ul>
                       </div>

                       <div className="bg-neutral-900 rounded-[2rem] overflow-hidden shadow-2xl relative group cursor-pointer">
                          <img 
                            src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-Y-Desktop-US.png" 
                            className="w-full h-full object-cover opacity-80"
                            alt="Prize Allocation"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex flex-col justify-end p-6">
                             <p className="text-white font-black italic uppercase tracking-tighter text-xl">Allocation Active</p>
                             <p className="text-white/60 text-xs font-bold">2024 Model Y Innovation Edition</p>
                          </div>
                          <Badge className="absolute top-4 right-4 bg-green-500 text-white border-none font-black text-[10px] uppercase">LOCKED</Badge>
                       </div>
                    </div>

                    <Button className="w-full rounded-2xl bg-green-600 hover:bg-green-700 text-white h-16 font-black text-xl shadow-xl shadow-green-600/20">
                      Claim Allocation in Dashboard
                    </Button>

                    <p className="text-[10px] text-green-600/60 font-bold uppercase tracking-widest text-center">Neural Hash: 0x92J...8F21-INNV</p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {showPayment && (
        <NowPayPortal 
            amount={55}
            onSuccess={handlePaymentSuccess}
            onCancel={() => setShowPayment(false)}
        />
      )}
    </main>
  );
}
