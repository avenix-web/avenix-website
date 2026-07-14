import { useEffect, useRef } from 'react';

/**
 * A soft radial glow that follows the cursor, purely decorative and disabled
 * on touch devices. Uses direct DOM mutation (not React state) to stay at 60fps.
 */
export default function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    let raf = null;
    const move = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`;
        raf = null;
      });
    };

    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[400px] w-[400px] rounded-full bg-brand-blue-600/10 blur-[100px] lg:block"
      style={{ willChange: 'transform' }}
    />
  );
}
