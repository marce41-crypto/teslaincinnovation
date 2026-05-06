import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, TrendingUp, Shield, ArrowDownLeft, ArrowUpRight, 
  Repeat, CreditCard, ChevronRight, Activity, Coins, History, Send, ArrowRight,
  Link as LinkIcon, Unlink, ExternalLink, Info
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { ETH_WALLET_ADDRESS, BRANDED_PRIMARY_COLOR, INVESTMENT_PLANS } from '@/constants';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/AuthContext';
import QRCode from 'react-qr-code';
import BrandedMail from '@/components/BrandedMail';
import NowPayPortal from '@/components/NowPayPortal';
import { cn } from '@/lib/utils';
import { InvestmentPlan } from '@/types';

export default function DashboardPage() {
  const { user, transactions, addTransaction, updateBalance, invest } = useAuth();
  const [showBrandedMail, setShowBrandedMail] = useState(false);
  const [showNowPay, setShowNowPay] = useState(false);
  const [depositAmount, setDepositAmount] = useState(0);
  const [lastPayment, setLastPayment] = useState({ amount: 0, recipient: '' });
  const [sendAmount, setSendAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [isInvesting, setIsInvesting] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<InvestmentPlan | null>(null);
  const [investAmount, setInvestAmount] = useState('');

  const balance = user?.wallet.balance || 0;

  const handleDepositSuccess = async () => {
    try {
      await updateBalance(depositAmount);
      await addTransaction({
        id: '',
        type: 'deposit',
        amount: depositAmount,
        date: new Date().toLocaleDateString(),
        status: 'completed',
        method: 'NowPay Injection'
      });

      // Notify admin
      await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: user?.name,
          email: user?.email,
          subject: 'Strategic Deposit Injection',
          message: `${user?.name} has successfully injected $${depositAmount} via NowPayments Gateway.`,
          formType: 'Finance'
        })
      });

      setShowNowPay(false);
      setDepositAmount(0);
      alert("Strategic funds injected successfully!");
    } catch (error) {
      console.error("Deposit error:", error);
    }
  };

  const handleInvest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    const amt = parseFloat(investAmount);
    
    if (isNaN(amt) || amt < selectedPlan.minimum || amt > selectedPlan.maximum) {
      alert(`Please enter an amount between $${selectedPlan.minimum} and $${selectedPlan.maximum}`);
      return;
    }

    if (amt > balance) {
      alert("Insufficient strategic balance for this investment.");
      return;
    }

    setIsInvesting(true);
    try {
      await invest(selectedPlan.id, selectedPlan.name, amt);
      
      // Notify admin
      await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: user?.name,
          email: user?.email,
          subject: 'New Strategic Investment',
          message: `${user?.name} has initiated a stake of $${amt} in the ${selectedPlan.name} plan.`,
          formType: 'Finance'
        })
      });

      alert(`CyberInvestment in ${selectedPlan.name} active!`);
      setSelectedPlan(null);
      setInvestAmount('');
    } catch (error: any) {
      alert(error.message || "Investment failed");
    } finally {
      setIsInvesting(false);
    }
  };

  const handleSendFunds = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(sendAmount);
    if (!amt || amt <= 0 || amt > balance) return;

    // Local simulation for immediate UI feedback
    await updateBalance(-amt);
    await addTransaction({
      id: Math.random().toString(36).substr(2, 9),
      type: 'send',
      amount: amt,
      date: new Date().toLocaleDateString(),
      status: 'completed',
      method: 'NowPay Peer-to-Peer'
    });

    setLastPayment({ amount: amt, recipient: recipient });
    setShowBrandedMail(true);
    setSendAmount('');
    setRecipient('');
    
    setTimeout(() => setShowBrandedMail(false), 5000);
  };

  return (
    <main className="pt-24 min-h-screen bg-neutral-50 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div className="flex items-center gap-4">
               <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center overflow-hidden border border-neutral-100">
                  <img 
                    src="https://images.unsplash.com/photo-1542124382-e693b483c7e2?auto=format&fit=crop&q=80&w=200" 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
               </div>
               <div>
                  <h1 className="text-3xl font-bold tracking-tight mb-1">Welcome, {user?.name || 'Tesla User'}</h1>
                  <p className="text-tesla-gray flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-500" />
                    Secure Innovation Banking
                  </p>
               </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
              <div className="flex items-center gap-4 bg-white p-3 rounded-[2rem] shadow-sm border border-neutral-100">
                 <div className="px-6 border-r border-neutral-100">
                    <p className="text-[10px] uppercase font-bold opacity-40 mb-1">Available Funds</p>
                    <p className="text-2xl font-black tracking-tight" style={{ color: BRANDED_PRIMARY_COLOR }}>
                      ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                 </div>
                 <Button 
                  onClick={() => { setDepositAmount(1000); setShowNowPay(true); }}
                  className="rounded-full bg-blue-600 text-white h-12 px-8 font-bold hover:bg-blue-700"
                 >
                   Instant Deposit
                 </Button>
              </div>

              <div className="flex items-center gap-4 bg-tesla-black p-3 rounded-[2rem] shadow-sm border border-neutral-800">
                 <div className="px-6 border-r border-neutral-800">
                    <p className="text-[10px] uppercase font-bold opacity-40 mb-1 text-white/60">Investment Value</p>
                    <p className="text-2xl font-black tracking-tight text-white">
                      ${(user?.investments.reduce((sum, inv) => sum + inv.currentValue, 0) || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                 </div>
                 <div className="pr-4">
                    <Badge className="bg-green-500 text-white border-none font-bold">+12.4%</Badge>
                 </div>
              </div>
            </div>
          </header>

          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="bg-transparent border-b border-neutral-200 rounded-none w-full justify-start p-0 h-auto gap-8 overflow-x-auto no-scrollbar">
              <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold transition-all text-neutral-500 data-[state=active]:text-neutral-900">Overview</TabsTrigger>
              <TabsTrigger value="wallet" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold transition-all text-neutral-500 data-[state=active]:text-neutral-900">Wallet & Send</TabsTrigger>
              <TabsTrigger value="history" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold transition-all text-neutral-500 data-[state=active]:text-neutral-900">Activity</TabsTrigger>
              <TabsTrigger value="investments" className="rounded-none border-b-2 border-transparent data-[state=active]:border-blue-600 data-[state=active]:bg-transparent pb-4 px-0 font-bold transition-all text-neutral-500 data-[state=active]:text-neutral-900">Wealth</TabsTrigger>
              <TabsTrigger value="bifunder" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#ff4d4d] data-[state=active]:bg-transparent pb-4 px-0 font-bold transition-all text-neutral-500 data-[state=active]:text-[#ff4d4d] flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                bifunder.online
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <Card className="lg:col-span-2 border-none shadow-sm bg-white overflow-hidden rounded-[2.5rem]">
                    <CardHeader className="p-8">
                       <CardTitle className="text-xl">Unified Portfolio</CardTitle>
                       <CardDescription>Consolidated view of your innovation assets</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0">
                       <div className="h-64 w-full bg-neutral-50 rounded-[2rem] flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5" />
                          <div className="text-center relative z-10">
                             <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4 opacity-20" />
                             <p className="text-neutral-400 font-medium">Market Analytics Integration Active</p>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end px-8 gap-2">
                             {[40, 70, 45, 90, 65, 80, 55, 100, 75, 85].map((h, i) => (
                               <motion.div 
                                 key={i}
                                 initial={{ height: 0 }}
                                 animate={{ height: `${h}%` }}
                                 transition={{ delay: i * 0.05, duration: 1 }}
                                 className="flex-1 bg-blue-600/10 rounded-t-lg"
                               />
                             ))}
                          </div>
                       </div>
                    </CardContent>
                 </Card>

                 <div className="space-y-6">
                    <Card className="border-none shadow-sm bg-tesla-black text-white rounded-[2rem]">
                       <CardHeader>
                          <p className="text-xs uppercase font-bold opacity-50 tracking-widest">TSLA Market Cap</p>
                          <CardTitle className="text-4xl font-black">$580.42B</CardTitle>
                       </CardHeader>
                       <CardContent>
                          <div className="flex items-center gap-2 text-green-400 bg-green-400/10 w-fit px-3 py-1 rounded-full text-xs font-bold">
                             <TrendingUp className="w-3 h-3" />
                             +2.4% Today
                          </div>
                       </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm rounded-[2rem]">
                       <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                             <Shield className="w-5 h-5 text-blue-500" />
                             Security Guard
                          </CardTitle>
                       </CardHeader>
                       <CardContent className="space-y-4">
                          <div className="flex items-center justify-between text-sm">
                             <span className="text-tesla-gray">2FA Protection</span>
                             <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Active</Badge>
                          </div>
                          <Separator className="opacity-50" />
                          <div className="flex items-center justify-between text-sm">
                             <span className="text-tesla-gray">Encryption Layer</span>
                             <span className="font-bold">AES-256</span>
                          </div>
                       </CardContent>
                    </Card>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                   { 
                    label: 'Investment ROI', 
                    value: `+$${(user?.investments.reduce((sum, inv) => sum + inv.dailyEarnings, 0) || 0).toFixed(2)}`, 
                    icon: Coins, 
                    color: 'text-blue-500' 
                   },
                   { label: 'TSLA Shares', value: '124', icon: Activity, color: 'text-red-500' },
                   { label: 'Energy Reward', value: '$84.20', icon: Wallet, color: 'text-green-500' },
                   { label: 'Network Fee', value: '0.12%', icon: Shield, color: 'text-purple-500' },
                 ].map((stat) => (
                   <Card key={stat.label} className="border-none shadow-sm rounded-3xl">
                      <CardContent className="p-6 flex items-center gap-4">
                         <div className={cn("p-3 rounded-2xl bg-neutral-50", stat.color)}>
                            <stat.icon className="w-6 h-6" />
                         </div>
                         <div>
                            <p className="text-[10px] uppercase font-bold opacity-40">{stat.label}</p>
                            <p className="text-xl font-black">{stat.value}</p>
                         </div>
                      </CardContent>
                   </Card>
                 ))}
              </div>
            </TabsContent>

            <TabsContent value="wallet" className="space-y-8">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-8">
                    <Card className="border-none shadow-lg shadow-blue-500/5 bg-white rounded-[2.5rem] overflow-hidden">
                       <div className="h-2" style={{ backgroundColor: BRANDED_PRIMARY_COLOR }} />
                       <CardHeader className="p-8">
                          <CardTitle className="text-2xl flex items-center gap-3">
                             <Send className="w-6 h-6 text-blue-600" />
                             Send Funds
                          </CardTitle>
                          <CardDescription>Instant peer-to-peer Tesla Innovation Pay</CardDescription>
                       </CardHeader>
                       <CardContent className="p-8 pt-0 space-y-6">
                         <form onSubmit={handleSendFunds} className="space-y-4">
                             <div className="space-y-2">
                                 <label className="text-[10px] uppercase font-bold opacity-40 pl-2">Recipient Email</label>
                                 <Input 
                                     required 
                                     placeholder="recipient@example.com" 
                                     className="h-14 bg-neutral-50 rounded-2xl border-none text-lg px-6"
                                     value={recipient}
                                     onChange={(e) => setRecipient(e.target.value)}
                                 />
                             </div>
                             <div className="space-y-2">
                                 <label className="text-[10px] uppercase font-bold opacity-40 pl-2">Amount (USD)</label>
                                 <div className="relative">
                                     <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-lg text-neutral-400">$</span>
                                     <Input 
                                         required 
                                         type="number" 
                                         step="0.01"
                                         placeholder="0.00" 
                                         className="h-14 bg-neutral-50 rounded-2xl border-none text-lg px-10"
                                         value={sendAmount}
                                         onChange={(e) => setSendAmount(e.target.value)}
                                     />
                                 </div>
                             </div>
                             <Button 
                                 type="submit" 
                                 className="w-full h-14 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                             >
                                 Process Internal Send
                                 <ArrowRight className="w-5 h-5" />
                             </Button>
                         </form>
                       </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden mt-8">
                       <CardHeader className="p-8">
                          <CardTitle className="flex items-center gap-2 text-white text-xl">
                            <Wallet className="w-6 h-6" />
                            Recommended Wallets
                          </CardTitle>
                          <CardDescription className="text-white/60">Official compatible innovation wallets</CardDescription>
                       </CardHeader>
                       <CardContent className="p-8 pt-0">
                          <div className="grid grid-cols-2 gap-3">
                             {[
                               'GEM WALLET',
                               'BSC wallet (iPhone)',
                               'crypto.com Onchain',
                               'Exodus wallet',
                               'Blockchain wallet',
                               'Trust wallet',
                               'imToken',
                               'SafePal'
                             ].map((wallet) => (
                               <div key={wallet} className="p-3 bg-white/10 rounded-xl border border-white/10 flex items-center gap-2 backdrop-blur-md">
                                  <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                                  <span className="text-[10px] font-bold tracking-tight uppercase">{wallet}</span>
                               </div>
                             ))}
                          </div>
                       </CardContent>
                    </Card>
                  </div>

                  <div className="space-y-8">
                    <Card className="border-none shadow-sm rounded-[2.5rem]">
                       <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <ArrowDownLeft className="w-6 h-6 text-green-600" />
                            Add Funds
                          </CardTitle>
                          <CardDescription>Top up your balance via secure network deposit</CardDescription>
                       </CardHeader>
                       <CardContent className="p-8 flex flex-col items-center gap-8 pt-0">
                             <div className="w-full space-y-4">
                               <h3 className="text-sm font-bold uppercase tracking-widest opacity-40">Select Strategic Amount</h3>
                               <div className="grid grid-cols-2 gap-3">
                                {[500, 1000, 2500, 5000].map((amt) => (
                                  <Button 
                                    key={amt}
                                    variant="outline" 
                                    onClick={() => { setDepositAmount(amt); setShowNowPay(true); }}
                                    className="h-16 rounded-2xl border-neutral-100 hover:border-blue-600 hover:bg-blue-50/50 font-black text-xl"
                                  >
                                    ${amt.toLocaleString()}
                                  </Button>
                                ))}
                               </div>
                               <div className="pt-4">
                                 <Button 
                                   onClick={() => { setDepositAmount(25000); setShowNowPay(true); }}
                                   className="w-full h-16 bg-neutral-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 group"
                                 >
                                   Explore Institutional Tiers
                                   <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                 </Button>
                               </div>
                            </div>
                          
                          <Separator />
                          
                          <div className="text-center space-y-4 w-full">
                             <div className="flex items-center justify-center gap-2 text-tesla-gray">
                                <Coins className="w-5 h-5" />
                                <CardTitle className="text-lg">Network Deposit (ETH)</CardTitle>
                             </div>
                             <div className="bg-white p-4 rounded-3xl shadow-xl inline-block border border-neutral-100">
                                <QRCode value={ETH_WALLET_ADDRESS} size={150} />
                             </div>
                             <p className="text-xs font-mono text-tesla-gray break-all bg-neutral-100 p-3 rounded-xl">{ETH_WALLET_ADDRESS}</p>
                             <p className="text-[10px] text-neutral-400">Only send ERC-20 assets to this address.</p>
                          </div>
                       </CardContent>
                    </Card>
                  </div>
               </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
               <Card className="border-none shadow-sm rounded-[2.5rem]">
                  <CardHeader>
                     <CardTitle className="text-xl flex items-center gap-2">
                       <History className="w-6 h-6" />
                       Transaction Activity
                     </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                     <div className="overflow-x-auto">
                        <table className="w-full">
                           <thead>
                              <tr className="bg-neutral-50 border-y border-neutral-100">
                                 <th className="px-8 py-4 text-left text-[10px] uppercase font-bold opacity-40">Method</th>
                                 <th className="px-8 py-4 text-left text-[10px] uppercase font-bold opacity-40">Date</th>
                                 <th className="px-8 py-4 text-left text-[10px] uppercase font-bold opacity-40">Status</th>
                                 <th className="px-8 py-4 text-right text-[10px] uppercase font-bold opacity-40">Amount</th>
                              </tr>
                           </thead>
                           <tbody className="divide-y divide-neutral-100">
                              {transactions.length === 0 ? (
                                <tr>
                                   <td colSpan={4} className="px-8 py-20 text-center text-tesla-gray opacity-40">No recent activity detected.</td>
                                </tr>
                              ) : (
                                transactions.map((t) => (
                                  <tr key={t.id} className="hover:bg-neutral-50/50 transition-colors">
                                     <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                           <div className={cn(
                                             "w-10 h-10 rounded-xl flex items-center justify-center",
                                             t.type === 'deposit' ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                                           )}>
                                              {t.type === 'deposit' ? <ArrowDownLeft className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                                           </div>
                                           <div>
                                              <p className="font-bold text-sm capitalize">{t.type}</p>
                                              <p className="text-[10px] opacity-40 font-bold uppercase">{t.method}</p>
                                           </div>
                                        </div>
                                     </td>
                                     <td className="px-8 py-6 text-sm text-neutral-600">{t.date}</td>
                                     <td className="px-8 py-6">
                                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 rounded-full font-bold border-none uppercase text-[9px]">
                                           {t.status}
                                        </Badge>
                                     </td>
                                     <td className={cn(
                                       "px-8 py-6 text-right font-black text-lg",
                                       t.type === 'deposit' ? "text-green-600" : "text-neutral-900"
                                     )}>
                                        {t.type === 'deposit' ? '+' : '-'}${t.amount.toFixed(2)}
                                     </td>
                                  </tr>
                                ))
                              )}
                           </tbody>
                        </table>
                     </div>
                  </CardContent>
               </Card>
            </TabsContent>

            <TabsContent value="investments" className="space-y-8">
               <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div className="lg:col-span-3 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {INVESTMENT_PLANS.map((p) => (
                        <Card key={p.id} className="border-none shadow-sm rounded-[2.5rem] overflow-hidden group flex flex-col h-full bg-white hover:shadow-xl transition-all">
                           <div className={cn(
                             "h-2",
                             p.category === 'Starter' ? "bg-green-500" :
                             p.category === 'Pro' ? "bg-blue-600" :
                             p.category === 'Enterprise' ? "bg-purple-600" : "bg-red-600"
                           )} />
                           <CardHeader className="p-6">
                              <div className="flex items-center justify-between mb-2">
                                <Badge variant="outline" className="text-[10px] uppercase">{p.category}</Badge>
                                <Badge className="bg-green-100 text-green-700 border-none font-bold">+{p.dailyRoi}% / Day</Badge>
                              </div>
                              <CardTitle className="text-xl">{p.name}</CardTitle>
                              <CardDescription className="text-xs">{p.durationDays} Day Strategic Cycle</CardDescription>
                           </CardHeader>
                           <CardContent className="p-6 pt-0 flex flex-col justify-between flex-1">
                              <div className="space-y-2 mb-6">
                                 <div className="flex justify-between text-sm">
                                   <span className="text-tesla-gray">Min Investment</span>
                                   <span className="font-bold">${p.minimum.toLocaleString()}</span>
                                 </div>
                                 <div className="flex justify-between text-sm">
                                   <span className="text-tesla-gray">Max Limit</span>
                                   <span className="font-bold">${p.maximum.toLocaleString()}</span>
                                 </div>
                              </div>
                              <Button 
                                onClick={() => setSelectedPlan(p)}
                                className="w-full rounded-full h-11 bg-tesla-black text-white font-bold hover:bg-neutral-800"
                              >
                                Select Plan
                              </Button>
                           </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-8">
                    <Card className="border-none shadow-2xl rounded-[2.5rem] sticky top-24">
                       <CardHeader>
                          <CardTitle>Active Portfolio</CardTitle>
                          <CardDescription>Your running investment cycles</CardDescription>
                       </CardHeader>
                       <CardContent className="space-y-4">
                          {user?.investments.length === 0 ? (
                            <div className="text-center py-12">
                               <Activity className="w-12 h-12 text-neutral-200 mx-auto mb-4" />
                               <p className="text-sm text-tesla-gray">No active plans detected.</p>
                            </div>
                          ) : (
                            user?.investments.map((inv) => (
                              <div key={inv.id} className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                                 <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-bold text-sm">{inv.planName}</h4>
                                    <Badge className="bg-blue-100 text-blue-700 border-none text-[8px] uppercase">{inv.status}</Badge>
                                 </div>
                                 <div className="flex justify-between items-end">
                                    <div>
                                       <p className="text-[10px] opacity-40 uppercase font-bold">Current Value</p>
                                       <p className="font-black text-lg text-green-600">${inv.currentValue.toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                       <p className="text-[10px] opacity-40 uppercase font-bold">Earnings</p>
                                       <p className="text-xs font-bold font-mono">+${inv.dailyEarnings.toFixed(2)}</p>
                                    </div>
                                 </div>
                              </div>
                            ))
                          )}
                       </CardContent>
                    </Card>
                  </div>
               </div>
            </TabsContent>

            <TabsContent value="bifunder" className="space-y-8">
               <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-[#0a0a0a] text-white">
                  <div className="relative group">
                    <img 
                        src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2000" 
                        className="w-full h-[400px] object-cover opacity-100"
                        alt="Bifunder Hub"
                        referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent p-12 flex flex-col justify-center">
                        <Badge className="w-fit mb-6 bg-red-600 text-white border-none py-1 px-4 text-xs font-bold uppercase tracking-widest">Global Partner</Badge>
                        <h2 className="text-6xl md:text-7xl font-black tracking-tighter mb-6 uppercase italic">bifunder.online</h2>
                        <p className="text-xl md:text-2xl text-white/70 max-w-2xl font-light mb-10 leading-relaxed">
                            The decentralized engine for hyper-growth startups. Leverage the Bifunder liquidity pool to fuel your innovation projects directly from your Tesla dashboard.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button 
                                onClick={() => window.open('https://bifunder.online', '_blank')}
                                className="h-16 px-10 bg-white text-black rounded-2xl font-black text-lg hover:bg-neutral-200 transition-all flex items-center justify-center gap-3"
                            >
                                Visit bifunder.online
                                <ArrowUpRight className="w-6 h-6" />
                            </Button>
                            <Button 
                                variant="outline"
                                className="h-16 px-10 border-white/20 bg-white/5 backdrop-blur-md text-white rounded-2xl font-bold"
                            >
                                Learn About Integration
                            </Button>
                        </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-12 grid grid-cols-1 md:grid-cols-3 gap-12 bg-[#0d0d0d]">
                      <div className="space-y-4">
                          <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                              <Coins className="w-6 h-6 text-blue-500" />
                          </div>
                          <h3 className="text-xl font-bold">Crowdsourced Funding</h3>
                          <p className="text-sm text-white/50 leading-relaxed">Access a global network of accredited investors looking for the next breakthrough in energy and robotics.</p>
                      </div>
                      <div className="space-y-4">
                          <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center">
                              <Activity className="w-6 h-6 text-red-500" />
                          </div>
                          <h3 className="text-xl font-bold">Real-time Analytics</h3>
                          <p className="text-sm text-white/50 leading-relaxed">Monitor your project's funding target and velocity with enterprise-grade data visualization tools.</p>
                      </div>
                      <div className="space-y-4">
                          <div className="w-12 h-12 bg-green-500/10 rounded-2xl flex items-center justify-center">
                              <Shield className="w-6 h-6 text-green-500" />
                          </div>
                          <h3 className="text-xl font-bold">Secure Escrow</h3>
                          <p className="text-sm text-white/50 leading-relaxed">Smart contract integration ensures all funds are held in multi-sig wallets until milestones are verified.</p>
                      </div>
                  </CardContent>
                  
                  <div className="p-12 border-t border-white/5 bg-[#0a0a0a] flex flex-col items-center">
                      <div className="max-w-md w-full text-center space-y-8">
                         <div className="space-y-2">
                             <h3 className="text-2xl font-bold">Bifunder Wallet Hub</h3>
                             <p className="text-white/40 text-sm">Direct liquidity injection address</p>
                         </div>
                         <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl inline-block">
                            <QRCode value="https://bifunder.online" size={200} />
                         </div>
                         <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-4 group cursor-pointer hover:bg-white/10 transition-colors">
                            <p className="text-xs font-mono text-white/60 truncate uppercase">BIFUNDER-STAKE-0000-XLR-1</p>
                            <LinkIcon className="w-4 h-4 text-white/40 group-hover:text-white" />
                         </div>
                      </div>
                  </div>
               </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Investment Confirmation Modal */}
        <AnimatePresence>
          {selectedPlan && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPlan(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-md rounded-[3rem] shadow-2xl overflow-hidden"
              >
                <div className="h-2 bg-tesla-black" />
                <div className="p-10">
                  <h3 className="text-3xl font-black italic uppercase mb-2">Activate Plan</h3>
                  <p className="text-tesla-gray mb-8">Confirm your stake in {selectedPlan.name}.</p>
                  
                  <form onSubmit={handleInvest} className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase font-bold opacity-40 ml-2">Investment Amount (USD)</label>
                      <div className="relative">
                        <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-lg text-neutral-400">$</span>
                        <Input 
                          required
                          type="number"
                          min={selectedPlan.minimum}
                          max={selectedPlan.maximum}
                          placeholder={`${selectedPlan.minimum.toLocaleString()} - ${selectedPlan.maximum.toLocaleString()}`}
                          className="h-16 bg-neutral-50 rounded-2xl border-none text-xl px-10 font-bold"
                          value={investAmount}
                          onChange={(e) => setInvestAmount(e.target.value)}
                        />
                      </div>
                      <div className="flex justify-between px-2 text-[10px] font-bold text-blue-600">
                        <span>Min: ${selectedPlan.minimum.toLocaleString()}</span>
                        <span>Max: ${selectedPlan.maximum.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-2xl space-y-2 border border-blue-100">
                      <div className="flex justify-between text-xs">
                        <span className="text-blue-700">Strategic Duration</span>
                        <span className="font-bold text-blue-900">{selectedPlan.durationDays} Days</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-blue-700">Daily ROI Yield</span>
                        <span className="font-bold text-blue-900">+{selectedPlan.dailyRoi}%</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button 
                        type="button"
                        variant="ghost"
                        onClick={() => setSelectedPlan(null)}
                        className="flex-1 h-14 rounded-2xl font-bold"
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit"
                        disabled={isInvesting}
                        className="flex-[2] h-14 bg-tesla-black text-white rounded-2xl font-black text-lg shadow-xl shadow-black/20"
                      >
                        {isInvesting ? 'Processing...' : 'Confirm Stake'}
                      </Button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* NowPay Portal Overlay */}
        <AnimatePresence>
          {showNowPay && (
            <NowPayPortal 
              amount={depositAmount}
              onSuccess={handleDepositSuccess}
              onCancel={() => setShowNowPay(false)}
            />
          )}
        </AnimatePresence>

        {/* Branded Mail Receipt Overlay */}
        <AnimatePresence>
          {showBrandedMail && (
            <BrandedMail 
              amount={lastPayment.amount}
              recipient={lastPayment.recipient}
              sender={user?.email || 'Tesla User'}
            />
          )}
        </AnimatePresence>
        
        <footer className="mt-20 py-12 border-t border-neutral-100/50 text-center">
           <p className="text-[10px] text-neutral-300 font-black tracking-[0.2em] mb-2 uppercase">Tesla Innovation Strategic Platform</p>
           <p className="text-sm font-medium text-neutral-400 italic">"Design is how it works." — EM</p>
        </footer>
      </main>
  );
}
