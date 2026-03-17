import React from 'react';
import { motion } from 'framer-motion';
import { Users, Settings2, Info } from 'lucide-react';

const cars = [
  {
    id: 1,
    name: 'Toyota Avanza',
    category: 'MPV Favorit',
    image: '/images/avanza.png',
    specs: { transmisi: 'Manual/Auto', kapasitas: '7' },
    price: '350rb',
  },
  {
    id: 2,
    name: 'Mitsubishi Xpander',
    category: 'Modern MPV',
    image: '/images/avanza.png', // Fallback for demo
    specs: { transmisi: 'Auto', kapasitas: '7' },
    price: '450rb',
  },
  {
    id: 3,
    name: 'Honda Brio',
    category: 'City Car',
    image: '/images/crv.png', // Fallback for demo
    specs: { transmisi: 'Manual/Auto', kapasitas: '5' },
    price: '300rb',
  },
  {
    id: 4,
    name: 'Toyota Innova Zenix',
    category: 'Premium MPV',
    image: '/images/alphard.png', // Fallback for demo
    specs: { transmisi: 'Auto', kapasitas: '7' },
    price: '800rb',
  },
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-brand-black">
      <div className="container-px">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black font-display text-white mb-4 tracking-tighter uppercase"
            >
              ARMADA <span className="text-brand-red">RENTAL.</span>
            </motion.h2>
            <p className="text-xs md:text-sm text-neutral-500 font-medium leading-relaxed uppercase tracking-wider">
              PILIHAN MOBIL TERBAIK UNTUK KELUARGA DAN KEBUTUHAN TRANSPORTASI ANDA DI INDONESIA.
            </p>
          </div>
          <div className="flex items-center gap-1 group cursor-pointer text-[10px] font-black tracking-widest text-[#555] hover:text-brand-red transition-colors">
            UNIT BERSIH & TERAWAT <Info size={12} className="ml-1" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border border-brand-border bg-brand-gray p-4 flex flex-col hover:border-brand-red/50 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] bg-brand-black/50 overflow-hidden mb-6 flex items-center justify-center p-4">
                <img 
                  src={car.image} 
                  alt={car.name} 
                  className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-2 left-2 bg-[#1A1A1A] px-2 py-1 text-[9px] font-black tracking-[0.2em] text-neutral-500 border border-white/5 uppercase">
                    {car.category}
                </div>
              </div>

              <div className="flex flex-col flex-1">
                  <h3 className="text-sm font-black font-display text-white mb-4 uppercase tracking-tighter">{car.name}</h3>
                  
                  <div className="flex justify-between items-center mb-6 py-3 border-y border-white/5">
                      <div className="flex items-center gap-2">
                          <Settings2 className="w-3 h-3 text-brand-red" />
                          <span className="text-[10px] font-medium text-neutral-500">{car.specs.transmisi}</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <Users className="w-3 h-3 text-brand-red" />
                          <span className="text-[10px] font-medium text-neutral-500 text-right">{car.specs.kapasitas} Seat</span>
                      </div>
                  </div>

                  <div className="mt-auto flex justify-between items-end">
                      <div className="flex flex-col">
                          <span className="text-[9px] font-black text-neutral-600 uppercase tracking-widest leading-none mb-1">DARI</span>
                          <span className="text-base font-black text-white leading-none">Rp {car.price}</span>
                      </div>
                      <a href="https://wa.me/628123456789" className="text-[10px] font-black text-brand-red tracking-widest border-b border-brand-red pb-1 hover:text-white hover:border-white transition-all">
                        CEK UNIT
                      </a>
                  </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
