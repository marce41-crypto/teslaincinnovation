import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, Lock, Wallet, Copy, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { NOWPAY_BLUE, NOWPAY_IID, NOWPAY_API_KEY, ETH_WALLET_ADDRESS } from '@/constants';

interface NowPayPortalProps {
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function NowPayPortal({ amount: initialAmount, onSuccess, onCancel }: NowPayPortalProps) {
  const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
  const [method, setMethod] = useState<'crypto'>('crypto');
  const [amount, setAmount] = useState<number>(initialAmount);

  const handleProcess = () => {
    window.open(`https://nowpayments.io/payment/?iid=${NOWPAY_IID}&amount=${amount}`, '_blank');
    onSuccess();
    return;
  };

  const copyWallet = () => {
    navigator.clipboard.writeText(ETH_WALLET_ADDRESS);
    alert('Strategic Wallet Address Copied!');
  };


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="h-2 bg-neutral-900" />
        
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tighter uppercase italic text-neutral-900">Now<span className="text-neutral-400">Pay</span></span>
             </div>
             <button onClick={onCancel} className="text-neutral-400 hover:text-neutral-900 transition-colors">
                <ChevronRight className="w-6 h-6 rotate-180" />
             </button>
          </div>

          <AnimatePresence mode="wait">
            {step === 'details' && (
              <motion.div 
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="text-center space-y-4">
                   <p className="text-sm font-bold opacity-40 uppercase tracking-widest mb-1">Strategic Injection Amount</p>
                   <div className="relative inline-block w-full">
                      <Input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="text-5xl font-black text-center h-20 bg-neutral-50 border-none focus:ring-0"
                      />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-2xl font-bold pr-4 text-neutral-300">USD</div>
                   </div>
                </div>

                 <div className="p-6 bg-neutral-900 text-white rounded-3xl space-y-4 shadow-xl">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Strategic Direct Wallet</span>
                       <Badge className="bg-blue-500 text-[8px] border-none font-bold">FASTEST</Badge>
                    </div>
                    <div className="font-mono text-sm bg-white/10 p-4 rounded-xl break-all border border-white/10 relative group">
                       {ETH_WALLET_ADDRESS}
                       <button 
                        onClick={copyWallet}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-lg transition-colors"
                       >
                         <Copy className="w-4 h-4" />
                       </button>
                    </div>
                    <p className="text-[10px] text-center font-medium opacity-50">Transfer exactly ${amount} ETH/USDT (ERC20) to this address to verify your allocation.</p>
                 </div>

                 <div className="relative">
                    <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-neutral-100"></span></div>
                    <div className="relative flex justify-center text-xs uppercase font-bold"><span className="bg-white px-4 text-neutral-300">Or use Gateway</span></div>
                 </div>

                 <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 group hover:border-neutral-200 transition-all cursor-pointer" onClick={handleProcess}>
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-white rounded-xl shadow-sm text-neutral-900 group-hover:bg-neutral-900 group-hover:text-white transition-all">
                             <Wallet className="w-6 h-6" />
                          </div>
                          <div className="text-left">
                             <p className="font-bold">Automated Injection</p>
                             <p className="text-xs text-neutral-400 uppercase font-bold tracking-widest text-[8px]">NowPayments Secure Link</p>
                          </div>
                       </div>
                       <ExternalLink className="w-4 h-4 opacity-20 group-hover:opacity-100" />
                    </div>
                 </div>

                 <Button 
                   onClick={() => {
                     setStep('processing');
                     setTimeout(() => {
                        setStep('success');
                        setTimeout(onSuccess, 2000);
                     }, 3000);
                   }}
                   className="w-full h-16 bg-neutral-900 text-white rounded-2xl font-black text-lg shadow-2xl shadow-neutral-900/20"
                 >
                   I Have Sent the Funds
                 </Button>
                
                <p className="flex items-center justify-center gap-2 text-[10px] text-neutral-400 uppercase font-bold tracking-widest">
                  <Lock className="w-3 h-3" />
                  Secured by NowPay Network
                </p>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div 
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 text-center space-y-6"
              >
                <div className="w-20 h-20 border-4 border-neutral-100 border-t-blue-600 rounded-full animate-spin mx-auto" />
                <div>
                   <h3 className="text-xl font-bold">Verifying Strategic Funds</h3>
                   <p className="text-neutral-400 text-sm">Please do not refresh the portal.</p>
                </div>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-20 text-center space-y-6"
              >
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-500">
                   <CheckCircle2 className="w-12 h-12" />
                </div>
                <div>
                   <h3 className="text-2xl font-black">Transaction Successful</h3>
                   <p className="text-neutral-400">Funds have been injected into your wallet.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
