import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration:2,
        ease:"back.out"
      });
    });
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-10 h-10 bg-transparent rounded-full pointer-events-none mix-blend-difference  border border-gray-400
      "
      style={{ zIndex: 999999}}
    />
  );
}