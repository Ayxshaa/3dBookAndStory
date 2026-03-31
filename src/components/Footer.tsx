import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-ink/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Logo */}
        <div className="font-serif text-2xl font-bold text-accent">
          Lumina Chronicles
        </div>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-12">
          <FooterLink label="Archive" />
          <FooterLink label="Manifesto" />
          <FooterLink label="Legal Sigils" />
        </nav>

        {/* Copyright */}
        <div className="text-ink/40 text-sm font-light italic text-center md:text-right">
          © 2024 The Living Grimoire. All rights reserved preserved in ink.
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ label }: { label: string }) => (
  <a href="#" className="text-ink/60 hover:text-ink transition-colors uppercase tracking-widest text-xs font-bold">
    {label}
  </a>
);
