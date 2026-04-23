"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const FEED = [
  { id: 1, size: "col-span-2 row-span-2", image: "/images/sneaker-white.png" },
  { id: 2, size: "col-span-1 row-span-1", image: "/images/sneaker-orange.png" },
  { id: 3, size: "col-span-1 row-span-1", image: "/images/sneaker-neon.png" },
  { id: 4, size: "col-span-1 row-span-2", image: "/images/sneaker-black.png" },
  { id: 5, size: "col-span-1 row-span-1", image: "/images/sneaker-cream.png" },
];

export const BentoFeed = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <div>
            <h2 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50">Social Feed</h2>
            <h3 className="text-6xl font-black tracking-tighter uppercase">Join the Club</h3>
          </div>
          <button className="text-[var(--accent)] font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:opacity-50 transition-opacity">
            Follow @sneakerdrop
          </button>
        </div>

        <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[800px]">
          {FEED.map((item) => (
            <div 
              key={item.id} 
              className={cn("relative rounded-[40px] overflow-hidden bg-neutral-900 group cursor-pointer", item.size)}
            >
              <Image
                src={item.image}
                alt="Feed item"
                fill
                className="object-contain p-10 group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold text-xs uppercase tracking-widest border border-white px-4 py-2 rounded-full">Shop Now</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
