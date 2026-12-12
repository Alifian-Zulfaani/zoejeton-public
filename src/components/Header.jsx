import { useState } from 'react';
import { NAV_ITEMS } from '../data/landing';
import { useScrollSpy } from '../hooks/useScrollSpy';
import Icon from './ui/Icon';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS, { defaultSection: 'hero' });

  return (
    <header className="sticky top-0 w-full z-50 bg-surface border-b-4 border-on-background">
      <nav
        aria-label="Navigasi Utama"
        className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto relative"
      >
        {/* Brand Logo */}
        <div className="flex items-center">
          <a
            href="#hero"
            className="text-headline-md font-display-lg font-black tracking-tighter text-on-surface uppercase select-none hover:text-primary transition-colors"
          >
            ZOEJETON
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`font-label-bold text-label-bold uppercase tracking-wider transition-all relative py-2 px-1 hover:text-primary ${
                activeSection === item.id
                  ? 'text-primary underline decoration-4 underline-offset-8 font-black'
                  : 'text-on-surface'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Action Button & Hamburger Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#pricing"
            className="hidden sm:inline-block font-label-bold text-label-bold px-6 py-2.5 brutalist-btn bg-primary text-on-primary uppercase font-bold"
          >
            Buat Undangan
          </a>

          {/* Hamburger Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 brutalist-border bg-surface-container-low text-on-surface hover:bg-primary-container transition-all active:translate-x-[2px] active:translate-y-[2px]"
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} className="w-6 h-6 block" strokeWidth={2.8} />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-surface border-b-4 border-on-background brutalist-shadow-lg p-6 flex flex-col gap-4 md:hidden z-50 animate-[slideDown_0.2s_ease-out]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`font-headline-md text-xl uppercase p-3 border-2 border-transparent hover:border-on-background hover:bg-primary-container transition-all ${
                  activeSection === item.id
                    ? 'bg-primary-container border-on-background font-black'
                    : ''
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setIsMenuOpen(false)}
              className="w-full py-4 mt-2 bg-primary text-on-primary brutalist-btn uppercase font-bold text-center"
            >
              Buat Undangan
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
