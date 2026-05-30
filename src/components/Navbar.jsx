import { useEffect, useRef } from "react";
import { navLinks, ctaLink, logoText } from "../data/navData";

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!navRef.current) return;
      navRef.current.classList.toggle("shrunk", window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav ref={navRef}>
      <div className="nav-inner">
        <a href="#" className="logo">
          {logoText}<span>.</span>
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={ctaLink.href} className="cta-btn">
            {ctaLink.label}
          </a>
        </div>
      </div>
    </nav>
  );
}
