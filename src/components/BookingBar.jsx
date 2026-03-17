import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';

export default function BookingBar() {
  return (
    <section className="relative -mt-10 z-30 px-4 flex justify-center w-full">
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-5xl bg-white text-brand-black p-6 md:p-10 shadow-xl border border-neutral-100"
      >
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 text-center md:text-left">
          <div className="flex-1">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <MapPin className="text-brand-red w-5 h-5" />
              <h4 className="text-[10px] font-black tracking-[0.3em] text-[#888] uppercase">DAERAH OPERASIONAL</h4>
            </div>
            <p className="text-xl font-black font-display text-brand-black uppercase tracking-tight">JAKARTA • BALI • SURABAYA • JOGJA • SEMARANG</p>
          </div>
          
          <div className="h-[1px] md:h-12 w-full md:w-[1px] bg-neutral-200" />

          <div className="flex-1">
             <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <Phone className="text-brand-red w-5 h-5" />
              <h4 className="text-[10px] font-black tracking-[0.3em] text-[#888] uppercase">BOOKING VIA WHATSAPP</h4>
            </div>
            <a href="https://wa.me/628123456789" className="text-xl font-black font-display text-brand-red hover:underline tracking-tight">+62 812 3456 789</a>
          </div>

          <a href="https://wa.me/628123456789" className="btn-primary w-full md:w-auto py-5 px-12 text-center text-sm">
            CHAT SEKARANG
          </a>
        </div>
      </motion.div>
    </section>
  );
}
