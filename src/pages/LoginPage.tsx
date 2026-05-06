import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useAuth } from '@/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (error: any) {
      alert(error.message || 'Login failed. Please try again.');
    } finally {
      setIsPending(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 bg-white flex flex-col items-center">
      <div className="w-full max-w-md px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <Link to="/" className="inline-block mb-8">
            <span className="text-4xl font-black tracking-[0.2em] uppercase">Tesla</span>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight mb-2">Sign In</h1>
          <p className="text-tesla-gray">Secure access to your Innovation account</p>
        </motion.div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold opacity-40 pl-4">Email Address</label>
            <Input 
              required 
              type="email" 
              className="bg-neutral-50 h-14 rounded-2xl border-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold opacity-40 pl-4">Password</label>
            <Input 
              required 
              type="password" 
              className="bg-neutral-50 h-14 rounded-2xl border-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button 
            type="submit" 
            disabled={isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl h-14 font-bold text-lg shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
          >
             {isPending ? 'Verifying...' : 'Sign In'}
             {!isPending && <ChevronRight className="w-5 h-5" />}
          </Button>

          <div className="flex items-center justify-between pt-4">
             <Link to="/forgot" className="text-xs text-tesla-gray underline underline-offset-4">Forgot password?</Link>
             <Link to="/signup" className="text-xs text-tesla-gray underline underline-offset-4">Create account</Link>
          </div>

          <div className="pt-10 flex flex-col items-center gap-4">
             <div className="flex items-center gap-2 text-green-500 font-bold text-xs uppercase tracking-widest">
                <Shield className="w-4 h-4" />
                Advanced Protection Enabled
             </div>
             <p className="text-[10px] text-center text-tesla-gray opacity-40 leading-relaxed max-w-xs">
                Your connection is encrypted with 256-bit AES protection. All transactions are logged and verified.
             </p>
          </div>
        </form>
      </div>
    </main>
  );
}
