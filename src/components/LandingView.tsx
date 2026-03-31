import React from 'react';
import { motion } from 'motion/react';
import { Search, User, Book, BookOpen, ArrowRight, Bookmark, PenTool } from 'lucide-react';

interface LandingViewProps {
  onStart: () => void;
  onExplore: () => void;
  onMyStories: () => void;
  onProfile: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStart, onExplore, onMyStories, onProfile }) => {
  return (
    <div className="min-h-screen bg-[#f9f7f2] text-[#1a1a1a] font-sans selection:bg-[#e2c08d]/30">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#f9f7f2]/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Book className="w-6 h-6 text-[#7d4e3a]" />
            <span className="font-serif text-2xl font-bold tracking-tight text-[#7d4e3a]">Lumina Chronicles</span>
          </div>

          <nav className="hidden md:flex items-center gap-12">
            <NavLink label="Library" onClick={onExplore} />
            <NavLink label="My Stories" onClick={onMyStories} />
            <NavLink label="Profile" onClick={onProfile} />
          </nav>

          <div className="flex items-center gap-6">
            <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <Search className="w-5 h-5 text-black/60" />
            </button>
            <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
              <User className="w-5 h-5 text-black/60" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-40 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-7xl md:text-8xl font-bold leading-[0.9] font-serif">
                Every Soul <br />
                <span className="italic font-light">is a Story.</span>
              </h1>
              <p className="text-xl text-black/70 leading-relaxed max-w-lg font-light">
                Welcome to the Living Grimoire, where your memories become illuminated manuscripts. 
                Step into a world of magical realism and preserve your legacy.
              </p>
              <div className="flex flex-wrap items-center gap-8 pt-4">
                <button 
                  onClick={onStart}
                  className="bg-gradient-to-br from-[#e2c08d] to-[#c5a059] text-white px-8 py-4 rounded-sm font-serif text-lg font-medium shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center gap-3"
                >
                  <BookOpen className="w-5 h-5" />
                  Upload Your Story
                </button>
                <button 
                  onClick={onExplore}
                  className="flex items-center gap-2 font-serif text-lg text-black/80 hover:text-black transition-colors group"
                >
                  Explore Stories
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 bg-white p-4 shadow-2xl rounded-sm border border-black/5 transform rotate-1">
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <img 
                    src="https://picsum.photos/seed/grimoire/800/800" 
                    alt="The Living Grimoire" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-0 right-8 w-10 h-20 bg-[#7d4e3a] flex items-end justify-center pb-2 shadow-md">
                    <div className="w-2 h-2 rounded-full bg-white/30" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#e2c08d]/10 blur-[80px] rounded-full -z-10" />
            </motion.div>
          </div>
        </section>

        {/* Archives Section */}
        <section className="py-32 px-6 bg-white/40">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-20">
              <h2 className="text-5xl font-bold text-black font-serif">The Curated Archives</h2>
              <div className="w-24 h-1 bg-[#7d4e3a] mx-auto rounded-full" />
              <p className="text-xl text-black/60 max-w-2xl mx-auto font-light">
                Hand-picked tales from our most prolific scribes, bound in digital leather and preserved for eternity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Featured Card */}
              <div className="md:col-span-2 bg-[#f9f7f2] rounded-sm overflow-hidden shadow-xl flex flex-col md:flex-row border border-black/5">
                <div className="md:w-1/2 h-64 md:h-auto relative">
                  <img 
                    src="https://picsum.photos/seed/weaver/600/800" 
                    alt="The Weaver's Paradox" 
                    className="w-full h-full object-cover grayscale-[0.2] sepia-[0.2]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#7d4e3a]/10 mix-blend-multiply" />
                </div>
                <div className="md:w-1/2 p-10 flex flex-col justify-center space-y-6">
                  <span className="text-xs uppercase tracking-[0.3em] text-[#7d4e3a] font-bold">Legendary Tale</span>
                  <h3 className="text-4xl font-bold text-black leading-tight font-serif">The Weaver's Paradox</h3>
                  <p className="text-black/70 font-light leading-relaxed">
                    A story about a man who discovered he could re-thread the tapestry of his own childhood, 
                    only to find the colors fading with every stitch.
                  </p>
                  <button 
                    onClick={() => onExplore()} 
                    className="flex items-center gap-2 text-[#7d4e3a] font-serif text-lg hover:underline group"
                  >
                    Begin Reading
                    <Book className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Recently Scribed */}
              <div className="bg-[#e8e4db] p-8 rounded-sm shadow-lg border border-black/5 flex flex-col space-y-8">
                <h4 className="text-2xl font-bold text-black border-b border-black/10 pb-4 font-serif">Recently Scribed</h4>
                <div className="space-y-6">
                  <RecentItem title="Mists of Aetheria" author="Elena Thorne" onClick={onExplore} />
                  <RecentItem title="The Clockwork Heart" author="Julian Vane" onClick={onExplore} />
                </div>
                <div className="mt-auto pt-8 opacity-10 flex justify-end">
                  <PenTool className="w-16 h-16" />
                </div>
              </div>

              {/* Nightly Whispers */}
              <div className="bg-[#f9f7f2] p-10 rounded-sm shadow-md border border-black/5 flex flex-col justify-end space-y-4 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#7d4e3a]/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform" />
                <h4 className="text-3xl font-bold text-black font-serif">Nightly Whispers</h4>
                <p className="text-black/60 font-light">
                  Explore stories written exclusively during the twilight hours.
                </p>
              </div>

              {/* Annotate Card */}
              <div className="md:col-span-2 bg-[#f9f7f2] p-10 rounded-sm shadow-md border border-black/5 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-6">
                  <h4 className="text-4xl font-bold text-black font-serif">Annotate your legacy.</h4>
                  <p className="text-black/60 font-light leading-relaxed">
                    Our unique scribing interface allows you to add margin notes, sketches, and magical sigils to make them truly your own.
                  </p>
                  <button 
                    onClick={onStart}
                    className="bg-[#7d4e3a] text-white px-8 py-3 rounded-sm font-serif text-lg hover:bg-[#7d4e3a]/90 transition-colors"
                  >
                    Start Your Journal
                  </button>
                </div>
                <div className="w-32 h-32 flex items-center justify-center opacity-20">
                  <Bookmark className="w-24 h-24 text-[#7d4e3a]" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-black/5 bg-[#f9f7f2]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="font-serif text-2xl font-bold text-[#7d4e3a]">
            Lumina Chronicles
          </div>
          <nav className="flex flex-wrap justify-center gap-12">
            <FooterLink label="Archive" />
            <FooterLink label="Manifesto" />
            <FooterLink label="Legal Sigils" />
          </nav>
          <div className="text-black/40 text-sm font-light italic text-center md:text-right">
            © 2024 The Living Grimoire. All rights reserved preserved in ink.
          </div>
        </div>
      </footer>
    </div>
  );
};

const NavLink = ({ label, active = false, onClick }: { label: string; active?: boolean; onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`font-serif text-lg tracking-wide transition-all relative py-1 ${active ? 'text-[#7d4e3a] font-medium' : 'text-black/60 hover:text-black'}`}
  >
    {label}
    {active && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#7d4e3a] rounded-full" />}
  </button>
);

const RecentItem = ({ title, author, onClick }: { title: string; author: string; onClick: () => void }) => (
  <div className="flex gap-4 group cursor-pointer" onClick={onClick}>
    <div className="w-12 h-16 bg-white shadow-sm rounded-sm flex-shrink-0 overflow-hidden border border-black/5 group-hover:shadow-md transition-shadow">
      <img src={`https://picsum.photos/seed/${title}/100/150`} alt={title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    <div className="flex flex-col justify-center">
      <h5 className="font-bold text-black group-hover:text-[#7d4e3a] transition-colors font-serif">{title}</h5>
      <p className="text-xs text-black/50 italic">by {author}</p>
    </div>
  </div>
);

const FooterLink = ({ label }: { label: string }) => (
  <a href="#" className="text-black/60 hover:text-black transition-colors uppercase tracking-widest text-xs font-bold">
    {label}
  </a>
);
