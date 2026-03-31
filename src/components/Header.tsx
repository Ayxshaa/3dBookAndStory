import React from 'react';
import { Search, User, Book } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-parchment/80 backdrop-blur-md border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <Book className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
          <span className="font-serif text-2xl font-bold tracking-tight text-accent">Lumina Chronicles</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-12">
          <NavLink label="Library" />
          <NavLink label="My Stories" />
          <NavLink label="Profile" active />
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
            <Search className="w-5 h-5 text-ink/60" />
          </button>
          <button className="p-2 hover:bg-ink/5 rounded-full transition-colors">
            <User className="w-5 h-5 text-ink/60" />
          </button>
        </div>
      </div>
    </header>
  );
};

const NavLink = ({ label, active = false }: { label: string; active?: boolean }) => (
  <a 
    href="#" 
    className={`font-serif text-lg tracking-wide transition-all relative py-1
      ${active ? 'text-accent font-medium' : 'text-ink/60 hover:text-ink'}
    `}
  >
    {label}
    {active && (
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent rounded-full" />
    )}
  </a>
);
