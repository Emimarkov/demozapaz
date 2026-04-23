"use client";

import React from "react";
import gsap from "gsap";

const EVENTS = [
  "Envío a Madrid realizado",
  "Quedan 2 pares en talle 42",
  "Nuevo drop en 3 días",
  "Sold out en Shadow Pulse",
  "Envío a Buenos Aires realizado",
  "Solo 5 unidades en stock",
];

export const SalesTicker = () => {
  const tickerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;
    
    gsap.to(ticker, {
      xPercent: -50,
      duration: 15,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full z-[40] bg-[var(--accent)] text-black py-2 overflow-hidden border-t border-black/10">
      <div ref={tickerRef} className="flex whitespace-nowrap gap-20 items-center">
        {[...EVENTS, ...EVENTS].map((text, i) => (
          <div key={i} className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
            <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};
