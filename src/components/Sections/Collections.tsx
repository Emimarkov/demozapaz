"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const PRODUCTS = [
  { id: 1, name: "Shadow Pulse", price: "€299", image: "/images/sneaker-black.png", color: "bg-neutral-900" },
  { id: 2, name: "Cream Drift", price: "€249", image: "/images/sneaker-cream.png", color: "bg-neutral-100" },
  { id: 3, name: "Silver Flux", price: "€329", image: "/images/sneaker-silver.png", color: "bg-neutral-200" },
  { id: 4, name: "Neon Strike", price: "€279", image: "/images/sneaker-neon.png", color: "bg-neutral-800" },
];

const ProductCard = ({ product }: { product: typeof PRODUCTS[0] }) => {
  const x = useSpring(0);
  const y = useSpring(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xRotation = ((mouseY - height / 2) / height) * 20;
    const yRotation = ((mouseX - width / 2) / width) * -20;

    x.set(xRotation);
    y.set(yRotation);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX: x, rotateY: y, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group cursor-pointer"
      data-cursor="VIEW"
    >
      <div className={cn("aspect-[4/5] rounded-3xl overflow-hidden relative transition-all duration-500 group-hover:scale-[0.98]", product.color)}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-8 group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Glass Overlay for Specs (Prompt 6) */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <div className="glass w-full p-4 rounded-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex justify-between items-center text-white">
              <span className="text-[10px] uppercase tracking-widest font-bold">Tech Specs</span>
              <span className="text-[10px]">9.5 US</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between items-start">
        <div>
          <h4 className="text-lg font-bold tracking-tight">{product.name}</h4>
          <p className="text-xs uppercase tracking-widest opacity-50 mt-1">Limited Edition</p>
        </div>
        <span className="font-mono text-sm">{product.price}</span>
      </div>
    </motion.div>
  );
};

export const Collections = () => {
  return (
    <section className="py-32 px-10 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <div>
            <h2 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50">Curated Series</h2>
            <h3 className="text-6xl font-black tracking-tighter uppercase">Colecciones<br/>Exclusivas</h3>
          </div>
          <button className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:opacity-50 transition-opacity">
            Ver Todas
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
