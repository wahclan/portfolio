import { useEffect, useRef, useState } from "react";

const mq = (q) => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(q) : null);

export const useMediaQuery = (query) => {
  const [match, setMatch] = useState(() => !!mq(query)?.matches);
  useEffect(() => {
    const m = mq(query);
    if (!m) return;
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
};

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

export const useInView = (ref, { once = true, rootMargin = "0px 0px -10% 0px" } = {}) => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setInView(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, rootMargin]);
  return inView;
};

const GLYPHS = "!<>-_\\/[]{}=+*^?#01ΣΔΩ◇◆▲▼";

// Text that "decodes" from random glyphs into the real string when it scrolls into view.
export const useDecode = (text, { duration = 900, start = true } = {}) => {
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  useEffect(() => {
    if (!start || reduce) return setOut(text);
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      const reveal = Math.floor(p * text.length);
      let s = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        s += i < reveal || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [text, duration, start, reduce]);
  return out;
};

// Pointer-driven 3D tilt with a light sheen; writes CSS variables, no re-renders.
export const useTilt = (max = 10) => {
  const ref = useRef(null);
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduce) return;
    let raf = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
        el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
        el.style.setProperty("--mx", `${x * 100}%`);
        el.style.setProperty("--my", `${y * 100}%`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [fine, reduce, max]);
  return ref;
};

// Animated count-up for numbers like "2,000+" or "7.0:1"; leaves non-numeric values alone.
export const useCountUp = (value, start) => {
  const reduce = useReducedMotion();
  const m = String(value).match(/^([^\d]*)([\d,.]+)(.*)$/);
  const [out, setOut] = useState(m && !reduce ? m[1] + "0" + m[3] : value);
  useEffect(() => {
    if (!m || reduce || !start) return setOut(value);
    const target = parseFloat(m[2].replace(/,/g, ""));
    const decimals = (m[2].split(".")[1] || "").length;
    const comma = m[2].includes(",");
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - t0) / 1400, 1);
      const e = 1 - Math.pow(1 - p, 3);
      let n = (target * e).toFixed(decimals);
      if (comma) n = Number(n).toLocaleString("en-CA");
      setOut(m[1] + n + m[3]);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, start, reduce]);
  return out;
};
