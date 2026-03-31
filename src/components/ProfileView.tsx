import React from 'react';
import { motion } from 'motion/react';
import { User, Settings, Shield, Bell, LogOut, Award, Book } from 'lucide-react';

export const ProfileView: React.FC = () => {
  return (
    <main className="md:ml-64 min-h-screen p-6 md:p-12 lg:p-20 bg-surface">
      <div className="max-w-4xl mx-auto">
        <motion.header 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-center gap-8 mb-16"
        >
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl group-hover:border-primary/40 transition-all duration-500">
              <img 
                src="https://picsum.photos/seed/scribe/300/300" 
                alt="Scribe Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-secondary text-on-secondary p-2 rounded-full shadow-lg">
              <Award className="w-5 h-5" />
            </div>
          </div>

          <div className="text-center md:text-left">
            <h2 className="font-display text-4xl text-on-surface mb-2">Master Scribe Aethelred</h2>
            <p className="font-body italic text-on-surface-variant text-lg">"The ink flows where the heart knows."</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
              <div className="bg-surface-container-highest px-4 py-1 rounded-full text-[10px] font-headline uppercase tracking-widest text-primary">Level 42 Alchemist</div>
              <div className="bg-surface-container-highest px-4 py-1 rounded-full text-[10px] font-headline uppercase tracking-widest text-secondary">12 Chronicles Bound</div>
            </div>
          </div>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-6">
            <h3 className="font-headline text-xl text-primary border-b border-outline-variant/30 pb-2">Grimoire Settings</h3>
            <div className="space-y-2">
              <ProfileItem icon={User} label="Identity Sigil" value="Aethelred the Unseen" />
              <ProfileItem icon={Shield} label="Warding & Privacy" value="Protected by Elder Runes" />
              <ProfileItem icon={Bell} label="Whisper Notifications" value="Enabled" />
              <ProfileItem icon={Settings} label="Ink & Parchment Prefs" value="Midnight / Vellum" />
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="font-headline text-xl text-primary border-b border-outline-variant/30 pb-2">Recent Achievements</h3>
            <div className="space-y-4">
              <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/20 flex items-center gap-4 group hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Book className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline text-sm text-on-surface">The First Spark</h4>
                  <p className="text-xs text-on-surface-variant">Bound your first chronicle in the Living Grimoire.</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/20 flex items-center gap-4 group hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline text-sm text-on-surface">Master of Metaphor</h4>
                  <p className="text-xs text-on-surface-variant">Used 100+ alchemical transformations.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-outline-variant/20 flex justify-between items-center">
          <button className="text-on-surface-variant hover:text-secondary flex items-center gap-2 font-headline text-sm transition-colors">
            <LogOut className="w-4 h-4" />
            Dissolve Session
          </button>
          <p className="text-[10px] font-body italic text-stone-400">Chronicle ID: LC-9928-AX-01</p>
        </div>
      </div>
    </main>
  );
};

const ProfileItem = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg border border-outline-variant/10 hover:border-primary/20 transition-all cursor-pointer group">
    <div className="flex items-center gap-3">
      <Icon className="w-4 h-4 text-primary/60 group-hover:text-primary transition-colors" />
      <span className="text-xs font-headline uppercase tracking-widest text-on-surface-variant">{label}</span>
    </div>
    <span className="text-sm font-body italic text-on-surface">{value}</span>
  </div>
);
