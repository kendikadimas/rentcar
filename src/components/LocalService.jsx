import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';

const cities = ["Jakarta", "Bali", "Surabaya", "Jogja", "Bandung", "Semarang", "Medan", "Malang"];
const reviews = [
  { name: "Andi Saputra", city: "Jakarta", text: "Pelayanan sangat ramah, mobil Avanza bersih dan mesin oke banget pas tanjakan." },
  { name: "Dewi Lestari", city: "Bali", text: "Harganya jujur, gak ada biaya aneh-aneh. Recommended buat liburan keluarga." },
  { name: "Budi Santoso", city: "Surabaya", text: "Driver tepat waktu, sopan, dan paham jalan pintas pas lagi macet-macetnya." }
];

export default function LocalService() {
  return (
    <section id="local" className="py-24 bg-white text-brand-black px-4 overflow-hidden border-t border-neutral-100">
      <div className="container-px">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="flex-1">
             <motion.h2 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="text-3xl md:text-4xl font-black font-display tracking-tightest mb-4 uppercase"
             >
               TERSEDIA DI <span className="text-brand-red">8 KOTA.</span>
             </motion.h2>
             <p className="text-sm text-neutral-500 font-medium mb-12 uppercase tracking-widest leading-relaxed">
               Siap melayani kebutuhan perjalanan Anda di berbagai kota besar di Indonesia.
             </p>
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
               {cities.map((city, i) => (
                 <div key={i} className="flex items-center gap-3 p-4 bg-neutral-50 border border-neutral-100 group hover:border-brand-red transition-all cursor-default">
                    <MapPin size={14} className="text-brand-red shrink-0" />
                    <span className="text-xs font-black tracking-widest uppercase">{city}</span>
                 </div>
               ))}
             </div>
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-black font-display mb-8 uppercase tracking-widest leading-none">Apa Kata Customer Kami?</h3>
            <div className="space-y-6">
               {reviews.map((rev, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 border border-neutral-100 bg-neutral-50/20 relative"
                  >
                     <div className="flex gap-1 mb-4">
                        {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="#E11D48" stroke="none" />)}
                     </div>
                     <p className="text-sm font-medium italic text-neutral-600 mb-6 leading-relaxed">"{rev.text}"</p>
                     <div className="flex items-center justify-between">
                        <span className="text-xs font-black tracking-widest uppercase">{rev.name}</span>
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest italic">{rev.city}</span>
                     </div>
                     <div className="absolute top-0 right-0 w-12 h-12 bg-brand-red pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity" />
                  </motion.div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
