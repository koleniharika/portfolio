import { useEffect, useRef } from "react";

export default function CameraScene() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      scene.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="camera-scene" ref={sceneRef} aria-hidden="true">
      <svg viewBox="0 0 420 380" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="beam1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#d54a1f" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#d54a1f" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beam2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#f4d03f" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#f4d03f" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#d54a1f" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d54a1f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Light beams */}
        <polygon className="light-beam"   points="310,90 330,90 380,340 260,340" fill="url(#beam1)" />
        <polygon className="light-beam-2" points="90,90 110,90 160,340 40,340"   fill="url(#beam2)" />

        {/* Floating particles */}
        <circle className="particle p1" cx="200" cy="120" r="2"   fill="#d54a1f" opacity="0.6" />
        <circle className="particle p2" cx="250" cy="180" r="1.5" fill="#f4d03f" opacity="0.5" />
        <circle className="particle p3" cx="160" cy="160" r="2"   fill="#d54a1f" opacity="0.4" />
        <circle className="particle p4" cx="290" cy="220" r="1.5" fill="#d54a1f" opacity="0.5" />
        <circle className="particle p5" cx="130" cy="200" r="2"   fill="#f4d03f" opacity="0.4" />

        {/* Left softbox light */}
        <g className="bulb-2">
          <line x1="100" y1="90"  x2="100" y2="360" stroke="#141414" strokeWidth="2" />
          <line x1="80"  y1="360" x2="120" y2="360" stroke="#141414" strokeWidth="2" />
          <rect x="60" y="50" width="80" height="40" rx="6" fill="#141414" />
          <rect x="64" y="54" width="72" height="32" rx="4" fill="#2a2a2a" />
          <circle cx="100" cy="70" r="14" fill="url(#bulbGlow)" />
          <circle cx="100" cy="70" r="8"  fill="#f4d03f" />
          <circle cx="100" cy="100" r="4" fill="#d54a1f" />
        </g>

        {/* Right ring light */}
        <g className="bulb-1">
          <line x1="320" y1="90"  x2="320" y2="360" stroke="#141414" strokeWidth="2" />
          <line x1="300" y1="360" x2="340" y2="360" stroke="#141414" strokeWidth="2" />
          <circle cx="320" cy="70" r="28" fill="none" stroke="#141414"  strokeWidth="3" />
          <circle cx="320" cy="70" r="22" fill="none" stroke="#d54a1f"  strokeWidth="2" opacity="0.8" />
          <circle cx="320" cy="70" r="18" fill="url(#bulbGlow)" />
          <circle cx="320" cy="70" r="8"  fill="#f4d03f" />
          <rect x="316" y="92" width="8" height="14" fill="#141414" />
        </g>

        {/* Camera body on tripod */}
        <g className="camera-body">
          <line x1="220" y1="290" x2="170" y2="370" stroke="#141414" strokeWidth="3" />
          <line x1="220" y1="290" x2="270" y2="370" stroke="#141414" strokeWidth="3" />
          <line x1="220" y1="290" x2="220" y2="370" stroke="#141414" strokeWidth="3" />
          <rect x="210" y="280" width="20" height="14" rx="2" fill="#141414" />

          <rect x="160" y="200" width="120" height="80" rx="6" fill="#141414" />
          <rect x="195" y="185" width="50"  height="15" rx="2" fill="#141414" />
          <rect x="205" y="180" width="30"  height="6"  rx="1" fill="#2a2a2a" />
          <circle cx="255" cy="220" r="8"  fill="#2a2a2a" stroke="#3a3a3a" />
          <rect x="166" y="220" width="14" height="50" rx="2" fill="#2a2a2a" />

          {/* Lens with iris animation */}
          <g className="lens-iris">
            <circle cx="220" cy="240" r="38" fill="#1a1a1a" />
            <circle cx="220" cy="240" r="32" fill="#0a0a0a" />
            <circle cx="220" cy="240" r="24" fill="#1a1a1a" stroke="#d54a1f" strokeWidth="1.5" />
            <circle cx="220" cy="240" r="14" fill="#000" />
            <circle cx="220" cy="240" r="10" fill="none" stroke="#d54a1f" strokeWidth="0.8" opacity="0.7" />
            <ellipse cx="214" cy="232" rx="4" ry="6" fill="#f4d03f" opacity="0.4" />
          </g>

          <circle className="rec-dot" cx="270" cy="212" r="3" fill="#d54a1f" />
          <text x="278" y="215" fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#d54a1f" letterSpacing="0.1em">REC</text>
          <text x="185" y="260" fontFamily="Fraunces, serif" fontSize="6" fill="#6b6760" letterSpacing="0.1em">NK · STUDIO</text>
        </g>

        {/* F-stop label */}
        <text x="40" y="30" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#6b6760" letterSpacing="0.15em" opacity="0.6">
          F1.4 · ISO 200 · 1/60
        </text>
      </svg>
    </div>
  );
}
