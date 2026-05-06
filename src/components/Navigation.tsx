import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, User, LogOut, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/AuthContext';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'Custom Order', path: '/customization' },
    { name: 'Innovation', path: '/innovation' },
    { name: 'Energy', path: '/energy' },
    { name: 'Giveaways', path: '/giveaways' },
    { name: 'Services', path: '/services' },
    { name: 'Shop', path: '/shop' },
  ];

  const sideLinks = [
    { name: 'Delivery', path: '/delivery' },
    { name: 'Cybersecurity', path: '/cybersecurity' },
    { name: 'Contact', path: '/contact' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <>
      <nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 sm:px-12 py-4 flex items-center justify-between",
          isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
        )}
      >
        <Link to="/" className="z-50">
          <span className="text-xl font-bold tracking-[0.2em] uppercase">Tesla <span className="font-light text-sm opacity-60">Innovation</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-2 ml-20">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className="px-4 py-2 text-sm font-medium hover:bg-neutral-200/50 rounded-md transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-2">
            <Link to="/dashboard" className="px-4 py-2 text-sm font-medium hover:bg-neutral-200/50 rounded-md transition-colors flex items-center gap-2">
               <User className="w-4 h-4" />
               Account
            </Link>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsOpen(true)}
            className="lg:hidden"
          >
            <Menu className="w-6 h-6" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setIsOpen(true)}
            className="hidden lg:flex bg-neutral-200/50 px-4"
          >
            Menu
          </Button>
        </div>
      </nav>

      {/* Side Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-white z-[70] p-10 shadow-2xl flex flex-col"
            >
              <div className="flex justify-end mb-8">
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="w-6 h-6" />
                </Button>
              </div>

              <div className="flex flex-col gap-1 overflow-y-auto">
                {[...navLinks, ...sideLinks].map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.path} 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-neutral-100 rounded-md transition-colors"
                  >
                    {link.name}
                    <ChevronRight className="w-4 h-4 opacity-30" />
                  </Link>
                ))}
                
                <div className="mt-8 pt-8 border-t border-neutral-100 flex flex-col gap-1">
                   <Link 
                    to="/dashboard" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-neutral-100 rounded-md"
                  >
                    <User className="w-4 h-4" />
                    Account
                  </Link>
                  {user ? (
                    <button 
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-neutral-100 rounded-md text-left w-full"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  ) : (
                    <Link 
                      to="/login" 
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-neutral-100 rounded-md"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign In
                    </Link>
                  )}
                </div>
              </div>

              <div className="mt-auto pt-8">
                <Button variant="outline" className="w-full flex items-center gap-2 rounded-full border-neutral-300">
                  <Globe className="w-4 h-4" />
                  United States
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
