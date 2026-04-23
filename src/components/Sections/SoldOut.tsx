"use client";

import React from "react";
import { Bell } from "lucide-react";
import { motion } from "framer-motion";

export const SoldOut = () => {
  return (
    <section className="px-10 py-20">
      <div className="relative h-[400px] rounded-[40px] overflow-hidden flex flex-col items-center justify-center text-center p-10">
        {/* Metallic Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 via-neutral-400 to-neutral-800 opacity-20" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
        
        <div className="relative z-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.4em] mb-6 text-[var(--accent)]">Special Edition</h2>
          <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-10">SOLD OUT</h3>
          <p className="text-sm uppercase tracking-widest opacity-60 mb-12 max-w-md mx-auto">
            Todas las unidades del primer drop se han agotado. Suscríbete para el próximo lanzamiento.
          </p>
          
          <motion.button
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="bg-white text-black px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-[var(--accent)] hover:text-white transition-colors group"
          >
            <Bell className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            Notificarme
          </motion.button>
        </div>
      </div>
    </section>
  );
};
