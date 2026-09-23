import { useEffect, useRef, useState } from "react";

const hoverSelectors = "a, button, .card, .img-card, .home-btn, input";

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const rafRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!canHover) return undefined;

    const moveCursor = (event) => {
      mouse.current = { x: event.clientX, y: event.clientY };
      document.body.classList.add("cursor-ready");
    };

    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.18;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const updateHoverState = (event) => {
      const target = event.target.closest(hoverSelectors);
      document.body.classList.toggle("cursor-hover", Boolean(target));
      document.body.classList.toggle("cursor-image-hover", Boolean(event.target.closest(".card, .img-card")));
    };

    const clearHoverState = () => {
      document.body.classList.remove("cursor-hover", "cursor-image-hover");
    };

    const handleClick = (event) => {
      const id = window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;

      setRipples((current) => [
        ...current.slice(-4),
        { id, x: event.clientX, y: event.clientY },
      ]);

      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 650);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", updateHoverState, { passive: true });
    window.addEventListener("mouseout", updateHoverState, { passive: true });
    window.addEventListener("mouseleave", clearHoverState);
    window.addEventListener("click", handleClick);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", updateHoverState);
      window.removeEventListener("mouseout", updateHoverState);
      window.removeEventListener("mouseleave", clearHoverState);
      window.removeEventListener("click", handleClick);
      cancelAnimationFrame(rafRef.current);
      document.body.classList.remove("cursor-ready", "cursor-hover", "cursor-image-hover");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="cursor-ripple"
          style={{ left: ripple.x, top: ripple.y }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

export default CustomCursor;
