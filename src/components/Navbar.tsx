/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  setActivePage: (p: PageId) => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'services', label: 'SERVICES' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20proyek%20konstruksi%20atau%20renovasi%20rumah.";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo with Orange Primary & Black Uppercase impact */}
        <button
          onClick={() => setActivePage('home')}
          className="flex flex-col items-start font-display group focus:outline-none cursor-pointer"
        >
          <span className="text-lg sm:text-xl font-black uppercase tracking-wider text-white">
            TUKANG<span className="text-orange-500">RENOVASI</span>
          </span>
          <span className="text-[10px] font-mono font-medium tracking-widest text-zinc-400">
            TANGERANG
          </span>
        </button>

        {/* Desktop Menu - with Montserrat font & uppercase bold aesthetic */}
        <nav className="hidden md:flex items-center gap-1.5" aria-label="Desktop Navigation">
          {menuItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`relative px-4 py-2 text-xs font-display font-semibold tracking-wider transition-colors focus:outline-none cursor-pointer ${
                  isActive ? 'text-orange-500' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-orange-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Desktop WA Button */}
        <div className="hidden md:flex items-center">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-semibold font-display tracking-widest text-[#EA580C] transition-all hover:bg-orange-600 hover:text-white hover:border-[#EA580C]"
          >
            <Phone className="h-3.5 w-3.5" />
            WA KONSULTASI
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Slidedown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-900 bg-zinc-950 px-4 py-4"
          >
            <div className="flex flex-col gap-2">
              {menuItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActivePage(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-display font-bold tracking-wider ${
                      isActive
                        ? 'bg-orange-600/10 text-orange-500 border-l-4 border-orange-500 pl-3'
                        : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3.5 text-center text-sm font-bold font-display tracking-wider text-white hover:bg-orange-700 shadow-lg shadow-orange-950/20"
              >
                <Phone className="h-4 w-4" />
                DENGAN WHATSAPP (+62 813)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
