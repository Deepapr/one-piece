import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import strawHat from "./assets/hat.jpg";
import miniLuffy from "./assets/miniluffynew.png";
import usePointerTilt from "./hooks/usePointerTilt";

function Home() {
  const heroRef = useRef(null);
  const frameRef = useRef(null);
  const navigate = useNavigate();

  usePointerTilt(".home-btn", "home");

  useEffect(() => {
    const hero = heroRef.current;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!hero || !canHover) return undefined;

    const handleMove = (event) => {
      cancelAnimationFrame(frameRef.current);

      frameRef.current = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        hero.style.setProperty("--hero-x", x.toFixed(3));
        hero.style.setProperty("--hero-y", y.toFixed(3));
      });
    };

    const handleLeave = () => {
      hero.style.setProperty("--hero-x", "0");
      hero.style.setProperty("--hero-y", "0");
    };

    hero.addEventListener("pointermove", handleMove, { passive: true });
    hero.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frameRef.current);
      hero.removeEventListener("pointermove", handleMove);
      hero.removeEventListener("pointerleave", handleLeave);
    };
  }, []);
    
  return (
    <section ref={heroRef} className="home-hero">
      <div className="voyage-animation" aria-hidden="true">
        <img className="floating-hat" src={strawHat} alt="" />
        <img className="sailing-luffy" src={miniLuffy} alt="" />
        <span className="sea-spark sea-spark--one" />
        <span className="sea-spark sea-spark--two" />
        <span className="sea-spark sea-spark--three" />
        <div className="wave wave--front" />
        <div className="wave wave--back" />
      </div>

      <div className="home-content" data-reveal>
        <h1 className="home-title">
          The Journey Begins
        </h1>

        <p className="home-subtitle">
          Follow Monkey D. Luffy and the Straw Hat Pirates
          on their quest for the legendary One Piece.
        </p>

        <button className="home-btn" onClick={() => navigate('/luffy')}>
          Explore Crew
        </button>
      </div>
    </section>
  );
}

export default Home;
