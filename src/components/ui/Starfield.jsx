import { useEffect, useRef } from "react";

// Lightweight 2D starfield fixed behind the whole page: three depth layers that
// drift upward with scroll, twinkle, and an occasional shooting star.
// Draws once and stops when the visitor prefers reduced motion.
const Starfield = () => {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dpr, stars, raf, shooting = null, last = 0;

    const colors = ["#ffffff", "#a6efff", "#c9b8ff", "#ffd1f2"];
    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      const count = Math.round((window.innerWidth * window.innerHeight) / 2600);
      stars = Array.from({ length: count }, () => {
        const layer = Math.random() < 0.7 ? 0 : Math.random() < 0.7 ? 1 : 2;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: (0.4 + layer * 0.45 + Math.random() * 0.4) * dpr,
          layer,
          c: colors[(Math.random() * colors.length) | 0],
          tw: Math.random() * Math.PI * 2,
          ts: 0.5 + Math.random() * 1.5,
        };
      });
    };

    const draw = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05) || 0;
      last = t;
      const scroll = window.scrollY * dpr;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const speed = [0.04, 0.1, 0.2][s.layer];
        const y = (((s.y - scroll * speed) % h) + h) % h;
        s.tw += s.ts * dt;
        ctx.globalAlpha = reduce ? 0.8 : 0.45 + 0.55 * Math.abs(Math.sin(s.tw));
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) {
        if (!shooting && Math.random() < 0.004) {
          shooting = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.4, life: 1 };
        }
        if (shooting) {
          const len = 140 * dpr;
          const g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - len, shooting.y - len * 0.4);
          g.addColorStop(0, "rgba(166,239,255," + shooting.life + ")");
          g.addColorStop(1, "rgba(166,239,255,0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.5 * dpr;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - len, shooting.y - len * 0.4);
          ctx.stroke();
          shooting.x += 900 * dpr * dt;
          shooting.y += 360 * dpr * dt;
          shooting.life -= dt * 1.2;
          if (shooting.life <= 0) shooting = null;
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const onResize = () => {
      build();
      if (reduce) draw(0);
    };
    const onScroll = () => reduce && draw(0);
    const onVis = () => {
      if (reduce) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div aria-hidden='true' className='pointer-events-none fixed inset-0 -z-10'>
      <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(109,74,255,0.22),transparent_55%),radial-gradient(ellipse_at_85%_30%,rgba(92,225,255,0.12),transparent_50%),radial-gradient(ellipse_at_50%_100%,rgba(255,106,213,0.10),transparent_55%)]' />
      <canvas ref={ref} className='absolute inset-0' />
    </div>
  );
};

export default Starfield;
