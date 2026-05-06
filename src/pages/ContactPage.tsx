import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone as PhoneIcon, MapPin, Globe, Headphones, MessageSquare, Send, MessageCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  WHATSAPP_NUMBER, 
  TELEGRAM_CHANNEL, 
  CFO_TELEGRAM, 
  SUPPORT_PHONE,
  CONTACT_EMAIL
} from '@/constants';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send to backend API
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          subject: 'Global Support Inquiry',
          message: formData.message,
          formType: 'Support'
        })
      });

      if (!response.ok) throw new Error('Submission failed');

      // Also keep Firestore record for redundancy
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        timestamp: serverTimestamp()
      });

      setIsSuccess(true);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
    } catch (error) {
      console.error('Submission error:', error);
      handleFirestoreError(error, OperationType.CREATE, 'contacts');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-24 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="text-center mb-16">
           <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight uppercase italic">Global Support</h1>
           <p className="text-tesla-gray max-w-2xl mx-auto text-lg">Direct lines to Tesla Innovation management and technical teams.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
           {[
             { label: 'Official Email', value: CONTACT_EMAIL, icon: Mail, sub: 'Strategic Support' },
             { label: 'Management', value: TELEGRAM_CHANNEL, icon: MessageCircle, sub: 'General Management' },
             { label: 'WhatsApp', value: `+${WHATSAPP_NUMBER}`, icon: MessageCircle, sub: 'Direct Link' },
             { label: 'Direct Call', value: `+${SUPPORT_PHONE}`, icon: PhoneIcon, sub: 'Global Hotline' },
           ].map((contact) => (
             <Card key={contact.label} className="border-none shadow-sm rounded-3xl p-6 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4">
                   <contact.icon className="w-6 h-6 text-tesla-black" />
                </div>
                <p className="text-[10px] uppercase font-bold opacity-40 mb-1">{contact.label}</p>
                <p className="text-lg font-bold mb-1">{contact.value}</p>
                <p className="text-xs text-tesla-gray">{contact.sub}</p>
             </Card>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
           <div className="space-y-12">
              <div className="bg-neutral-50 p-8 rounded-[2rem] space-y-6">
                 <h2 className="text-2xl font-bold">Send a Message</h2>
                 
                 {isSuccess ? (
                   <motion.div 
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="bg-white p-12 rounded-3xl text-center shadow-xl border border-green-100"
                   >
                     <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                     <h3 className="text-2xl font-black mb-2">Message Sent</h3>
                     <p className="text-tesla-gray text-sm mb-8">Your message has been sent successfully.</p>
                     <Button 
                       onClick={() => setIsSuccess(false)}
                       className="rounded-full px-8 h-12 border-neutral-100"
                       variant="outline"
                     >
                       Send Another
                     </Button>
                   </motion.div>
                 ) : (
                   <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <Input 
                            placeholder="First Name" 
                            className="h-14 bg-white border-none rounded-xl" 
                            value={formData.firstName}
                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                            required
                         />
                         <Input 
                            placeholder="Last Name" 
                            className="h-14 bg-white border-none rounded-xl" 
                            value={formData.lastName}
                            onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                            required
                         />
                      </div>
                      <Input 
                        placeholder="Email Address" 
                        type="email" 
                        className="h-14 bg-white border-none rounded-xl" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                      <textarea 
                        placeholder="How can we help?" 
                        className="w-full h-40 bg-white border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        required
                      />
                      <Button 
                        disabled={isSubmitting}
                        className="w-full h-14 bg-tesla-black text-white rounded-xl font-bold"
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                   </form>
                 )}
              </div>
           </div>

           <div className="space-y-8">
              <Card className="border-none shadow-2xl overflow-hidden rounded-[2rem]">
                 <div className="h-[400px] w-full bg-neutral-200">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.545722363!2d-97.62000000000002!3d30.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b41b55555555%3A0x5555555555555555!2sGiga%20Texas!5e0!3m2!1sen!2sus!4v1713500000000!5m2!1sen!2sus" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                 </div>
                 <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                       <MapPin className="w-6 h-6 text-tesla-black mt-1" />
                       <div>
                          <h3 className="font-bold text-lg">Gigafactory Texas</h3>
                          <p className="text-tesla-gray">1 Tesla Road</p>
                          <p className="text-tesla-gray">Austin, TX 78725</p>
                          <p className="text-tesla-gray">United States</p>
                       </div>
                    </div>
                 </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                 <Button variant="outline" className="h-20 rounded-2xl border-neutral-100 flex items-center justify-center gap-2">
                    <Globe className="w-5 h-5" />
                    Global Offices
                 </Button>
                 <Button variant="outline" className="h-20 rounded-2xl border-neutral-100 flex items-center justify-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Live Chat
                 </Button>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}
