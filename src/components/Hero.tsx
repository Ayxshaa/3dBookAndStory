import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section className="pt-40 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-7xl md:text-8xl font-bold leading-[0.9] text-ink">
            Every Soul <br />
            <span className="italic font-light">is a Story.</span>
          </h1>
          <p className="text-xl text-ink/70 leading-relaxed max-w-lg font-light">
            Welcome to the Living Grimoire, where your memories become illuminated manuscripts. 
            Step into a world of magical realism and preserve your legacy.
          </p>
          <div className="flex flex-wrap items-center gap-8 pt-4">
            <button className="gold-gradient text-white px-8 py-4 rounded-sm font-serif text-lg font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center gap-3">
              <BookOpen className="w-5 h-5" />
              Upload Your Story
            </button>
            <button className="flex items-center gap-2 font-serif text-lg text-ink/80 hover:text-ink transition-colors group">
              Explore Stories
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          {/* Decorative Background Elements */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-gold-light/10 blur-[100px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/5 blur-[100px] rounded-full" />
          
          {/* Main Book Image Container */}
          <div className="relative z-10 bg-white p-4 shadow-2xl rounded-sm border border-ink/5 transform rotate-2 hover:rotate-0 transition-transform duration-700">
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <img 
                src="https://picsum.photos/seed/grimoire/800/800" 
                alt="The Living Grimoire" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Bookmark Overlay */}
              <div className="absolute top-0 right-8 w-10 h-20 bg-accent flex items-end justify-center pb-2 shadow-md">
                <div className="w-2 h-2 rounded-full bg-white/30" />
              </div>
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
          </div>
          
          {/* Floating Accents */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-gold-dark/20 rounded-full animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};
