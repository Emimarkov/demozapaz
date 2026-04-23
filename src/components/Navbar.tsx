"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, Search, ShoppingBag, Sun, Moon } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";

export const Navbar = () => {
  const [visible, setVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
    
    const overlay = document.createElement("div");
    overlay.className = "fixed inset-0 z-[100] pointer-events-none bg-[var(--background)] transition-colors duration-0";
    overlay.style.clipPath = "circle(0% at var(--mouse-x, 50%) var(--mouse-y, 50%))";
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.style.transition = "clip-path 1s cubic-bezier(0.65, 0, 0.35, 1)";
      overlay.style.clipPath = "circle(150% at var(--mouse-x, 50%) var(--mouse-y, 50%))";
      setTimeout(() => overlay.remove(), 1000);
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollPos]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-transform duration-500 ease-out py-6 px-10 flex items-center justify-between mix-blend-difference text-white",
        visible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div className="flex items-center gap-8">
        <MagneticButton>
          <button className="hover:opacity-50 transition-opacity p-2">
            <Menu className="w-6 h-6" />
          </button>
        </MagneticButton>
        <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-medium">
          <a href="#" className="hover:text-[var(--accent)] transition-colors">Drops</a>
          <a href="#" className="hover:text-[var(--accent)] transition-colors">Colecciones</a>
          <a href="#" className="hover:text-[var(--accent)] transition-colors">Comunidad</a>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 text-2xl font-black tracking-tighter">
        SNEAKER<span className="text-[var(--accent)]">DROP</span>
      </div>

      <div className="flex items-center gap-6">
        <MagneticButton>
          <button onClick={toggleTheme} className="hover:opacity-50 transition-opacity p-2">
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </MagneticButton>
        <MagneticButton>
          <button className="hover:opacity-50 transition-opacity p-2">
            <Search className="w-5 h-5" />
          </button>
        </MagneticButton>
        <MagneticButton>
          <button className="relative hover:opacity-50 transition-opacity p-2">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-3 h-3 bg-[var(--accent)] rounded-full text-[6px] flex items-center justify-center font-bold">
              0
            </span>
          </button>
        </MagneticButton>
      </div>
    </nav>
  );
};
