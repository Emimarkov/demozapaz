"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import SplitType from "split-type";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";

const SNEAKERS = [
  {
    id: "white",
    name: "AIR MAX LUXE",
    image: "/images/sneaker-white.png",
    color: "#ffffff",
    accent: "#ff4d00",
  },
  {
    id: "orange",
    name: "VELOCITY V2",
    image: "/images/sneaker-orange.png",
    color: "#ff4d00",
    accent: "#ffffff",
  },
  {
    id: "neon",
    name: "NEON STRIKE",
    image: "/images/sneaker-neon.png",
    color: "#39ff14",
    accent: "#000000",
  },
];

export const Hero = () => {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const sneakerRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Reveal text animation
    if (textRef.current) {
      const split = new SplitType(textRef.current, { types: "chars" });
      gsap.from(split.chars, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.05,
        ease: "power4.out",
        delay: 0.5,
      });
    }

    // Shadow breathing effect
    gsap.to(shadowRef.current, {
      scaleX: 1.1,
      opacity: 0.4,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Mouse parallax
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 50;
      const yPos = (clientY / window.innerHeight - 0.5) * 50;

      gsap.to(sneakerRef.current, {
        x: -xPos,
        y: -yPos,
        duration: 1,
        ease: "power2.out",
      });

      gsap.to(bgTextRef.current, {
        x: xPos * 0.5,
        y: yPos * 0.5,
        duration: 1,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const nextSneaker = () => {
    const nextIdx = (index + 1) % SNEAKERS.length;
    
    const tl = gsap.timeline();
    
    // Rotate and Scale out current
    tl.to(sneakerRef.current, {
      rotation: 360,
      scale: 0,
      opacity: 0,
      duration: 0.6,
      ease: "power3.in",
      onComplete: () => {
        setIndex(nextIdx);
        // Change accent color (CSS variable)
        document.documentElement.style.setProperty("--accent", SNEAKERS[nextIdx].accent === "#000000" ? "#39ff14" : SNEAKERS[nextIdx].accent);
      }
    });

    // Slide in next
    tl.fromTo(sneakerRef.current, 
      { x: 500, rotation: 0, scale: 0, opacity: 0 },
      { x: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.8, ease: "power4.out" }
    );
  };

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Background Text */}
      <div 
        ref={bgTextRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0 select-none group/bg"
      >
        <div className="absolute inset-0 opacity-0 group-hover/bg:opacity-20 transition-opacity duration-1000">
           {/* Simulate Video/Campaign background */}
           <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=2000')] bg-cover bg-center mix-blend-screen" />
        </div>
        <h2 className="text-[20vw] font-black text-outline opacity-5 leading-none tracking-tighter transition-all duration-700 group-hover/bg:opacity-100 group-hover/bg:text-white group-hover/bg:mix-blend-overlay">
          EXCLUSIVE
        </h2>
        <h2 className="text-[20vw] font-black text-outline opacity-5 leading-none tracking-tighter mt-[-5vw] transition-all duration-700 group-hover/bg:opacity-100 group-hover/bg:text-white group-hover/bg:mix-blend-overlay">
          DROP
        </h2>
      </div>

      {/* Main Sneaker Content */}
      <div className="relative z-10 flex flex-col items-center">
        <div ref={sneakerRef} className="relative w-[70vw] h-[50vh] max-w-[800px] cursor-pointer" data-cursor="DRIP" onClick={nextSneaker}>
          <Image
            src={SNEAKERS[index].image}
            alt={SNEAKERS[index].name}
            fill
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>
        
        {/* Contact Shadow */}
        <div 
          ref={shadowRef}
          className="w-[40%] h-4 bg-black/60 rounded-[100%] blur-xl mt-[-20px] mix-blend-multiply opacity-50"
        />

        {/* Content Overlay */}
        <div className="mt-12 text-center">
          <h3 className="text-xs uppercase tracking-[0.5em] mb-4 opacity-50">Edición Limitada 00{index + 1}</h3>
          <h1 ref={textRef} className="text-6xl md:text-8xl font-black tracking-tighter uppercase overflow-hidden">
            El futuro a tus pies
          </h1>
          
          <div className="mt-10 flex items-center gap-6 justify-center">
            <MagneticButton>
              <button 
                ref={buttonRef}
                data-cursor="COMPRAR"
                className="bg-white text-black px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest flex items-center gap-4 hover:scale-105 transition-transform group"
              >
                Comprar Ahora
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </MagneticButton>
            <button className="text-xs uppercase tracking-widest font-bold border-b border-white/20 pb-1 hover:border-white transition-colors">
              Ver Detalles
            </button>
          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-10 left-10 flex flex-col gap-4 text-[10px] font-bold uppercase tracking-widest opacity-30">
        {SNEAKERS.map((s, i) => (
          <div key={s.id} className={cn("transition-opacity", index === i ? "opacity-100" : "opacity-30")}>
            0{i + 1} — {s.name}
          </div>
        ))}
      </div>

      <div className="absolute bottom-10 right-10 text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">
        SCROLL TO EXPLORE
      </div>
    </section>
  );
};
