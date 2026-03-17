import React, { useState } from 'react';
import { Menu, X, Car } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-brand-black/95 border-b border-brand-border h-16 flex items-center">
      <div className="container-px w-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
              <Car className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white font-display">
            RENT<span className="text-brand-red">CAR</span>.ID
          </span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold tracking-[0.2em]">
          <a href="#fleet" className="hover:text-brand-red transition-colors text-white">ARMADA</a>
          <a href="#experience" className="hover:text-brand-red transition-colors text-white">KEUNGGULAN</a>
          <a href="#faq" className="hover:text-brand-red transition-colors text-white">TANYA JAWAB</a>
          <a href="https://wa.me/628123456789" target="_blank" className="btn-primary py-2 px-6">HUBUNGI KAMI</a>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white active:scale-90 transition-transform">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-16 bg-brand-black z-40 md:hidden p-8 flex flex-col gap-8 text-center"
          >
            <a onClick={() => setIsOpen(false)} href="#fleet" className="text-3xl font-black font-display text-white">ARMADA</a>
            <a onClick={() => setIsOpen(false)} href="#experience" className="text-3xl font-black font-display text-white">KEUNGGULAN</a>
            <a onClick={() => setIsOpen(false)} href="#faq" className="text-3xl font-black font-display text-white">FAQ</a>
            <a href="https://wa.me/628123456789" target="_blank" className="btn-primary py-4 text-sm font-bold">WHATSAPP KAMI</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
