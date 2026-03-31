import React from 'react';
import { 
  Feather, 
  PenTool, 
  Compass, 
  Settings, 
  Plus, 
  BookOpen,
  User
} from 'lucide-react';
import { cn } from '../lib/utils';
import { View } from '../types';

interface SideNavProps {
  activeView: string;
  onViewChange: (view: View) => void;
}

export const SideNav: React.FC<SideNavProps> = ({ activeView, onViewChange }) => {
  const navItems: Array<{ id: View; label: string; icon: any }> = [
    { id: 'landing', label: 'Home', icon: BookOpen },
    { id: 'drafts', label: 'Drafts', icon: Feather },
    { id: 'scribe', label: 'Scribe', icon: PenTool },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full z-40 bg-stone-50 dark:bg-stone-950 w-64 border-r-0 shadow-xl dark:shadow-stone-900/50 font-headline text-base">
      <div className="p-8 cursor-pointer group" onClick={() => onViewChange('landing')}>
        <h1 className="font-headline font-black text-xl text-amber-900 dark:text-amber-100 group-hover:text-amber-700 transition-colors">Lumina Chronicles</h1>
        <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">The Living Grimoire</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={cn(
                "w-full flex items-center space-x-3 py-3 px-6 transition-all duration-200 text-left",
                isActive 
                  ? "bg-amber-100/50 dark:bg-amber-900/20 text-amber-900 dark:text-amber-100 rounded-r-full shadow-[0_0_15px_rgba(234,194,139,0.3)]"
                  : "text-stone-500 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:translate-x-1"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 mt-auto border-t border-stone-200/20">
        <button className="w-full py-3 px-4 bg-primary text-on-primary rounded-lg font-headline text-sm tracking-wide shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" />
          New Chronicle
        </button>
        
        <button className="w-full flex items-center space-x-3 text-stone-500 dark:text-stone-400 py-3 px-6 mt-4 hover:bg-stone-100 dark:hover:bg-stone-900 transition-all text-left">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

interface BottomNavProps {
  activeView: string;
  onViewChange: (view: View) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 md:hidden bg-stone-100/80 dark:bg-stone-900/80 backdrop-blur-xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
      <button 
        onClick={() => onViewChange('landing' as View)}
        className={cn("flex flex-col items-center justify-center", activeView === 'landing' ? "text-amber-900" : "text-stone-400")}
      >
        <BookOpen className="w-6 h-6" />
        <span className="text-[10px] font-headline uppercase tracking-tighter">Home</span>
      </button>
      
      <button 
        onClick={() => onViewChange('drafts' as View)}
        className={cn("flex flex-col items-center justify-center", activeView === 'drafts' ? "text-amber-900" : "text-stone-400")}
      >
        <Feather className="w-6 h-6" />
        <span className="text-[10px] font-headline uppercase tracking-tighter">Inkwell</span>
      </button>
      
      <button 
        onClick={() => onViewChange('scribe' as View)}
        className={cn(
          "flex flex-col items-center justify-center rounded-full w-12 h-12 shadow-[0_0_20px_rgba(234,194,139,0.4)]",
          activeView === 'scribe' ? "bg-amber-200/30 text-amber-900" : "bg-stone-200/30 text-stone-400"
        )}
      >
        <PenTool className="w-6 h-6" />
        <span className="text-[10px] font-headline uppercase tracking-tighter">Quill</span>
      </button>
      
      <button 
        onClick={() => onViewChange('explore' as View)}
        className={cn("flex flex-col items-center justify-center", activeView === 'explore' ? "text-amber-900" : "text-stone-400")}
      >
        <Compass className="w-6 h-6" />
        <span className="text-[10px] font-headline uppercase tracking-tighter">Compass</span>
      </button>

      <button 
        onClick={() => onViewChange('profile' as View)}
        className={cn("flex flex-col items-center justify-center", activeView === 'profile' ? "text-amber-900" : "text-stone-400")}
      >
        <User className="w-6 h-6" />
        <span className="text-[10px] font-headline uppercase tracking-tighter">Profile</span>
      </button>
    </nav>
  );
};
