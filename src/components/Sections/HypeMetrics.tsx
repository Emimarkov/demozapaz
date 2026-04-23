"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const METRICS = [
  { label: "Resale Value", value: 450, unit: "€", growth: "+120%" },
  { id: "stock", label: "Stock Disponible", value: 12, unit: "PARES", growth: "-15%" },
  { label: "Usuarios en espera", value: 4500, unit: "", growth: "HOT" },
];

export const HypeMetrics = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] px-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50 text-[var(--accent)]">Tech Data</h2>
          <h3 className="text-6xl font-black tracking-tighter uppercase">Hype Metrics</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {METRICS.map((metric, i) => (
            <div key={i} className="glass p-10 rounded-[40px] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
                <span className="text-8xl font-black">{i + 1}</span>
              </div>
              
              <h4 className="text-xs uppercase tracking-widest font-bold opacity-50 mb-8">{metric.label}</h4>
              
              <div className="flex items-baseline gap-2 mb-4">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  className="text-7xl font-black tracking-tighter"
                >
                  {metric.value}
                </motion.span>
                <span className="text-xl font-bold opacity-50">{metric.unit}</span>
              </div>

              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest">{metric.growth}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline (Prompt 8) */}
        <div className="mt-32 pt-32 border-t border-white/5">
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold mb-16 text-center opacity-30">Drop Timeline</h4>
          <div className="relative flex justify-between items-start max-w-4xl mx-auto">
            <div className="absolute top-4 left-0 w-full h-[1px] bg-white/10 z-0" />
            
            {[
              { step: "Diseño", status: "Done" },
              { step: "Fabricación", status: "Done" },
              { step: "Logística", status: "Active" },
              { step: "Tu puerta", status: "Soon" }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                <div className={cn(
                  "w-8 h-8 rounded-full mb-4 flex items-center justify-center border-2 transition-colors duration-500",
                  item.status === 'Done' ? "bg-[var(--accent)] border-[var(--accent)]" : 
                  item.status === 'Active' ? "bg-white border-white animate-pulse" : "bg-black border-white/20"
                )} />
                <span className="text-[10px] uppercase font-bold tracking-widest mb-1">{item.step}</span>
                <span className="text-[8px] uppercase opacity-40 font-mono">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
