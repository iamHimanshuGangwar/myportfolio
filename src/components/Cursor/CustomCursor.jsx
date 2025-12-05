import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    // Update immediate dot position
    const onMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      dot.style.opacity = 1;
    };

    // hover detection for interactive elements
    const interactiveSelector = 'a, button, input, textarea, select, [role="button"]';

    const onOver = (e) => {
      const target = e.target;
      if (target && (target.closest(interactiveSelector) || target.classList.contains('cursor-hover') )) {
        dot.classList.add('cursor--hover');
        ring.classList.add('cursor--hover');
      }
    };

    const onOut = (e) => {
      const target = e.target;
      if (target && (target.closest(interactiveSelector) || target.classList.contains('cursor-hover') )) {
        dot.classList.remove('cursor--hover');
        ring.classList.remove('cursor--hover');
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    // ring uses lerp for smooth following
    const lerp = (a, b, n) => (1 - n) * a + n * b;

    const render = () => {
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.16);
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.16);
      ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    // hide native cursor for the app area
    document.documentElement.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(rafRef.current);
      document.documentElement.style.cursor = '';
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring pointer-events-none fixed top-0 left-0 z-[9999]" />
      <div ref={dotRef} className="custom-cursor-dot pointer-events-none fixed top-0 left-0 z-[10000]" />
    </>
  );
}
