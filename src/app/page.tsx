"use client";

import React, { useState } from "react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { Collections } from "@/components/Sections/Collections";
import { RecentDrops } from "@/components/Sections/RecentDrops";
import { Community } from "@/components/Sections/Community";
import { SoldOut } from "@/components/Sections/SoldOut";
import { HypeMetrics } from "@/components/Sections/HypeMetrics";
import { StyleFinder } from "@/components/Sections/StyleFinder";
import { BentoFeed } from "@/components/Sections/BentoFeed";
import { SalesTicker } from "@/components/Sections/SalesTicker";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="relative min-h-screen">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <SmoothScroll>
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <Hero />
          <Collections />
          <RecentDrops />
          <HypeMetrics />
          <StyleFinder />
          <Community />
          <BentoFeed />
          <SoldOut />
          <Footer />
          <SalesTicker />
        </SmoothScroll>
      )}
    </main>
  );
}
