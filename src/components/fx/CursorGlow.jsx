import { useEffect, useRef } from "react";
import { useFinePointer, useReducedMotion } from "../../lib/hooks";

// A soft glow ring that trails the pointer and grows over links and buttons.
// The real cursor stays visible; this is decoration only.
const CursorGlow = () => {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ring = useRef(null);

  useEffect(() => {
    if (!fine || reduce) return;
    const el = ring.current;
    let x = -100, y = -100, tx = -100, ty = -100, scale = 1, ts = 1, raf;
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      ts = e.target.closest("a, button, [role=tab], input, select, textarea, summary, label") ? 2.2 : 1;
    };
    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      scale += (ts - scale) * 0.15;
      el.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0) scale(${scale})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [fine, reduce]);

  if (!fine || reduce) return null;
  return (
    <div
      ref={ring}
      aria-hidden='true'
      className='pointer-events-none fixed left-0 top-0 z-[70] h-8 w-8 rounded-full border border-cyan/60 mix-blend-screen'
      style={{ boxShadow: "0 0 24px rgba(92,225,255,.35), inset 0 0 12px rgba(157,123,255,.35)" }}
    />
  );
};

export default CursorGlow;
