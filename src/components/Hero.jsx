import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-24 pb-12 bg-brand-black">
      <div className="container-px w-full flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 md:pr-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-4">
               <span className="w-10 h-[1.5px] bg-brand-red"></span>
               <span className="text-[10px] font-black tracking-[0.3em] text-brand-red uppercase">RENTAL ANDAL & MUDAH</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black font-display leading-[1] text-white mb-8 uppercase tracking-tightest">
              PERJALANAN <span className="text-brand-red">NYAMAN</span>,<br />
              HARGA <span className="text-white/40">MERAKYAT.</span>
            </h1>
            <p className="text-sm md:text-base text-neutral-400 font-medium leading-relaxed max-w-lg mb-10 mix-blend-plus-lighter">
              Sewa mobil lepas kunci atau dengan supir di Indonesia. Unit bersih, mesin terawat, dan pendaftaran super cepat melalui WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#fleet" className="btn-primary flex items-center justify-center gap-3">
                LIHAT MOBIL <ArrowRight size={14} />
              </a>
              <a href="https://wa.me/628123456789" className="btn-outline flex items-center justify-center gap-3">
                HUBUNGI KAMI <Phone size={14} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full"
        >
          <div className="relative border-4 border-white/5 py-12 px-4 shadow-2xl">
             <img 
               src="/images/avanza.png" 
               alt="Avanza Modern Interior Exterior" 
               className="w-full h-auto object-cover scale-105" 
             />
             <div className="absolute bottom-4 right-4 bg-brand-red p-4 border-2 border-brand-black flex flex-col items-center">
                <span className="text-[10px] font-black tracking-widest leading-none">START FROM</span>
                <span className="text-lg font-black font-display leading-none">Rp 300rb</span>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
