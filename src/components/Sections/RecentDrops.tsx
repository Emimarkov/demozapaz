"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const DROPS = [
  { id: 1, name: "Midnight Shadow", date: "24.04", image: "/images/sneaker-black.png", side: "left" },
  { id: 2, name: "Volt Runner", date: "28.04", image: "/images/sneaker-neon.png", side: "right" },
];

export const RecentDrops = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = containerRef.current?.querySelectorAll(".drop-card");
    
    cards?.forEach((card: any) => {
      const isLeft = card.dataset.side === "left";
      
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 20%",
          scrub: 1,
        },
        x: isLeft ? -200 : 200,
        opacity: 0,
        clipPath: isLeft ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
        duration: 1,
        ease: "power2.out",
      });
    });
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="px-10 mb-20">
        <h2 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50">Lanzamientos</h2>
        <h3 className="text-6xl font-black tracking-tighter uppercase">Drops Recientes</h3>
      </div>

      <div className="flex flex-col gap-20 px-10">
        {DROPS.map((drop) => (
          <div 
            key={drop.id} 
            data-side={drop.side}
            className="drop-card relative flex items-center justify-between group h-[400px] bg-neutral-900 rounded-[40px] overflow-hidden"
          >
            <div className={`w-1/2 p-12 z-10 ${drop.side === 'right' ? 'order-2 text-right' : ''}`}>
              <span className="text-sm font-mono text-[var(--accent)] mb-4 block">Available {drop.date}</span>
              <h4 className="text-5xl font-black uppercase mb-8">{drop.name}</h4>
              <button className="bg-white text-black px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[var(--accent)] hover:text-white transition-colors">
                Notify Me
              </button>
            </div>
            
            <div className={`absolute top-1/2 -translate-y-1/2 w-3/4 h-[120%] z-0 ${drop.side === 'left' ? '-right-20' : '-left-20'}`}>
              <Image
                src={drop.image}
                alt={drop.name}
                fill
                className="object-contain opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 grayscale group-hover:grayscale-0"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
