import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Apakah bisa lepas kunci?",
    answer: "Ya, kami menyediakan layanan sewa mobil lepas kunci dengan syarat dan ketentuan yang mudah."
  },
  {
    question: "Apa saja syarat sewa mobil?",
    answer: "Cukup siapkan KTP, SIM A aktif, dan foto bukti tempat tinggal atau penginapan selama di lokasi tujuan."
  },
  {
    question: "Bagaimana jika terjadi kerusakan?",
    answer: "Kami sudah menyediakan asuransi dasar. Untuk kerusakan kecil akan dikenakan biaya klaim asuransi yang ringan."
  },
  {
    question: "Apakah harga sudah termasuk BBM?",
    answer: "Harga yang tertera belum termasuk BBM (kecuali paket dengan supir tertentu). Unit diserahkan dengan bensin secukupnya."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-brand-black text-white px-4">
      <div className="container-px w-full max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black font-display tracking-tightest mb-4 uppercase"
          >
            TANYA <span className="text-brand-red">JAWAB.</span>
          </motion.h2>
          <p className="text-[10px] font-black tracking-[0.2em] text-[#555] uppercase">
             HAL-HAL YANG SERING DITANYAKAN PELANGGAN KAMI.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-brand-border bg-brand-gray group hover:border-brand-red transition-all cursor-pointer">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex justify-between items-center text-left"
              >
                <span className="text-sm font-bold tracking-tight uppercase group-hover:text-brand-red transition-colors">{faq.question}</span>
                {openIndex === index ? <ChevronUp size={20} className="text-brand-red" /> : <ChevronDown size={20} className="text-neutral-600" />}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-xs md:text-sm text-neutral-400 font-medium leading-relaxed">
                        {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="text-[11px] font-bold text-neutral-500 mb-6 uppercase tracking-widest">BUTUH PERTANYAAN LAIN?</p>
            <a href="https://wa.me/628123456789" className="btn-primary">WHATSAPP ADMIN</a>
        </div>
      </div>
    </section>
  );
}
