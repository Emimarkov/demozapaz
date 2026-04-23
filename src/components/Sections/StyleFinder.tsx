"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";

const STYLES = [
  { id: "sport", label: "Sport", icon: "⚡" },
  { id: "casual", label: "Casual", icon: "☕" },
  { id: "street", label: "Street", icon: "🏙️" },
];

const RECOMMENDATIONS: any = {
  sport: { name: "Velocity V2", image: "/images/sneaker-neon.png" },
  casual: { name: "Cream Drift", image: "/images/sneaker-cream.png" },
  street: { name: "Shadow Pulse", image: "/images/sneaker-black.png" },
};

export const StyleFinder = () => {
  const [selected, setSelected] = useState("sport");

  return (
    <section className="py-32 bg-white text-black px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
        <div className="w-full md:w-1/2">
          <h2 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50">Discovery</h2>
          <h3 className="text-6xl font-black tracking-tighter uppercase mb-12">Style Finder</h3>
          
          <div className="grid grid-cols-3 gap-4">
            {STYLES.map((style) => (
              <button
                key={style.id}
                onClick={() => setSelected(style.id)}
                className={cn(
                  "p-8 rounded-3xl border-2 flex flex-col items-center gap-4 transition-all duration-500",
                  selected === style.id ? "border-black bg-black text-white" : "border-neutral-100 hover:border-black"
                )}
              >
                <span className="text-3xl">{style.icon}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">{style.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2 h-[500px] relative flex items-center justify-center bg-neutral-100 rounded-[60px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 1.5, opacity: 0, rotate: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative w-full h-full flex flex-col items-center justify-center p-20"
            >
              <div className="relative w-full h-full">
                <Image
                  src={RECOMMENDATIONS[selected].image}
                  alt={RECOMMENDATIONS[selected].name}
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
              <div className="mt-8 text-center">
                <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Tu par ideal</h4>
                <p className="text-4xl font-black uppercase tracking-tighter">{RECOMMENDATIONS[selected].name}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
