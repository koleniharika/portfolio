import { useEffect, useRef } from "react";
import { navLinks, ctaLink, logoText } from "../data/navData";
import { useLocation } from "react-router-dom";

export default function Navbar() {
  const navRef = useRef(null);

  const location = useLocation();
  const isUpworkPage = location.pathname === "/upwork";

  useEffect(() => {
    const onScroll = () => {
      if (!navRef.current) return;
      navRef.current.classList.toggle("shrunk", window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav ref={navRef} aria-label="Main navigation">
      <div className="nav-inner">
        <a href="#" className="logo">
          {logoText}<span>.</span>
        </a>
        <div className="nav-links" role="list">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} role="listitem">
              {link.label}
            </a>
          ))}
          {!isUpworkPage && <a href={ctaLink.href} className="cta-btn">
            {ctaLink.label}
          </a>}
        </div>
      </div>
    </nav>
  );
}
