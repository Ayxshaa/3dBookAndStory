import React from 'react';
import { motion } from 'motion/react';
import { Book, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface BookCardProps {
  title: string;
  subtitle?: string;
  color?: string;
  onClick?: () => void;
  className?: string;
}

export const BookCard: React.FC<BookCardProps> = ({ title, subtitle, color = "#5d4216", onClick, className }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, rotateY: -15, rotateX: 5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={cn("group relative pt-8 cursor-pointer perspective-1000", className)}
    >
      <div 
        style={{ backgroundColor: color }}
        className="w-full aspect-[2/3] rounded-r-lg shadow-2xl overflow-hidden relative border-l-8 border-black/20 flex flex-col items-center justify-center p-8 text-center"
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />
        
        <div className="border-2 border-white/10 p-4 w-full h-full flex flex-col items-center justify-center">
          <h3 className="font-display text-2xl text-primary-container mb-4">{title}</h3>
          <div className="w-12 h-px bg-primary-container/40 mb-4" />
          {subtitle && <p className="font-body italic text-sm text-primary-container/70">{subtitle}</p>}
        </div>

        <div className="absolute bottom-4 right-4 opacity-30">
          <Sparkles className="w-8 h-8 text-primary-container" />
        </div>
      </div>
      
      {/* Wooden Shelf Base */}
      <div className="h-4 w-full mt-2 rounded-full bg-gradient-to-b from-[#4a3728] to-[#2d1e12] shadow-[inset_0_2px_4px_rgba(0,0,0,0.5),0_10px_20px_rgba(0,0,0,0.3)]" />
    </motion.div>
  );
};
