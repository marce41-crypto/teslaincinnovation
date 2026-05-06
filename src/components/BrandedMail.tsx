import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BRANDED_PRIMARY_COLOR } from '@/constants';

interface BrandedMailProps {
  amount: number;
  recipient: string;
  sender: string;
}

export default function BrandedMail({ amount, recipient, sender }: BrandedMailProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-neutral-200"
      >
        <div 
          className="p-8 text-white flex items-center justify-between"
          style={{ backgroundColor: BRANDED_PRIMARY_COLOR }}
        >
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center font-black text-blue-900 italic">P</div>
             <span className="font-bold tracking-tight">Tesla Innovation <span className="font-light opacity-80">Pay</span></span>
          </div>
          <CheckCircle2 className="w-6 h-6 text-green-400" />
        </div>

        <div className="p-10 space-y-8">
          <div className="text-center">
             <h2 className="text-2xl font-bold text-neutral-800 mb-2">Payment Sent</h2>
             <p className="text-neutral-500 text-sm">Transfer receipt generated for your records.</p>
          </div>

          <div className="bg-neutral-50 rounded-2xl p-6 space-y-4 border border-neutral-100">
             <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-500">From</span>
                <span className="font-bold text-neutral-800">{sender}</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-500">To</span>
                <span className="font-bold text-neutral-800">{recipient}</span>
             </div>
             <div className="pt-4 border-t border-neutral-200 flex justify-between items-center">
                <span className="text-lg font-bold text-neutral-800">Total Amount</span>
                <span className="text-2xl font-black text-neutral-900">${amount.toFixed(2)}</span>
             </div>
          </div>

          <div className="text-center space-y-4">
             <div className="flex items-center justify-center gap-6">
                <div className="flex flex-col items-center gap-1">
                   <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                      <ArrowRight className="w-6 h-6 text-blue-600" />
                   </div>
                   <span className="text-[10px] uppercase font-bold text-blue-600">Instant</span>
                </div>
             </div>
             <p className="text-[10px] text-neutral-400 max-w-xs mx-auto">
               This is a branded receipt from Tesla Innovation Fintech Services. Funds are delivered immediately to the recipient's secure wallet.
             </p>
          </div>

          <Button 
            className="w-full h-14 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 transition-all"
            onClick={() => window.location.reload()}
          >
            Close Receipt
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
