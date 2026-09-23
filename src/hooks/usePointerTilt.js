import { useEffect } from "react";

function usePointerTilt(selector, watchKey) {
  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return undefined;

    const elements = Array.from(document.querySelectorAll(selector));
    const cleanups = [];

    elements.forEach((element) => {
      let frame = 0;

      const handleMove = (event) => {
        cancelAnimationFrame(frame);

        frame = requestAnimationFrame(() => {
          const rect = element.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;

          element.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
          element.style.setProperty("--tilt-y", `${(x * 9).toFixed(2)}deg`);
          element.style.setProperty("--magnet-x", `${(x * 8).toFixed(2)}px`);
          element.style.setProperty("--magnet-y", `${(y * 8).toFixed(2)}px`);
        });
      };

      const handleLeave = () => {
        cancelAnimationFrame(frame);
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
        element.style.setProperty("--magnet-x", "0px");
        element.style.setProperty("--magnet-y", "0px");
      };

      element.addEventListener("pointermove", handleMove, { passive: true });
      element.addEventListener("pointerleave", handleLeave);

      cleanups.push(() => {
        cancelAnimationFrame(frame);
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", handleLeave);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [selector, watchKey]);
}

export default usePointerTilt;
