"use client";

import React from "react";
import { ArrowUpRight, Globe, MessageCircle, Share2 } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";

export const Footer = () => {
  return (
    <footer className="py-32 px-10 bg-[#0a0a0a] border-t border-white/5 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-4xl font-black tracking-tighter mb-8">SNEAKER<span className="text-[var(--accent)]">DROP</span></h2>
          <p className="text-sm opacity-50 max-w-sm mb-12">
            Elevando la cultura urbana a través de drops exclusivos y diseño premium. El futuro del calzado es ahora.
          </p>
          <div className="flex gap-6">
            <MagneticButton><Globe className="w-5 h-5 cursor-pointer hover:text-[var(--accent)] transition-colors" /></MagneticButton>
            <MagneticButton><MessageCircle className="w-5 h-5 cursor-pointer hover:text-[var(--accent)] transition-colors" /></MagneticButton>
            <MagneticButton><Share2 className="w-5 h-5 cursor-pointer hover:text-[var(--accent)] transition-colors" /></MagneticButton>
          </div>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 opacity-30">Legal</h4>
          <ul className="flex flex-col gap-4 text-xs uppercase tracking-widest font-bold">
            <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Términos</a></li>
            <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Privacidad</a></li>
            <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Cookies</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 opacity-30">Soporte</h4>
          <ul className="flex flex-col gap-4 text-xs uppercase tracking-widest font-bold">
            <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Envíos</a></li>
            <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Devoluciones</a></li>
            <li><a href="#" className="hover:text-[var(--accent)] transition-colors flex items-center gap-2">Contacto <ArrowUpRight className="w-3 h-3" /></a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-32 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold opacity-30">
        <p>© 2026 SNEAKERDROP. ALL RIGHTS RESERVED.</p>
        <p>CREATED BY SILIO</p>
      </div>
    </footer>
  );
};
