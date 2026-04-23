"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [counter, setCounter] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const fragmentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Counter animation
    const counterObj = { value: 0 };
    gsap.to(counterObj, {
      value: 100,
      duration: 3,
      ease: "power2.inOut",
      onUpdate: () => setCounter(Math.round(counterObj.value)),
      onComplete: () => {
        // Explode logo fragments
        const fragments = fragmentsRef.current?.children;
        if (fragments) {
          gsap.to(fragments, {
            x: () => (Math.random() - 0.5) * 1000,
            y: () => (Math.random() - 0.5) * 1000,
            rotation: () => Math.random() * 720,
            opacity: 0,
            scale: 0,
            duration: 1,
            stagger: 0.02,
            ease: "power4.out",
            onComplete: () => {
              gsap.to(containerRef.current, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.5,
                onComplete,
              });
            },
          });
        }
      },
    });

    // Pulsing logo
    gsap.to(logoRef.current, {
      scale: 1.1,
      duration: 0.6,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      <div ref={logoRef} className="relative w-32 h-32 mb-8">
        <div
          ref={fragmentsRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Simulate logo fragments */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-8 h-8 bg-white"
              style={{
                clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                transform: `rotate(${i * 30}deg) translateY(-20px)`,
              }}
            />
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-black mix-blend-difference">
          SD
        </div>
      </div>
      <div className="text-8xl font-black tracking-tighter tabular-nums">
        {counter}%
      </div>
      <div className="mt-4 uppercase tracking-[0.5em] text-xs opacity-50">
        Iniciando Drop
      </div>
    </div>
  );
};
