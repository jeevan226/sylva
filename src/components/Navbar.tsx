import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 lg:px-8 pt-3 pb-1 pointer-events-none">
      <div className="pointer-events-auto max-w-[1380px] mx-auto px-5 sm:px-7 h-14 sm:h-16 rounded-full liquid-glass-nav flex items-center justify-between gap-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="font-display text-2xl font-medium tracking-tight text-[#142318] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2C4E31] rounded"
        >
          Sylva
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#142318]/80"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="hover:text-[#142318] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#142318]/40"
          >
            Introduction
          </a>
          <a
            href="#pillars"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('pillars');
            }}
            className="hover:text-[#142318] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#142318]/40"
          >
            Care Pillars
          </a>
          <a
            href="#intake"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('intake');
            }}
            className="hover:text-[#142318] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#142318]/40"
          >
            Client Intake
          </a>
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('booking');
            }}
            className="hover:text-[#142318] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#142318]/40"
          >
            Book Session
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('booking')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full liquid-glass-btn-dark text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142318]"
          >
            Schedule Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full liquid-glass-btn-light text-[#142318] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-2 max-w-[1380px] mx-auto rounded-3xl liquid-glass-nav px-5 py-4 space-y-1.5">
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#142318] hover:bg-white/45 transition-colors"
          >
            Introduction
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('pillars')}
            className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#142318] hover:bg-white/45 transition-colors"
          >
            Care Pillars
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('intake')}
            className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#142318] hover:bg-white/45 transition-colors"
          >
            Client Intake
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('booking')}
            className="block w-full text-left py-2.5 px-3 rounded-xl text-sm font-medium text-[#142318] hover:bg-white/45 transition-colors"
          >
            Book Session
          </button>
        </div>
      )}
    </header>
  );
};
