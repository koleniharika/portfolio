import { useEffect, useRef } from "react";

export default function CursorDot() {
  const dotRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const onMove = (e) => {
      dot.style.left = e.clientX + "px";
      dot.style.top  = e.clientY + "px";
    };
    window.addEventListener("mousemove", onMove);

    const targets = document.querySelectorAll(
      "a, button, .reel, .thumb-item, .outfit-card, .setup-card, .equip-card, .testi-card, .brand-cell"
    );
    const enter = () => dot.classList.add("expand");
    const leave = () => dot.classList.remove("expand");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return <div className="cursor-dot" ref={dotRef} />;
}
