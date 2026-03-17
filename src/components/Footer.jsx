import React from 'react';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12 border-t border-brand-border">
      <div className="container-px">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-black font-display tracking-tightest mb-8 uppercase">
              SEWA MOBIL<br /><span className="text-brand-red">CEPAT & MUDAH.</span>
            </h2>
            <p className="text-sm text-neutral-500 font-medium mb-8 leading-relaxed max-w-sm uppercase tracking-widest italic">
               Melayani kebutuhan transportasi harian dan perjalanan jauh dengan armada terbaik.
            </p>
            <div className="flex gap-4">
               {[Instagram, Twitter, Facebook].map((Icon, i) => (
                   <a key={i} href="https://instagram.com" target="_blank" className="w-10 h-10 border border-brand-border flex items-center justify-center hover:bg-brand-red p-3 transition-all duration-300">
                       <Icon size={16} />
                   </a>
               ))}
            </div>
          </div>

          <div>
             <h4 className="text-[10px] font-black tracking-[0.2em] text-[#555] mb-8 uppercase">HUBUNGI KAMI</h4>
             <ul className="flex flex-col gap-6">
                <li className="flex items-center gap-4 text-neutral-400 font-medium text-xs">
                  <Phone size={14} className="text-brand-red" /> +62 812 3456 789
                </li>
                <li className="flex items-center gap-4 text-neutral-400 font-medium text-xs">
                  <Mail size={14} className="text-brand-red" /> info@rentcar.id
                </li>
                <li className="flex items-center gap-4 text-neutral-400 font-medium leading-relaxed text-xs">
                  <MapPin size={14} className="text-brand-red shrink-0" /> Jl. Sudirman No. 45, Jakarta Selatan 12920, Indonesia
                </li>
             </ul>
          </div>

          <div>
             <h4 className="text-[10px] font-black tracking-[0.2em] text-[#555] mb-8 uppercase">PENTING</h4>
             <ul className="flex flex-col gap-6">
                <li className="text-neutral-400 font-medium hover:text-white transition-colors cursor-pointer text-xs uppercase">Syarat & Ketentuan</li>
                <li className="text-neutral-400 font-medium hover:text-white transition-colors cursor-pointer text-xs uppercase">Kebijakan Privasi</li>
                <li className="text-neutral-400 font-medium hover:text-white transition-colors cursor-pointer text-xs uppercase">Cara Pembayaran</li>
                <li className="text-neutral-400 font-medium hover:text-white transition-colors cursor-pointer text-xs uppercase">Bantuan</li>
             </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-brand-red flex items-center justify-center text-[10px] font-black uppercase">RC</div>
             <span className="text-xs font-black tracking-tighter uppercase whitespace-nowrap">RENTCAR<span className="text-brand-red">.ID</span> © 2026. SEMUA HAK DILINDUNGI.</span>
           </div>
           
           <div className="flex flex-wrap gap-8 text-[9px] font-black tracking-[0.3em] text-[#555] justify-center">
               <span>DKI JAKARTA</span>
               <span>BALI</span>
               <span>SURABAYA</span>
               <span>YOGYAKARTA</span>
               <span>BANDUNG</span>
               <span>MEDAN</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
