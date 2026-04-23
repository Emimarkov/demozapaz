"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

const IMAGES = [
  "/images/sneaker-white.png",
  "/images/sneaker-orange.png",
  "/images/sneaker-neon.png",
  "/images/sneaker-black.png",
  "/images/sneaker-cream.png",
  "/images/sneaker-silver.png",
];

export const Community = () => {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    const tickerWidth = ticker.offsetWidth;
    
    gsap.to(ticker, {
      x: -tickerWidth / 2,
      duration: 20,
      ease: "none",
      repeat: -1,
    });
  }, []);

  return (
    <section className="py-32 bg-white text-black overflow-hidden">
      <div className="px-10 mb-16 text-center">
        <h2 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50">Lookbook</h2>
        <h3 className="text-6xl font-black tracking-tighter uppercase">Nuestra Comunidad</h3>
      </div>

      <div className="relative flex whitespace-nowrap">
        <div ref={tickerRef} className="flex gap-4 min-w-full">
          {[...IMAGES, ...IMAGES].map((img, i) => (
            <div 
              key={i} 
              className="relative w-[300px] h-[400px] flex-shrink-0 rounded-2xl overflow-hidden bg-neutral-100"
            >
              <Image
                src={img}
                alt="Community post"
                fill
                className="object-contain p-8 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
