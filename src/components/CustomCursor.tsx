"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const text = textRef.current;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const onMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor]")) {
        const type = target.closest("[data-cursor]")?.getAttribute("data-cursor");
        gsap.to(cursor, {
          scale: 4,
          backgroundColor: "white",
          mixBlendMode: "difference",
          duration: 0.3,
        });
        if (text && type) {
          text.innerText = type;
          gsap.to(text, { opacity: 1, duration: 0.2 });
        }
      }
    };

    const onMouseLeave = () => {
      gsap.to(cursor, {
        scale: 1,
        backgroundColor: "transparent",
        mixBlendMode: "normal",
        duration: 0.3,
      });
      if (text) {
        gsap.to(text, { opacity: 0, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter as any);
      el.addEventListener("mouseleave", onMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.querySelectorAll("[data-cursor]").forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter as any);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-white pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
    >
      <span
        ref={textRef}
        className="text-[4px] font-bold text-black opacity-0 uppercase tracking-tighter"
      ></span>
    </div>
  );
};
