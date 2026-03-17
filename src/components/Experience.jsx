import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, CalendarDays } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
       title: 'SUPIR RAMAH',
       desc: 'Driver kami berpengalaman, sopan, dan sigap membantu Anda selama di perjalanan.',
       icon: <UserCheck className="w-8 h-8 text-brand-red" />
    },
    {
       title: 'HARGA TRANSPARAN',
       desc: 'Tidak ada biaya tersembunyi. Harga yang Anda lihat adalah harga yang Anda bayar.',
       icon: <ShieldCheck className="w-8 h-8 text-brand-red" />
    },
    {
       title: 'UNIT TERAWAT',
       desc: 'Seluruh armada kami rutin diservis untuk memastikan performa mesin yang prima dan bersih.',
       icon: <CalendarDays className="w-8 h-8 text-brand-red" />
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white text-brand-black px-4 overflow-hidden">
      <div className="container-px">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8 text-center md:text-left">
            <div className="max-w-xl">
               <motion.h2 
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 className="text-3xl md:text-4xl font-black font-display tracking-tightest mb-4 uppercase"
               >
                 KEUNGGULAN <span className="text-brand-red">LAYANAN.</span>
               </motion.h2>
               <p className="text-[10px] font-black tracking-[0.2em] text-[#888] uppercase">
                 Kenyamanan Pelanggan Adalah Prioritas Kami.
               </p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-brand-black/5 pt-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 border border-neutral-100 bg-neutral-50/10 hover:border-brand-red/50 hover:bg-neutral-50 transition-all duration-300"
            >
              <div className="mb-8 p-4 bg-white shadow-sm inline-block group-hover:scale-110 transition-transform">
                {exp.icon}
              </div>
              <h3 className="text-xl font-black font-display mb-4 tracking-tightest leading-none uppercase">{exp.title}</h3>
              <p className="text-sm text-neutral-500 font-medium leading-relaxed group-hover:text-neutral-700">
                {exp.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Simple Stats - Merakyat Vibe */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[ 
                { val: '350+', lab: 'ARMADA UNIT' },
                { val: '15,000+', lab: 'TOTAL SEWA' },
                { val: '10+', lab: 'KOTA BESAR' },
                { val: '100%', lab: 'PUAS & AMAN' }
            ].map((stat, i) => (
                <div key={i} className="bg-white p-6 text-center border-b-2 border-brand-red shadow-sm group hover:scale-105 transition-all">
                    <div className="text-2xl font-black font-display text-brand-black mb-1">{stat.val}</div>
                    <div className="text-[9px] font-black tracking-widest text-neutral-400 uppercase">{stat.lab}</div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
