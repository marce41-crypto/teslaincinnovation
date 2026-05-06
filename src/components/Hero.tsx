import React from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  primaryLink?: string;
  secondaryLink?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  light?: boolean;
  video?: string;
  children?: React.ReactNode;
}

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  primaryButtonText = "Custom Order",
  secondaryButtonText = "Demo Drive",
  primaryLink = "/customization",
  secondaryLink = "/dashboard",
  onPrimaryClick,
  onSecondaryClick,
  light = false,
  video,
  children
}: HeroProps) {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-between py-24 snap-section overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-black">
        {video ? (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="h-full w-full object-cover opacity-100"
          >
            <source src={video} type="video/mp4" />
          </video>
        ) : (
          <img 
            src={backgroundImage} 
            alt={title} 
            className="h-full w-full object-cover opacity-100"
            referrerPolicy="no-referrer"
          />
        )}
      </div>

      {/* Content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
        className={cn(
          "text-center z-10 px-4",
          light ? "text-white" : "text-tesla-black"
        )}
      >
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-2 uppercase">{title}</h1>
        {subtitle && (
          <p className="text-sm md:text-base font-light opacity-90 underline underline-offset-4 cursor-pointer hover:opacity-100 transition-opacity">
            {subtitle}
          </p>
        )}
        {children}
      </motion.div>

      {/* Buttons */}
      <div className="flex flex-col items-center gap-6 z-10 w-full px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl"
        >
          <Link to={primaryLink} className="w-full sm:w-[264px]">
            <Button 
              onClick={onPrimaryClick}
              className="w-full h-[40px] rounded-md bg-white text-tesla-black border-none transition-all text-xs font-semibold uppercase hover:bg-neutral-200"
            >
              {primaryButtonText}
            </Button>
          </Link>
          {secondaryButtonText && (
            <Link to={secondaryLink} className="w-full sm:w-[264px]">
              <Button 
                onClick={onSecondaryClick}
                className="w-full h-[40px] rounded-md bg-tesla-black/60 hover:bg-tesla-black/80 text-white border-none backdrop-blur-sm transition-all text-xs font-semibold uppercase"
              >
                {secondaryButtonText}
              </Button>
            </Link>
          )}
        </motion.div>
        
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className={cn("w-8 h-8 opacity-60", light ? "text-white" : "text-tesla-black")} />
        </motion.div>
      </div>
    </section>
  );
}
