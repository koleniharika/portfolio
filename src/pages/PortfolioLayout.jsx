import { useState, useEffect } from "react";

import ScrollProgress  from "../components/ScrollProgress";
import CursorDot       from "../components/CursorDot";
import Navbar          from "../components/Navbar";
import Marquee         from "../components/Marquee";
import Footer          from "../components/Footer";

import Marketing       from "../sections/Marketing";
import Hero            from "../sections/Hero";
import Work            from "../sections/Work";
import AIWork          from "../sections/AIWork";
import Thumbnails      from "../sections/Thumbnails";
import OutfitCatalogue from "../sections/OutfitCatalogue";
import ShootSetups     from "../sections/ShootSetups";
import Equipment       from "../sections/Equipment";
import BrandWall       from "../sections/BrandWall";
import Testimonials    from "../sections/Testimonials";
import About           from "../sections/About";
import Contact         from "../sections/Contact";

/**
 * Shared layout for all portfolio routes.
 * showContact — pass false on routes that should omit the Contact section.
 */
export default function PortfolioLayout({ showContact = true }) {
  const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;

  const [scrolledPast, setScrolledPast] = useState(
    () => typeof window !== "undefined" && window.scrollY > window.innerHeight * 0.85
  );

  useEffect(() => {
    if (!isDesktop) return;
    const onScroll = () => setScrolledPast(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDesktop]);

  const showNav = !isDesktop || scrolledPast;

  return (
    <>
      {/* ── Landing screen (desktop only, no nav overlay) ── */}
      <Marketing />

      {/* ── Chrome — always visible on mobile, gated on desktop ── */}
      {showNav && <ScrollProgress />}
      <CursorDot />
      {showNav && <Navbar />}

      {/* ── Portfolio sections ── */}
      <Hero />
      <Marquee />
      <Work />
      <AIWork />
      <Thumbnails />
      <OutfitCatalogue />
      <ShootSetups />
      <Equipment />
      <BrandWall />
      <Testimonials />
      <About />
      {showContact && <Contact />}
      <Footer />
    </>
  );
}
