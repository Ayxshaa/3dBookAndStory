import React from 'react';
import { motion } from 'motion/react';
import { Search, Sparkles, BookOpen, Bookmark } from 'lucide-react';
import { BookCard } from './BookCard';
import { SAMPLE_BOOKS } from '../constants';

interface LibraryViewProps {
  onBookClick: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({ onBookClick }) => {

  return (
    <main className="md:ml-64 min-h-screen relative z-10 p-6 md:p-12 lg:p-20">
      {/* Header Section */}
      <section className="max-w-6xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="font-display text-5xl md:text-7xl text-primary mb-4">The Grand Library</h2>
            <p className="font-body text-xl italic text-on-surface-variant max-w-xl">
              Every story is a seed of light, bound in leather and ink, waiting for a reader to wake the stars.
            </p>
          </motion.div>

          {/* Wooden Search Bar */}
          <div className="relative group w-full md:w-80">
            <div className="absolute inset-0 bg-[#3d2b1f] rounded-xl shadow-inner border-b-2 border-[#5c4125]" />
            <div className="relative flex items-center px-4 py-3">
              <Search className="w-5 h-5 text-primary-container mr-3" />
              <input 
                type="text" 
                placeholder="Seek a chronicle..."
                className="bg-transparent border-none focus:ring-0 text-primary-container font-body italic placeholder:text-stone-500 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shelf Section */}
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="relative">
          {/* Bookmark Category Tabs */}
          <div className="absolute -top-10 left-10 flex gap-4 z-20">
            <div className="bg-secondary text-on-secondary px-4 py-6 rounded-b-lg shadow-lg flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 cursor-pointer">
              <BookOpen className="w-4 h-4" />
              <span className="text-[10px] font-headline uppercase tracking-widest vertical-text">Fables</span>
            </div>
            <div className="bg-stone-600 text-stone-100 px-4 py-4 rounded-b-lg shadow-md flex flex-col items-center gap-1 transition-transform hover:-translate-y-1 cursor-pointer">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] font-headline uppercase tracking-widest">History</span>
            </div>
          </div>

          {/* Bookshelf Base */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-4">
            {SAMPLE_BOOKS.map((book, i) => (
              <BookCard 
                key={i}
                {...book}
                onClick={onBookClick}
              />
            ))}
          </div>
        </div>

        {/* Featured Section */}
        <section className="pt-12">
          <div className="bg-surface-container-low rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center shadow-lg hover:shadow-xl transition-shadow border-l-4 border-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <BookOpen className="w-64 h-64" />
            </div>
            
            <div className="w-48 flex-shrink-0">
              <div className="bg-secondary w-full aspect-[2/3] rounded-r-md shadow-xl border-l-4 border-black/30 flex items-center justify-center">
                <h4 className="font-display text-xl text-primary-container text-center px-4">Chronicles of the Sun</h4>
              </div>
            </div>

            <div className="flex-1">
              <span className="text-secondary font-display text-xs tracking-widest uppercase mb-2 block">Legendary Tier</span>
              <h3 className="font-display text-3xl text-on-surface mb-3">The Solar Inversion</h3>
              <p className="text-on-surface-variant font-body mb-6 text-lg leading-relaxed">
                A meticulously detailed account of the era where the sun ceased to set, transforming the desert kingdoms into eternal glass wastelands.
              </p>
              <div className="flex items-center gap-4">
                <button 
                  onClick={onBookClick}
                  className="bg-primary text-on-primary px-6 py-2 rounded-md font-body italic text-sm hover:opacity-90 transition-opacity"
                >
                  Read Now
                </button>
                <button className="text-secondary flex items-center gap-1 font-body italic text-sm">
                  <Bookmark className="w-4 h-4" /> 
                  Save to Inkwell
                </button>
              </div>
            </div>
          </div>
          <div className="h-6 w-full mt-4 rounded-xl bg-gradient-to-b from-[#4a3728] to-[#2d1e12] shadow-lg" />
        </section>
      </div>

      <footer className="mt-32 max-w-4xl mx-auto text-center border-t border-outline-variant/20 pt-12 pb-24">
        <p className="font-body italic text-on-surface-variant mb-4">"Not all those who wander the stacks are lost."</p>
        <div className="flex justify-center gap-8 text-stone-400">
          <Sparkles className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
          <BookOpen className="w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
        </div>
      </footer>
    </main>
  );
};
