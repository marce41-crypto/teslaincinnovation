import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { PRODUCTS } from '@/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ShoppingCart, Heart, CheckCircle2, Zap, Shield, Search } from 'lucide-react';
import { useAuth } from '@/AuthContext';
import NowPayPortal from '@/components/NowPayPortal';
import { AnimatePresence } from 'motion/react';

export default function ShopPage() {
  const { user, addTransaction, updateBalance } = useAuth();
  const [purchasingId, setPurchasingId] = React.useState<string | null>(null);
  const [successId, setSuccessId] = React.useState<string | null>(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showPayment, setShowPayment] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null);

  const handleBuy = async (product: any) => {
    if (!user) {
      alert('Please sign in to make a purchase.');
      return;
    }
    if (user.wallet.balance < product.price) {
      alert('Strategic balance insufficient. Opening Secure Injection Portal...');
      setSelectedProduct(product);
      setShowPayment(true);
      return;
    }

    setPurchasingId(product.id);
    try {
      // Update balance and transactions locally via AuthContext
      await updateBalance(-product.price);
      await addTransaction({
        id: Math.random().toString(36).substr(2, 9),
        type: 'buy',
        amount: product.price,
        date: new Date().toLocaleDateString(),
        status: 'completed',
        method: `Strategic Shop: ${product.name}`
      });

      // Notify admin
      await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: user.name,
          email: user.email,
          subject: 'New Shop Purchase',
          message: `${user.name} has purchased ${product.name} for $${product.price} from the Strategic Shop.`,
          formType: 'Commerce'
        })
      });

      setSuccessId(product.id);
      setTimeout(() => setSuccessId(null), 3000);
    } catch (error) {
      console.error('Purchase error:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setPurchasingId(null);
    }
  };

  const filteredProducts = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="pt-24 min-h-screen bg-white">
      {/* ... rest of the file ... unchanged hero ... */}
      <section className="relative h-[40vh] mb-20 overflow-hidden">
        <img 
          src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Tesla-Shop-Hero-Desktop.jpg" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Tesla Shop"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-white text-5xl font-black uppercase italic tracking-widest">Shop Innovation</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-xl">
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="flex items-center gap-3 mb-6"
             >
                <div className="w-12 h-12 bg-tesla-black rounded-2xl flex items-center justify-center">
                   <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <Badge variant="outline" className="rounded-full px-4 py-1 border-neutral-200 text-xs font-bold uppercase tracking-widest">Global Boutique</Badge>
             </motion.div>
             <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-6 uppercase italic leading-none">Gear for the <span className="text-blue-600">Future</span></h1>
             <p className="text-tesla-gray text-xl font-light leading-relaxed">Official Tesla Innovation performance gear and strategic hardware, engineered for the sovereign individual.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
            <div className="relative flex-1 sm:w-80 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-tesla-gray group-focus-within:text-blue-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Search Innovation Gear..." 
                className="w-full h-16 bg-neutral-100 rounded-[2rem] pl-14 pr-8 text-sm focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:bg-white border-2 border-transparent focus:border-blue-600/10 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex bg-neutral-100 p-2 rounded-[2rem] overflow-x-auto no-scrollbar border border-neutral-200/50">
              {['All', 'Charging', 'Lifestyle', 'Software', 'Energy'].map((cat) => (
                <Button 
                  key={cat}
                  variant="ghost" 
                  className={cn(
                    "rounded-full px-8 h-12 text-xs font-black uppercase tracking-widest transition-all",
                    (cat === 'All' && searchQuery === '') ? "bg-white shadow-xl text-black" : "text-tesla-gray hover:text-black"
                  )}
                  onClick={() => setSearchQuery(cat === 'All' ? '' : cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
            >
              <Card className="border-none shadow-none group cursor-pointer bg-transparent">
                <div className="relative aspect-square bg-neutral-50 rounded-[3rem] overflow-hidden mb-8 border border-neutral-100/50 group-hover:border-blue-600/10 transition-all duration-500">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform duration-1000" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.02] transition-colors duration-500" />
                  
                  {/* Action Buttons */}
                  <div className="absolute top-8 right-8 flex flex-col gap-3">
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="rounded-full w-14 h-14 shadow-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 bg-white/90 backdrop-blur-md hover:bg-white border-none"
                    >
                      <Heart className="w-5 h-5 text-neutral-400" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="rounded-full w-14 h-14 shadow-2xl opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100 bg-white/90 backdrop-blur-md hover:bg-white border-none"
                      onClick={(e) => { e.stopPropagation(); handleBuy(product); }}
                      disabled={purchasingId === product.id}
                    >
                      <ShoppingCart className="w-5 h-5 text-blue-600" />
                    </Button>
                  </div>

                  {successId === product.id && (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-blue-600/95 flex flex-col items-center justify-center p-8 text-center text-white"
                    >
                      <CheckCircle2 className="w-16 h-16 text-white mb-6" />
                      <p className="font-black uppercase tracking-[0.2em] text-sm italic">Strategic Purchase Complete</p>
                      <p className="text-white/60 text-xs mt-2 font-medium">Digital receipt dispatched</p>
                    </motion.div>
                  )}
                </div>

                <div className="px-4 space-y-3">
                   <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-black text-blue-600 tracking-[0.15em]">{product.category}</span>
                      <div className="w-1 h-1 bg-neutral-300 rounded-full" />
                      <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-widest">In Stock</span>
                   </div>
                   <h3 className="text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                   <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-neutral-900">${product.price.toLocaleString()}</span>
                      <span className="text-xs font-bold text-neutral-400 uppercase tracking-tighter">USD</span>
                   </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showPayment && selectedProduct && (
          <NowPayPortal 
            amount={selectedProduct.price}
            onSuccess={() => {
                setShowPayment(false);
                handleBuy(selectedProduct);
            }}
            onCancel={() => setShowPayment(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
