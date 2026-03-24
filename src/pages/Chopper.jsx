import { useEffect, useRef, useState } from "react";
import chopper from "../assets/chopper3.png";

function Chopper() {
  const lastParagraphRef = useRef(null);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!lastParagraphRef.current) return;

      const rect = lastParagraphRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const shouldBeAtEnd = rect.bottom <= windowHeight;

      setAtEnd((prev) =>
        prev !== shouldBeAtEnd ? shouldBeAtEnd : prev
      );
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="chopper-page"
      style={{
        background:
          "linear-gradient(to right, rgba(205,216,226,0), rgb(205,216,226))",
      }}
    >
      <h1
        style={{
          background: "linear-gradient(to right, #e7a636, #2a7cdb)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Chopper
      </h1>

      <div className={`chopper-image ${atEnd ? "at-end" : ""}`}>
        <img src={chopper} alt="Tony Tony Chopper" />
      </div>

      <p className="story" style={{ margin: "8px 0" }}>
        Tony Tony Chopper is the doctor of the Straw Hat Pirates and a reindeer
        who ate the Human-Human Fruit. He is kind, emotional, and brave.
      </p>

      <p ref={lastParagraphRef} className="story">
        The power of the Zoan-type Human-Human Fruit (Hito Hito no Mi) provides
        him with the ability to transform into a full-sized reindeer or a
        reindeer-human hybrid. A drug he calls the “Rumble Ball” enables him
        to perform even more transformations for a short time.
      </p>
    </div>
  );
}

export default Chopper;
