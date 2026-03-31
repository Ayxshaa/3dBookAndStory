import React from 'react';
import { Book, Bookmark, PenTool } from 'lucide-react';

export const Archives: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-5xl font-bold text-ink">The Curated Archives</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          <p className="text-xl text-ink/60 max-w-2xl mx-auto font-light">
            Hand-picked tales from our most prolific scribes, bound in digital leather and preserved for eternity.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Large Featured Card */}
          <div className="md:col-span-2 bg-parchment rounded-sm overflow-hidden shadow-xl flex flex-col md:flex-row border border-ink/5">
            <div className="md:w-1/2 h-64 md:h-auto relative">
              <img 
                src="https://picsum.photos/seed/weaver/600/800" 
                alt="The Weaver's Paradox" 
                className="w-full h-full object-cover grayscale-[0.2] sepia-[0.2]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent/10 mix-blend-multiply" />
            </div>
            <div className="md:w-1/2 p-10 flex flex-col justify-center space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] text-accent font-bold">Legendary Tale</span>
              <h3 className="text-4xl font-bold text-ink leading-tight">The Weaver's Paradox</h3>
              <p className="text-ink/70 font-light leading-relaxed">
                A story about a man who discovered he could re-thread the tapestry of his own childhood, 
                only to find the colors fading with every stitch.
              </p>
              <a href="#" className="flex items-center gap-2 text-accent font-serif text-lg hover:underline group">
                Begin Reading
                <Book className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Recently Scribed Sidebar */}
          <div className="bg-[#e8e4db] p-8 rounded-sm shadow-lg border border-ink/5 flex flex-col space-y-8">
            <h4 className="text-2xl font-bold text-ink border-b border-ink/10 pb-4">Recently Scribed</h4>
            <div className="space-y-6">
              <RecentItem title="Mists of Aetheria" author="Elena Thorne" />
              <RecentItem title="The Clockwork Heart" author="Julian Vane" />
            </div>
            <div className="mt-auto pt-8 opacity-10 flex justify-end">
              <PenTool className="w-16 h-16" />
            </div>
          </div>

          {/* Bottom Small Card */}
          <div className="bg-parchment p-10 rounded-sm shadow-md border border-ink/5 flex flex-col justify-end space-y-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform" />
            <h4 className="text-3xl font-bold text-ink">Nightly Whispers</h4>
            <p className="text-ink/60 font-light">
              Explore stories written exclusively during the twilight hours.
            </p>
          </div>

          {/* Bottom Wide Card */}
          <div className="md:col-span-2 bg-parchment p-10 rounded-sm shadow-md border border-ink/5 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h4 className="text-4xl font-bold text-ink">Annotate your legacy.</h4>
              <p className="text-ink/60 font-light leading-relaxed">
                Our unique scribing interface allows you to add margin notes, sketches, and magical sigils to make them truly your own.
              </p>
              <button className="bg-accent text-white px-8 py-3 rounded-sm font-serif text-lg hover:bg-accent/90 transition-colors">
                Start Your Journal
              </button>
            </div>
            <div className="w-32 h-32 flex items-center justify-center opacity-20">
              <Bookmark className="w-24 h-24 text-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RecentItem = ({ title, author }: { title: string; author: string }) => (
  <div className="flex gap-4 group cursor-pointer">
    <div className="w-12 h-16 bg-white shadow-sm rounded-sm flex-shrink-0 overflow-hidden border border-ink/5 group-hover:shadow-md transition-shadow">
      <img 
        src={`https://picsum.photos/seed/${title}/100/150`} 
        alt={title} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="flex flex-col justify-center">
      <h5 className="font-bold text-ink group-hover:text-accent transition-colors">{title}</h5>
      <p className="text-xs text-ink/50 italic">by {author}</p>
    </div>
  </div>
);
