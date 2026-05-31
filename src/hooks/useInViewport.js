import { useEffect, useRef, useState } from "react";

/**
 * Returns a ref to attach to a DOM element and a boolean `isNear` that becomes
 * true once the element is within `rootMargin` of the viewport.
 *
 * Once triggered, isNear stays true permanently and the observer disconnects —
 * so mounted iframes never unmount during normal browsing.
 *
 * Usage:
 *   const { ref, isNear } = useInViewport({ rootMargin: "500px" });
 *   return <div ref={ref}>{isNear && <iframe ... />}</div>;
 */
export function useInViewport({ rootMargin = "1500px" } = {}) {
  const ref = useRef(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    if (isNear) return; // already triggered — observer not needed
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { root: null, rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, isNear]);

  return { ref, isNear };
}
